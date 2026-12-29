import Link from "next/link";
import { TrustPage } from "@/components/sections/TrustPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Security & data handling", description: "RightSense website data boundaries and enterprise review.", path: "/security" });

export default function SecurityPage() {
  return <TrustPage title="Security & data handling" intro="We start with a narrowly scoped business question and agree evidence access and decision authority before extending into an enterprise environment.">
    <section><h2>Corporate website boundary</h2><p>This public website does not require an enterprise account, source-system credentials or a production dataset for an initial enquiry. Website submissions are limited in size and validated server-side when the delivery service is enabled. Enquiry messages are routed only to a configured RightSense mailbox; no arbitrary destination is accepted from a visitor.</p></section>
    <section><h2>Public demonstrations</h2><p>Public website examples illustrate a workflow, potential economic exposure and human approval steps. They are not production integrations or actual customer financial outcomes. Do not enter confidential material into public demos.</p></section>
    <section><h2>Enterprise discovery and proof</h2><p>During a separate scoping conversation, we agree the permitted data, purpose, integration boundary, authorised access, responsibilities, environment and how an outcome will be verified. Where a product uses AI, identity, subprocessors, information retention and model/data-handling arrangements need a product-specific review. Consequential operational and commercial decisions remain with authorised people in the governed proof.</p></section>
    <section><h2>Assurance requests and incident reporting</h2><p>Ask us for the relevant hosting, access control, encryption, data residency, provider, retention and security information during vendor review. No independent certification, compliance status, storage location or blanket security guarantee is claimed here. To report a suspected website security issue, contact us privately with a non-sensitive description and do not include credentials or exploit live systems. See the <Link href="/privacy">privacy notice</Link>.</p></section>
  </TrustPage>;
}
