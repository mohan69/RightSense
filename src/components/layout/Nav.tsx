"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNav, siteConfig } from "@/lib/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const marketNav = primaryNav.filter((item) => ["/manufacturing-use-cases", "/proof", "/about"].includes(item.href));
const productNav = primaryNav.filter((item) => ["/pulseiq", "/winsproposal", "/confirmiq", "https://cloudcxo.in"].includes(item.href));
const navLink = "inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:bg-canvas hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [productsOpen, setProductsOpen] = React.useState(false);
  const header = React.useRef<HTMLElement>(null);
  const productGroup = React.useRef<HTMLDivElement>(null);
  const productsButton = React.useRef<HTMLButtonElement>(null);
  const menuButton = React.useRef<HTMLButtonElement>(null);
  const closeMenus = () => { setOpen(false); setProductsOpen(false); };

  React.useEffect(() => {
    function handleOutside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (productGroup.current && !productGroup.current.contains(event.target)) setProductsOpen(false);
      if (header.current && !header.current.contains(event.target)) setOpen(false);
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (productsOpen) { setProductsOpen(false); productsButton.current?.focus(); }
      else if (open) { setOpen(false); menuButton.current?.focus(); }
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [productsOpen, open]);

  return (
    <header ref={header} className="sticky top-0 z-50 w-full border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link href="/" onClick={closeMenus} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-ink-900">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-600 text-white text-xs font-bold">R</span>
          <span>{siteConfig.shortName}</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {marketNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenus}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className={cn(navLink, pathname.startsWith(item.href) && "text-ink-900")}>{item.label}</Link>
          ))}
          <div ref={productGroup} className="relative">
            <button ref={productsButton} type="button" className={navLink}
              aria-expanded={productsOpen} aria-controls="desktop-products" onClick={() => setProductsOpen(v => !v)}>
              Products <span aria-hidden="true" className={cn("ml-1 transition-transform", productsOpen && "rotate-180")}>⌄</span>
            </button>
            <div id="desktop-products" hidden={!productsOpen} className="absolute right-0 top-full z-50 mt-2 min-w-48 rounded-lg border border-line bg-white p-2 shadow-lg">
              {productNav.map((item) => <Link key={item.href} href={item.href} onClick={closeMenus}
                className={cn(navLink, "flex")}>{item.label}</Link>)}
              <Link href="/platforms" onClick={closeMenus} className={cn(navLink, "flex")}>Portfolio</Link>
            </div>
          </div>
          <a href="https://advaitha.tech/" className={navLink}>Advaitha</a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/contact?source=business-problem-intake" onClick={closeMenus}
            className={cn(buttonVariants({ size: "sm" }), "min-h-11 md:hidden lg:inline-flex")}>
            <span className="lg:hidden">Discuss</span><span className="hidden lg:inline">Bring Your Business Problem</span>
          </Link>
          <button ref={menuButton} type="button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink-700 md:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-auto border-t border-line bg-white md:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
          {marketNav.map(item => <Link key={item.href} href={item.href} onClick={closeMenus} className={navLink}>{item.label}</Link>)}
          <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wide text-ink-500">Products</p>
          {productNav.map(item => <Link key={item.href} href={item.href} onClick={closeMenus} className={navLink}>{item.label}</Link>)}
          <Link href="/platforms" onClick={closeMenus} className={navLink}>Portfolio</Link>
          <a href="https://advaitha.tech/" onClick={closeMenus} className={navLink}>Advaitha</a>
          <Link href="/contact?source=business-problem-intake" onClick={closeMenus} className={cn(buttonVariants(), "mt-2 min-h-11 w-full")}>Bring Your Business Problem</Link>
        </div>
      </nav>
    </header>
  );
}
