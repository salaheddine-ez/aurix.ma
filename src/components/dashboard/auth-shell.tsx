import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/dictionaries/types";
import { SITE } from "@/lib/site";
import { ArrowRightIcon } from "@/components/icons";

export function LogoBlob() {
  return (
    <span className="logo-blob block h-12 w-12 overflow-hidden">
      <Image
        src="/logo.png"
        alt={SITE.name}
        width={48}
        height={48}
        className="h-12 w-12 object-cover"
      />
    </span>
  );
}

export function AuthBranding({
  dict,
  lang,
}: {
  dict: Dictionary;
  lang: Locale;
}) {
  const { portal, nav } = dict;
  const auth = portal.auth;
  return (
    <>
      <LogoBlob />
      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-balance">
        {portal.subtitle}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-300">{auth.demoNote}</p>
      <Link
        href={`/${lang}`}
        className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
      >
        {nav.home}
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
      </Link>
    </>
  );
}