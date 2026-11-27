/**
 * Small in-memory rate limiter for the public availability functions.
 *
 * Sliding window per client IP, kept in the memory of each server instance:
 * no database and no external store. On Vercel several instances can run at
 * once, so the limit applies per instance; it still stops a single client from
 * hammering the Google Calendar quota through one warm instance. For a global
 * limit, add a Vercel Firewall rate-limiting rule on /_serverFn/* (see README).
 */
import { getRequest } from "@tanstack/react-start/server";

const WINDOW_MS = 5 * 60 * 1000;
const MAX_HITS = 60;
const MAX_TRACKED = 5000;
const hits = new Map();

/** Best-effort client IP from the proxy headers set by Vercel. */
export function clientIp(request) {
  const headers = request?.headers;
  if (!headers) return "unknown";
  const forwarded = headers.get("x-vercel-forwarded-for") || headers.get("x-forwarded-for") || "";
  return forwarded.split(",")[0].trim() || headers.get("x-real-ip") || "unknown";
}

/** Records one hit for `key`; returns false once it exceeds MAX_HITS in WINDOW_MS. */
export function allowHit(key, now = Date.now(), limit = MAX_HITS, windowMs = WINDOW_MS) {
  const recent = (hits.get(key) || []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_TRACKED) {
    // Drop the oldest entries so memory stays bounded.
    for (const oldKey of hits.keys()) {
      hits.delete(oldKey);
      if (hits.size <= MAX_TRACKED / 2) break;
    }
  }
  return true;
}

/** Rate-limits the current request; true when it may proceed. */
export function allowCurrentRequest(scope) {
  let request;
  try {
    request = getRequest();
  } catch {
    request = undefined;
  }
  return allowHit(`${scope}:${clientIp(request)}`);
}

/** Test helper. */
export function resetRateLimit() {
  hits.clear();
}
