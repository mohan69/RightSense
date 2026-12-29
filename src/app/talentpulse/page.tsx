import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TalentPulse availability | RightSense",
  description: "TalentPulse is not currently accepting new engagements.",
  robots: { index: false, follow: true },
};
export default function TalentPulsePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-900">TalentPulse availability</h1>
      <p className="mt-4 text-lg text-ink-600">TalentPulse is not currently accepting new engagements.</p>
      <Link href="/platforms" className="mt-6 inline-flex min-h-11 items-center font-semibold text-brand-700 underline">Explore the current RightSense portfolio</Link>
    </section>
  );
}
