import Link from "next/link";
import { TrustPage } from "@/components/sections/TrustPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Website terms", description: "Terms for browsing and contacting RightSense through its corporate website.", path: "/terms" });

export default function TermsPage() {
  return <TrustPage title="Website terms" intro="These terms concern the informational corporate website. They are not subscription, licence or implementation terms for a paid RightSense product.">
    <section><h2>Purpose and demonstration material</h2><p>The website provides information about RightSense, its portfolio and ways to discuss a business problem. Public examples, scenarios and value estimates are illustrative rather than customer results, guarantees, quotations or commitments. A live proof needs agreed data, business ownership, measurement and approval responsibilities.</p></section>
    <section><h2>Acceptable use</h2><p>Use the website lawfully and do not interfere with its normal operation, submit spam, impersonate another person, attempt unauthorised access, or share another party’s confidential or personal information without permission. The public enquiry form is for a high-level discussion, not confidential file exchange.</p></section>
    <section><h2>Engagement and commercial terms</h2><p>An enquiry or demonstration does not create a paid contract, promise a result, establish fees or grant product access. Scope, fees, responsibilities, service levels, confidentiality, data-handling arrangements and applicable product terms are agreed separately before an engagement begins.</p></section>
    <section><h2>Links and portfolio products</h2><p>Links to other websites may lead to separate services with their own notices and conditions. Review their applicable terms. Our <Link href="/privacy">privacy notice</Link> explains how this corporate website handles an enquiry.</p></section>
  </TrustPage>;
}
