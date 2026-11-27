/**
 * Google Calendar access, server only.
 *
 * Authenticates as a Google Cloud service account (OAuth 2.0 JWT bearer flow),
 * caches the access token, and reads busy ranges with the FreeBusy API. The
 * service account only needs "See only free/busy (hide details)" on the
 * calendar, and the only scope requested is calendar.freebusy: event titles,
 * descriptions or attendees are never read, so they can never be returned.
 *
 * Configuration comes exclusively from server environment variables:
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL  service account e-mail (…@….iam.gserviceaccount.com)
 *   GOOGLE_PRIVATE_KEY            its PEM private key ("-----BEGIN PRIVATE KEY-----…")
 *   GOOGLE_CALENDAR_ID            calendar to check (…@group.calendar.google.com)
 * Never prefix them with VITE_ and never import this module from client code:
 * it is only reached from the handlers in src/lib/booking-fns.js.
 *
 * Signing uses WebCrypto (crypto.subtle), built into Node 20+, so no extra
 * dependency is needed.
 */

export const TOKEN_URL = "https://oauth2.googleapis.com/token";
export const FREEBUSY_URL = "https://www.googleapis.com/calendar/v3/freeBusy";
export const SCOPE = "https://www.googleapis.com/auth/calendar.freebusy";
const REQUEST_TIMEOUT_MS = 8000;

/** A calendar failure. `reason` is safe to log; it never contains a secret. */
export class CalendarUnavailableError extends Error {
  constructor(reason, detail) {
    super(`calendar_unavailable:${reason}`);
    this.name = "CalendarUnavailableError";
    this.reason = reason;
    this.detail = detail;
  }
}

/** Reads and normalizes the three variables; throws when one is missing. */
export function readCalendarEnv(env = process.env) {
  const email = (env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "").trim();
  const calendarId = (env.GOOGLE_CALENDAR_ID || "").trim();
  // Hosting dashboards often store the key on one line with literal "\n", sometimes quoted.
  const privateKey = (env.GOOGLE_PRIVATE_KEY || "").trim().replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  if (!email || !calendarId || !privateKey) throw new CalendarUnavailableError("not_configured");
  return { email, calendarId, privateKey };
}

const base64url = (bytes) =>
  Buffer.from(bytes).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const base64urlJson = (value) => base64url(new TextEncoder().encode(JSON.stringify(value)));

async function importPrivateKey(pem) {
  const body = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s+/g, "");
  if (!body || pem.includes("BEGIN RSA PRIVATE KEY")) throw new CalendarUnavailableError("invalid_key");
  try {
    return await crypto.subtle.importKey(
      "pkcs8",
      Buffer.from(body, "base64"),
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["sign"],
    );
  } catch {
    throw new CalendarUnavailableError("invalid_key");
  }
}

/** Signed JWT assertion for the service account (RS256, valid one hour). */
export async function signAssertion({ email, privateKey }, nowSeconds = Math.floor(Date.now() / 1000)) {
  const header = base64urlJson({ alg: "RS256", typ: "JWT" });
  const claims = base64urlJson({ iss: email, scope: SCOPE, aud: TOKEN_URL, iat: nowSeconds, exp: nowSeconds + 3600 });
  const input = `${header}.${claims}`;
  const key = await importPrivateKey(privateKey);
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(input));
  return `${input}.${base64url(new Uint8Array(signature))}`;
}

async function fetchJson(url, init, failureReason) {
  let response;
  try {
    response = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  } catch (error) {
    throw new CalendarUnavailableError("network", error?.name);
  }
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok) throw new CalendarUnavailableError(failureReason, `HTTP ${response.status} ${data?.error?.status || data?.error || ""}`.trim());
  return data;
}

// One cached token per server instance, refreshed a minute before expiry.
let cachedToken = null;

/** Clears the cached token (tests, or after a 401 from the Calendar API). */
export function resetTokenCache() {
  cachedToken = null;
}

/** OAuth access token for the service account, from cache when still valid. */
export async function getAccessToken(credentials, now = Date.now()) {
  if (cachedToken && cachedToken.email === credentials.email && cachedToken.expiresAt - 60_000 > now) {
    return cachedToken.value;
  }
  const assertion = await signAssertion(credentials, Math.floor(now / 1000));
  const data = await fetchJson(
    TOKEN_URL,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    },
    "auth_failed",
  );
  if (!data?.access_token) throw new CalendarUnavailableError("auth_failed", "no access_token");
  cachedToken = { email: credentials.email, value: data.access_token, expiresAt: now + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.value;
}

/**
 * Busy intervals of the configured calendar between two dates ("YYYY-MM-DD",
 * inclusive), as returned by Google: [{ start, end }] ISO strings, nothing else.
 * Throws CalendarUnavailableError on any configuration, auth or API failure:
 * callers must then show no slot at all.
 */
export async function getBusyIntervals(from, to, env = process.env) {
  const credentials = readCalendarEnv(env);
  // Padded by a day and a half on each side so the whole range is covered whatever the offset.
  const timeMin = new Date(Date.parse(`${from}T00:00:00Z`) - 36 * 3600 * 1000).toISOString();
  const timeMax = new Date(Date.parse(`${to}T00:00:00Z`) + 60 * 3600 * 1000).toISOString();

  const query = async (token) =>
    fetchJson(
      FREEBUSY_URL,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ timeMin, timeMax, timeZone: "Africa/Casablanca", items: [{ id: credentials.calendarId }] }),
      },
      "api_failed",
    );

  let data;
  try {
    data = await query(await getAccessToken(credentials));
  } catch (error) {
    // A revoked or expired token: retry once with a fresh one.
    if (error instanceof CalendarUnavailableError && /HTTP 401/.test(error.detail || "")) {
      resetTokenCache();
      data = await query(await getAccessToken(credentials));
    } else {
      throw error;
    }
  }

  const calendar = data?.calendars?.[credentials.calendarId];
  // "notFound" means the calendar does not exist or is not shared with the service account.
  if (!calendar) throw new CalendarUnavailableError("calendar_missing");
  if (calendar.errors?.length) throw new CalendarUnavailableError("calendar_error", calendar.errors[0].reason);
  if (!Array.isArray(calendar.busy)) throw new CalendarUnavailableError("api_failed", "no busy list");
  return calendar.busy
    .filter((interval) => typeof interval?.start === "string" && typeof interval?.end === "string")
    .map((interval) => ({ start: interval.start, end: interval.end }));
}
