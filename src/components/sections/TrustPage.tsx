import Link from "next/link";
import { companyIdentity, trustLinks } from "@/lib/trust";

export function TrustPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section className="bg-white">
      <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">RightSense · Corporate website information</p>
        <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-600">{intro}</p>
        <div className="mt-8 space-y-7 text-ink-700 leading-relaxed [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-900 [&_a]:text-brand-700 [&_a]:underline">
          {children}
          <section className="rounded-xl border border-line bg-canvas p-5">
            <h2>Company and contact</h2>
            <p>{companyIdentity.name}<br />{companyIdentity.address}<br />CIN: {companyIdentity.cin}<br />GSTIN: {companyIdentity.gstin}</p>
            <p className="mt-3">Enquiries and data-handling questions: <a href={`mailto:${companyIdentity.email}`} className="break-all">{companyIdentity.email}</a>.</p>
          </section>
        </div>
        <nav aria-label="Trust centre" className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
          {trustLinks.map(link => <Link key={link.href} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline" href={link.href}>{link.label}</Link>)}
          <Link className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline" href="/contact">Contact us</Link>
        </nav>
      </article>
    </section>
  );
}
