"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries/types";
import { LOCALES } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { CloseIcon, MenuIcon } from "@/components/icons";

type NavItem = { label: string; href: string };

const LOCALE_LABELS: Record<Locale, string> = { en: "EN", ar: "ع" };

export function Navbar({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: NavItem[] = [
    { label: dict.nav.home, href: `/${lang}` },
    { label: dict.nav.howItWorks, href: "#how-it-works" },
    { label: dict.nav.service, href: "#how-it-works" },
    { label: dict.nav.security, href: "#security" },
    { label: dict.nav.faq, href: "#faq" },
    { label: dict.nav.contact, href: "#contact" },
  ];

  const localeSwitcher = (
    <div
      role="group"
      aria-label={dict.nav.language}
      className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-0.5"
    >
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          aria-current={locale === lang ? "page" : undefined}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            locale === lang
              ? "bg-white/15 text-white"
              : "text-ink-300 hover:text-white"
          }`}
        >
          {LOCALE_LABELS[locale]}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/5 bg-ink-950/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/20" : ""
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[72px] lg:px-8"
      >
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 text-white"
          aria-label={SITE.name}
        >
          <span className="logo-blob block h-9 w-9 overflow-hidden">
            <Image
              src="/logo.png"
              alt={SITE.name}
              width={36}
              height={36}
              className="h-9 w-9 object-cover"
              priority
            />
          </span>
          <span className="text-lg font-semibold tracking-tight">AURIX</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink-200 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          {localeSwitcher}
          <Link
            href="#audit"
            className="inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink-950 shadow-lg shadow-black/30 transition-colors hover:bg-brand-200"
          >
            {dict.nav.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {open ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          onClick={() => setOpen(false)}
          className="border-t border-white/10 bg-ink-950/95 backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4 sm:px-6">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              {localeSwitcher}
              <Link
                href="#audit"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-brand-200"
              >
                {dict.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}