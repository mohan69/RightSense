import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CtaLink } from "@/types/site";

type CTASectionProps = {
  title: string;
  subtitle: string;
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
};

function CtaButton({ cta, secondary = false }: { cta: CtaLink; secondary?: boolean }) {
  const external = /^https?:/.test(cta.href);
  const className = cn(buttonVariants({ size: "lg", variant: secondary ? "outline" : "default" }),
    "max-w-full h-auto min-h-12 px-5 py-3 whitespace-normal text-center sm:px-7",
    secondary ? "border-white/20 text-white bg-white/5 hover:bg-white/10" : "bg-white text-ink-900 hover:bg-ink-100");
  const icon = external ? <ExternalLink className="h-4 w-4 shrink-0" aria-hidden /> : !secondary ? <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /> : null;
  return external
    ? <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>{cta.label}{icon}</a>
    : <Link href={cta.href} className={className}>{cta.label}{icon}</Link>;
}

export function CTASection({ title, subtitle, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <div aria-hidden className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:60px_60px]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(28,71,216,0.30),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-28">
        <h2 className="text-3xl font-semibold tracking-tight text-white text-balance leading-[1.15] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">{subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton cta={primaryCta} />
          {secondaryCta ? <CtaButton cta={secondaryCta} secondary /> : null}
        </div>
      </div>
    </section>
  );
}
