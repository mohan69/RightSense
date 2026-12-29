import Link from "next/link";
import { ecosystemAdvaitha, siteConfig, platforms, primaryNav } from "@/lib/content";
import { companyIdentity, trustLinks } from "@/lib/trust";

const parentDescription = "Enterprise AI for manufacturing and project businesses—starting with one measurable business outcome.";
const siteLinks = primaryNav.filter(item => ["/ai-process-redesign", "/manufacturing-use-cases", "/proof", "/platforms", "/about", "/contact"].includes(item.href));

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2 min-w-0">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-900">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white text-xs font-bold">R</span>
            <span>{siteConfig.name}</span>
          </Link>
          <p className="mt-3 max-w-md text-sm text-ink-600">{parentDescription}</p>
          <address className="mt-4 not-italic text-sm text-ink-600 leading-relaxed">
            {companyIdentity.name}<br />{companyIdentity.address}<br />
            <span className="break-all">CIN: {companyIdentity.cin}</span><br />
            <span className="break-all">GSTIN: {companyIdentity.gstin}</span><br />
            <a href={`mailto:${companyIdentity.email}`} className="inline-flex min-h-11 items-center break-all text-brand-700 underline">{companyIdentity.email}</a>
          </address>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Ecosystem</h2>
          <ul className="mt-2">
            <li><a href={ecosystemAdvaitha.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm text-ink-700 hover:text-ink-900">Advaitha — Human + AI Decision Architecture</a></li>
            {platforms.filter(p => p.name !== "Advaitha").map(p => (
              <li key={p.href}><Link href={p.href} className="inline-flex min-h-11 items-center text-sm text-ink-700 hover:text-ink-900">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Site</h2>
          <ul className="mt-2">
            {siteLinks.map(item => <li key={item.href}><Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-ink-700 hover:text-ink-900">{item.label}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-4 text-xs text-ink-600 sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <nav aria-label="Legal and trust" className="flex flex-wrap gap-x-4">
            {trustLinks.map(link => <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center underline hover:text-ink-900">{link.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
