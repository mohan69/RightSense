import Link from "next/link";
import { TrustPage } from "@/components/sections/TrustPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Security & data handling", description: "Corporate website data boundaries and enterprise discovery.", path: "/security" });

export default function SecurityPage() {
  return <TrustPage title="Security & data handling" intro="Start with one high-level business question. Enterprise access, evidence and decision authority should be agreed before a live proof.">
    <section><h2>Corporate website boundary</h2><p>The corporate enquiry workflow is browser-only preparation of an email. It requires no enterprise account, source-system credential or production dataset. Review the prepared message before sending via your email app. See <Link href="/privacy">privacy and enquiry handling</Link>.</p></section>
    <section><h2>Public demonstrations</h2><p>Public website examples illustrate workflows, economic exposure and human approval steps. They are not production integrations or actual customer financial outcomes. Do not enter confidential material into public demonstrations.</p></section>
    <section><h2>Enterprise discovery and proof</h2><p>For separately scoped work, discuss the permitted data, purpose, integration boundary, authorised access, responsibilities, environment and measurement approach with RightSense. Product-specific data handling, AI providers, retention and access controls must be reviewed for the engagement. This page does not make a certification, compliance, residency or blanket security guarantee.</p></section>
    <section><h2>Assurance enquiries</h2><p>Contact us privately for relevant assurance information or to report a suspected website security issue. Please avoid sensitive details and credentials.</p></section>
  </TrustPage>;
}
