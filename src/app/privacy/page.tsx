import { TrustPage } from "@/components/sections/TrustPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy & enquiry handling", description: "How the RightSense corporate website prepares business enquiries.", path: "/privacy" });

export default function PrivacyPage() {
  return <TrustPage title="Privacy & enquiry handling" intro="This page describes the enquiry workflow on rightsense.in. It is limited to this corporate website; separate product services and customer engagements have their own data-handling arrangements.">
    <section><h2>Preparing an enquiry</h2><p>The enquiry form prepares a message in your browser using the name, company, work email, optional phone, industry, business priority and high-level question that you choose to provide. It does not submit the enquiry to a website server, create an account or add you to a marketing list. You choose whether to open your email app, review and send the message, or copy it into another email app.</p></section>
    <section><h2>Email and ordinary website operation</h2><p>If you send an email, the message passes through your email provider and our business email service to the intended RightSense contact. Hosting and network systems may handle technical information such as IP addresses and access records to deliver pages. For questions about correspondence or the handling of your information, contact RightSense using the details below.</p></section>
    <section><h2>Before sharing confidential material</h2><p>Share only a high-level business question at this stage. Do not put source-system credentials, trade secrets, customer or employee data, or confidential financial documents into a public website form. Agree the evidence scope and appropriate safeguards with RightSense before sharing confidential material during a separately scoped engagement.</p></section>
  </TrustPage>;
}
