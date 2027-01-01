"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { buttonClasses } from "@/components/ui/Button";

type NavbarProps = {
  /** Logo dirender di server (cek ketersediaan file) lalu diteruskan ke sini. */
  logo: ReactNode;
  storeName?: string;
  phone?: string | null;
};

export function Navbar({ logo, storeName = siteConfig.name, phone }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const elevated = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        elevated
          ? "border-b border-border bg-white/90 shadow-[0_6px_20px_-16px_rgba(36,49,36,0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-cream/80 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Navigasi utama" className="container flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/#beranda"
          className="shrink-0 rounded-full"
          aria-label={`${storeName} — kembali ke beranda`}
          onClick={() => setOpen(false)}
        >
          {logo}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-4 py-2 text-[15px] font-semibold text-text-primary transition-colors hover:bg-soft-yellow hover:text-deep-green"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppUrl(undefined, phone)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "md", "hidden sm:inline-flex")}
          >
            Hubungi Kami
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-deep-green transition-colors hover:bg-soft-yellow lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="animate-fade-down border-t border-border bg-white lg:hidden">
          <ul className="container flex flex-col gap-1 py-4">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center rounded-2xl px-4 text-base font-semibold text-text-primary transition-colors hover:bg-soft-yellow hover:text-deep-green"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={getWhatsAppUrl(undefined, phone)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={buttonClasses("primary", "lg", "w-full")}
              >
                Hubungi Kami
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
