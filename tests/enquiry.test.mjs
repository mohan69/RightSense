import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry, enquiryEmail, deliverEnquiry, safeSource, sourceRisk } from "../src/lib/enquiry.ts";

const fixture = {
  requestId: "e45374c1-8735-4d89-8867-123456789abc",
  name: "Sample Buyer", company: "Example Manufacturing", email: "buyer@example.invalid",
  phone: "", industry: "Industrial manufacturing", businessRisk: "RFQ / proposal & bid margin",
  challenge: "Illustrative enquiry for QA only, never sent.", website: "", consent: true,
  source: "winsproposal-rfq-proof",
};
test("known inbound source and relevant RFQ priority preserved", () => {
  assert.equal(validateEnquiry(fixture).source, fixture.source);
  assert.equal(sourceRisk[fixture.source], fixture.businessRisk);
  assert.equal(sourceRisk["confirmiq-pilot"], "Trade capture & confirmation");
  assert.equal(safeSource("https://external.invalid"), "business-problem-intake");
  assert.equal(safeSource("__proto__"), "business-problem-intake");
});
for (const [name, overrides] of [
  ["missing consent", { consent: false }],
  ["bot honeypot", { website: "example.invalid" }],
  ["invalid email", { email: "foo@bar" }],
  ["email header injection", { email: "x@example.invalid\nBcc: recipient@bad.invalid" }],
  ["oversize text", { challenge: "x".repeat(2501) }],
  ["invalid business priority", { businessRisk: "unknown" }],
  ["invalid industry", { industry: "unknown" }],
  ["invalid reference", { requestId: "forged" }],
  ["missing required name", { name: "" }],
  ["invalid phone", { phone: "<script>" }],
]) {
  test(`rejects ${name}`, () => assert.equal(validateEnquiry({ ...fixture, ...overrides }), null));
}
test("email includes reference and no marketing consent", () => {
  const message = enquiryEmail(validateEnquiry({ ...fixture, to: "bad@example.invalid" }));
  assert.equal(message.replyTo, fixture.email);
  assert.ok(message.text.includes(fixture.requestId));
  assert.ok(message.text.includes("not marketing consent"));
  assert.ok(!message.text.includes("bad@example.invalid"));
});
const config = { apiKey: "dummy-only", from: "website@rightsense.in", to: "mohan@rightsense.in" };
test("provider acceptance requires reference; destination fixed and retry idempotent", async () => {
  let observed;
  const mock = async (url, options) => {
    observed = { url, ...options };
    return Response.json({ id: "fake_provider_reference" }, { status: 200 });
  };
  const enquiry = validateEnquiry(fixture);
  assert.equal(await deliverEnquiry(enquiry, config, mock), true);
  const body = JSON.parse(observed.body);
  assert.deepEqual(body.to, [config.to]);
  assert.equal(body.from, config.from);
  assert.equal(body.reply_to, fixture.email);
  assert.equal(observed.headers["Idempotency-Key"], `rightsense-enquiry/${fixture.requestId}`);
});
test("provider rejection, malformed success and timeout cannot produce a success message", async () => {
  const enquiry = validateEnquiry(fixture);
  assert.equal(await deliverEnquiry(enquiry, config, async () => new Response("", { status: 429 })), false);
  assert.equal(await deliverEnquiry(enquiry, config, async () => Response.json({ accepted: true })), false);
  assert.equal(await deliverEnquiry(enquiry, config, async () => { throw new Error("mock timeout"); }), false);
});
