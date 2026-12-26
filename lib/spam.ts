import { headers } from "next/headers";

// Field names used by <SpamFields /> (components/spamFields.tsx).
export const HONEYPOT_FIELD = "website";
export const STARTED_AT_FIELD = "startedAt";

// Humans need more than a few seconds to fill in a form; bots usually don't.
const MIN_FILL_TIME_MS = 3_000;

// Best-effort per-IP rate limit. Kept in memory, so it only applies within one
// serverless instance – enough to stop a single bot hammering the forms, not a
// distributed attack (that would need a shared store like Upstash Redis).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

/**
 * - "bot": honeypot filled or form submitted too fast. Pretend success so the
 *   bot doesn't learn it was caught, but don't send anything.
 * - "rate-limited": too many submissions from this IP. Show an error.
 * - "ok": go ahead.
 */
export async function checkSpam(
  formData: FormData,
  form: string,
): Promise<"ok" | "bot" | "rate-limited"> {
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return "bot";

  const startedAt = Number(formData.get(STARTED_AT_FIELD));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_TIME_MS) return "bot";

  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(`${form}:${ip}`)) return "rate-limited";

  return "ok";
}
