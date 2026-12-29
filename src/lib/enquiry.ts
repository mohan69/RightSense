/** Public enquiry context and browser-only field choices. */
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
