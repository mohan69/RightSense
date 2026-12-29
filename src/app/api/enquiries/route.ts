import { createHash } from "node:crypto";
import { deliverEnquiry, validateEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";
const maxBodyBytes = 16 * 1024;
const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; until: number }>();
const maxKeys = 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function response(status: number, code: string, extra: Record<string, string> = {}) {
  return Response.json({ code, ...extra }, { status, headers: { "Cache-Control": "no-store" } });
}
async function readLimitedBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("missing_body");
  const parts: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const next = await reader.read();
      if (next.done) break;
      size += next.value.byteLength;
      if (size > maxBodyBytes) { await reader.cancel(); throw new Error("oversize"); }
      parts.push(next.value);
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(parts).toString("utf8"));
}
function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const configured = (process.env.RIGHTSENSE_ENQUIRY_ALLOWED_ORIGINS ?? "").split(",").map(x => x.trim()).filter(Boolean);
  const allowed = new Set(["https://rightsense.in", "https://www.rightsense.in", ...configured]);
  // Local verification only; no special production bypass.
  if (process.env.NODE_ENV !== "production" && origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  return origin !== null && allowed.has(origin);
}
function rateAllowed(email: string, now = Date.now()) {
  // Bounded, instance-local anti-abuse; configure ingress rate limiting before launch.
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const keys = ["global", createHash("sha256").update(email.toLowerCase()).digest("hex")];
  if (keys.some(key => attempts.size >= maxKeys && !attempts.has(key))) return false;
  const limits = [60, 5];
  if (keys.some((key, index) => (attempts.get(key)?.count ?? 0) >= limits[index])) return false;
  for (const key of keys) {
    const old = attempts.get(key);
    attempts.set(key, { count: (old?.count ?? 0) + 1, until: old?.until ?? now + windowMs });
  }
  return true;
}

export async function POST(request: Request) {
  if (!allowedOrigin(request)) return response(403, "origin_not_allowed");
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return response(415, "invalid_content_type");
  }
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return response(413, "invalid_enquiry");
  let raw: unknown;
  try { raw = await readLimitedBody(request); } catch { return response(400, "invalid_enquiry"); }
  const enquiry = validateEnquiry(raw);
  if (!enquiry) return response(400, "invalid_enquiry");

  // No default live transport. Runtime configuration and owner/legal review are release gates.
  const apiKey = process.env.RIGHTSENSE_ENQUIRY_RESEND_API_KEY;
  const from = process.env.RIGHTSENSE_ENQUIRY_FROM;
  const to = process.env.RIGHTSENSE_ENQUIRY_TO;
  if (process.env.RIGHTSENSE_ENQUIRY_ENABLED !== "true" || !apiKey || !from || !to ||
      !emailPattern.test(from) || !emailPattern.test(to) ||
      !from.toLowerCase().endsWith("@rightsense.in") || !to.toLowerCase().endsWith("@rightsense.in")) {
    return response(503, "delivery_unavailable");
  }
  if (!rateAllowed(enquiry.email)) return response(429, "try_later");

  if (!await deliverEnquiry(enquiry, { apiKey, from, to })) return response(503, "delivery_unavailable");
  // A provider acceptance is not proof of mailbox delivery.
  return response(202, "accepted", { reference: enquiry.requestId });
}
