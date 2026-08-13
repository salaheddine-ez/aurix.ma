"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/dictionaries/types";

export function DashNav({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const pathname = usePathname();
  const { nav } = dict.portal;

  const items = [
    { label: nav.overview, href: `/${lang}/dashboard` },
    { label: nav.backup, href: `/${lang}/dashboard/backup` },
    { label: nav.setup, href: `/${lang}/dashboard/backup/setup` },
    { label: nav.storage, href: `/${lang}/dashboard/backup/storage` },
    { label: nav.recovery, href: `/${lang}/dashboard/backup/recovery` },
  ];

  return (
    <nav aria-label={nav.overview} className="mt-8">
      <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-3 text-sm font-semibold transition-colors lg:py-2 ${
                active
                  ? "bg-white text-ink-950"
                  : "text-ink-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}