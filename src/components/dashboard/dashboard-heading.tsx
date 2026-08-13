import { Container } from "@/components/container";
import { DashNav } from "@/components/dashboard/dash-nav";
import { AccountChip } from "@/components/dashboard/account-chip";
import type { Dictionary, Locale } from "@/dictionaries/types";

export function DashboardHeading({
  dict,
  lang,
  eyebrow,
  title,
  subtitle,
}: {
  dict: Dictionary;
  lang: Locale;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-200 bg-ink-950 py-12 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[120px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            {eyebrow ?? dict.portal.eyebrow}
          </p>
          <AccountChip dict={dict} lang={lang} />
        </div>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-ink-300">
            {subtitle}
          </p>
        ) : null}
        <div className="mt-8">
          <DashNav dict={dict} lang={lang} />
        </div>
      </Container>
    </section>
  );
}