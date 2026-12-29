/** Public intake schema and server-side delivery contract. No confidential attachments. */
export const sourceLabels = {
  "business-problem-intake": "Business problem intake",
  "pulseiq-founding-cohort": "PulseIQ founding-customer proof",
  "founder-conversation": "Founder conversation",
  "winsproposal-rfq-proof": "WinsProposal RFQ / proposal proof",
  "confirmiq-pilot": "ConfirmIQ pilot",
  "cloudcxo": "CloudCXO executive expertise",
} as const;

export type EnquirySource = keyof typeof sourceLabels;
export function safeSource(value: unknown): EnquirySource {
  return typeof value === "string" && Object.hasOwn(sourceLabels, value)
    ? value as EnquirySource
    : "business-problem-intake";
}

export const industries = [
  "Industrial manufacturing", "EPC", "Valve manufacturer", "Pump manufacturer",
  "Industrial equipment OEM", "Project-based manufacturer", "Mid-market enterprise", "Other",
] as const;
export const risks = [
  "Customer distress", "Supplier / sub-tier risk", "Logistics / external disruption",
  "Revenue & margin", "Delivery confidence", "Shipment & cash", "RFQ / proposal & bid margin",
  "Trade capture & confirmation", "Fractional executive / specialist expertise", "Other",
] as const;
export const sourceRisk: Partial<Record<EnquirySource, typeof risks[number]>> = {
  "winsproposal-rfq-proof": "RFQ / proposal & bid margin",
  "confirmiq-pilot": "Trade capture & confirmation",
  "cloudcxo": "Fractional executive / specialist expertise",
};

export type Enquiry = {
  requestId: string;
  source: EnquirySource;
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  businessRisk: string;
  challenge: string;
  consent: true;
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const idPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const printable = (v: string) => !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v);
export function validateEnquiry(raw: unknown): Enquiry | null {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  const field = (name: string, min: number, max: number) => {
    const value = input[name];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed.length >= min && trimmed.length <= max && printable(trimmed) ? trimmed : null;
  };
  // Reject bot-filled honeypot without retaining it.
  if (input.website !== "" || input.consent !== true) return null;
  const requestId = field("requestId", 36, 36);
  const name = field("name", 2, 120);
  const company = field("company", 2, 160);
  const email = field("email", 5, 254);
  const phone = field("phone", 0, 40);
  const industry = field("industry", 1, 100);
  const businessRisk = field("businessRisk", 1, 100);
  const challenge = field("challenge", 10, 2500);
  if (!requestId || !idPattern.test(requestId) || !name || !company || !email ||
      !emailPattern.test(email) || /[\r\n]/.test(email) || phone === null ||
      (phone !== "" && !/^[0-9+().\s-]+$/.test(phone)) ||
      !industry || !(industries as readonly string[]).includes(industry) ||
      !businessRisk || !(risks as readonly string[]).includes(businessRisk) || !challenge) return null;
  return { requestId, source: safeSource(input.source), name, company, email, phone,
    industry, businessRisk, challenge, consent: true };
}

export function enquiryEmail(enquiry: Enquiry) {
  return {
    subject: `RightSense enquiry: ${sourceLabels[enquiry.source]}`,
    replyTo: enquiry.email,
    text: [
      `Reference: ${enquiry.requestId}`, `Interest: ${sourceLabels[enquiry.source]}`,
      `Name: ${enquiry.name}`, `Company: ${enquiry.company}`, `Work email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || "Not provided"}`, `Industry: ${enquiry.industry}`,
      `Business priority: ${enquiry.businessRisk}`, "", enquiry.challenge, "",
      "The visitor requested follow-up for this enquiry only; not marketing consent.",
    ].join("\n"),
  };
}

export type EnquiryDeliveryConfig = { apiKey: string; from: string; to: string };

/** Keep a visitor's address in Reply-To, never in the configured sender or recipient. */
export async function deliverEnquiry(
  enquiry: Enquiry,
  config: EnquiryDeliveryConfig,
  send: typeof fetch = fetch,
): Promise<boolean> {
  const message = enquiryEmail(enquiry);
  try {
    const upstream = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `rightsense-enquiry/${enquiry.requestId}`,
      },
      body: JSON.stringify({
        from: config.from, to: [config.to], reply_to: message.replyTo,
        subject: message.subject, text: message.text,
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!upstream.ok) return false;
    const result: unknown = await upstream.json();
    return !!(result && typeof result === "object" && "id" in result &&
      typeof result.id === "string" && result.id);
  } catch {
    // Do not log provider errors, credentials or request contents.
    return false;
  }
}
