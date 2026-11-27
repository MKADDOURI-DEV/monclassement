import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, createVerify } from "node:crypto";
import {
  CalendarUnavailableError,
  FREEBUSY_URL,
  SCOPE,
  TOKEN_URL,
  getBusyIntervals,
  readCalendarEnv,
  resetTokenCache,
} from "@/lib/google-calendar.server";

// A throw-away RSA key generated for the test: no real Google credential is used.
const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const PEM = privateKey.export({ type: "pkcs8", format: "pem" });
const ENV = {
  GOOGLE_SERVICE_ACCOUNT_EMAIL: "agenda@test-project.iam.gserviceaccount.com",
  // As pasted in a hosting dashboard: one line with literal \n, wrapped in quotes.
  GOOGLE_PRIVATE_KEY: `"${PEM.replace(/\n/g, "\\n")}"`,
  GOOGLE_CALENDAR_ID: "cal-test@group.calendar.google.com",
};
const BUSY = [{ start: "2027-03-02T09:00:00Z", end: "2027-03-02T10:00:00Z" }];

const b64urlDecode = (part) => Buffer.from(part.replace(/-/g, "+").replace(/_/g, "/"), "base64");

/** Fake Google endpoints: verifies the JWT like Google would, then answers FreeBusy. */
function installFakeGoogle({ token = {}, freebusy = {} } = {}) {
  const calls = { token: 0, freebusy: 0, bodies: [] };
  globalThis.fetch = async (url, init) => {
    if (url === TOKEN_URL) {
      calls.token += 1;
      const params = new URLSearchParams(init.body);
      assert.equal(params.get("grant_type"), "urn:ietf:params:oauth:grant-type:jwt-bearer");
      const [h, c, s] = params.get("assertion").split(".");
      const verifier = createVerify("RSA-SHA256");
      verifier.update(`${h}.${c}`);
      const valid = verifier.verify(publicKey, b64urlDecode(s));
      const claims = JSON.parse(b64urlDecode(c));
      calls.claims = claims;
      if (!valid || token.reject) return Response.json({ error: "invalid_grant" }, { status: 400 });
      return Response.json({ access_token: `tok-${calls.token}`, expires_in: 3600 });
    }
    if (url === FREEBUSY_URL) {
      calls.freebusy += 1;
      calls.auth = init.headers.Authorization;
      const body = JSON.parse(init.body);
      calls.bodies.push(body);
      if (freebusy.throwNetwork) throw new TypeError("fetch failed");
      if (freebusy.status401Once && calls.freebusy === 1) return Response.json({ error: { status: "UNAUTHENTICATED" } }, { status: 401 });
      if (freebusy.status) return Response.json({ error: { status: "PERMISSION_DENIED" } }, { status: freebusy.status });
      if (freebusy.calendarError) return Response.json({ calendars: { [body.items[0].id]: { errors: [{ domain: "global", reason: "notFound" }], busy: [] } } });
      // Google returns only start/end; extra fields must never leak through.
      return Response.json({ calendars: { [body.items[0].id]: { busy: BUSY.map((b) => ({ ...b, summary: "SECRET" })) } } });
    }
    throw new Error(`unexpected URL ${url}`);
  };
  return calls;
}

const reason = async (promise) => {
  try {
    await promise;
    return "resolved";
  } catch (error) {
    assert.ok(error instanceof CalendarUnavailableError, String(error));
    return error.reason;
  }
};

beforeEach(() => resetTokenCache());

test("signs a valid RS256 JWT with the freebusy scope and returns only busy ranges", async () => {
  const calls = installFakeGoogle();
  const busy = await getBusyIntervals("2027-03-02", "2027-03-02", ENV);
  assert.deepEqual(busy, BUSY);
  assert.equal(calls.claims.scope, SCOPE);
  assert.equal(SCOPE, "https://www.googleapis.com/auth/calendar.freebusy");
  assert.equal(calls.claims.iss, ENV.GOOGLE_SERVICE_ACCOUNT_EMAIL);
  assert.equal(calls.claims.aud, TOKEN_URL);
  assert.equal(calls.claims.exp - calls.claims.iat, 3600);
  assert.equal(calls.auth, "Bearer tok-1");
  assert.equal(calls.bodies[0].items[0].id, ENV.GOOGLE_CALENDAR_ID);
  assert.ok(!JSON.stringify(busy).includes("SECRET"));
});

test("caches the access token between calls", async () => {
  const calls = installFakeGoogle();
  await getBusyIntervals("2027-03-02", "2027-03-02", ENV);
  await getBusyIntervals("2027-03-03", "2027-03-03", ENV);
  assert.equal(calls.token, 1);
  assert.equal(calls.freebusy, 2);
});

test("retries once with a fresh token after a 401", async () => {
  const calls = installFakeGoogle({ freebusy: { status401Once: true } });
  assert.deepEqual(await getBusyIntervals("2027-03-02", "2027-03-02", ENV), BUSY);
  assert.equal(calls.token, 2);
});

test("missing configuration is reported as not_configured", async () => {
  installFakeGoogle();
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", {})), "not_configured");
  assert.throws(() => readCalendarEnv({ GOOGLE_SERVICE_ACCOUNT_EMAIL: "x", GOOGLE_CALENDAR_ID: "y" }));
});

test("an unreadable private key is reported as invalid_key", async () => {
  installFakeGoogle();
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", { ...ENV, GOOGLE_PRIVATE_KEY: "-----BEGIN PRIVATE KEY-----\nnot-a-key\n-----END PRIVATE KEY-----" })), "invalid_key");
});

test("a key Google rejects (wrong key or account) is reported as auth_failed", async () => {
  const other = generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey.export({ type: "pkcs8", format: "pem" });
  installFakeGoogle();
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", { ...ENV, GOOGLE_PRIVATE_KEY: other })), "auth_failed");
});

test("API errors, unshared calendars and network failures are all failures", async () => {
  installFakeGoogle({ freebusy: { status: 403 } });
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", ENV)), "api_failed");
  resetTokenCache();
  installFakeGoogle({ freebusy: { status: 500 } });
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", ENV)), "api_failed");
  resetTokenCache();
  installFakeGoogle({ freebusy: { calendarError: true } });
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", ENV)), "calendar_error");
  resetTokenCache();
  installFakeGoogle({ freebusy: { throwNetwork: true } });
  assert.equal(await reason(getBusyIntervals("2027-03-02", "2027-03-02", ENV)), "network");
});
