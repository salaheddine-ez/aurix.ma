"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/dictionaries/types";
import {
  ClockIcon,
  DatabaseIcon,
  GaugeIcon,
  HardDriveIcon,
  SettingsIcon,
} from "@/components/icons";
import type { IconProps } from "@/components/icons";

const NAV_ICONS: ((props: IconProps) => React.ReactElement)[] = [
  GaugeIcon,
  DatabaseIcon,
  SettingsIcon,
  HardDriveIcon,
  ClockIcon,
];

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
      <div className="flex flex-col gap-1 rounded-3xl border border-white/10 bg-white/5 p-1.5 sm:flex-row sm:items-center sm:rounded-full sm:p-1">
        {items.map((item, index) => {
          const active = pathname === item.href;
          const NavIcon = NAV_ICONS[index % NAV_ICONS.length];
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-200 sm:py-2 ${
                active
                  ? "bg-white text-ink-950 shadow-lg shadow-black/20"
                  : "text-ink-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <NavIcon
                className={`h-4 w-4 shrink-0 transition-colors ${
                  active ? "text-ink-950" : "text-ink-400 group-hover:text-white"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}