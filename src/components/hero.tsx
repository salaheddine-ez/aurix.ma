import type { Dictionary, Locale } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ArrowRightIcon, CheckIcon, LockIcon } from "@/components/icons";

export function Hero({ dict }: { dict: Dictionary; lang: Locale }) {
  const { hero } = dict;

  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-160px] top-1/3 h-[360px] w-[360px] rounded-full bg-brand-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-28">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-100">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                {hero.badge}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {hero.titleLine1}
                <span className="text-gradient-dark block">{hero.titleLine2}</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-300">
                {hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#audit"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-ink-950 shadow-xl shadow-black/30 transition-all hover:bg-brand-200 active:scale-[0.98]"
                >
                  {hero.ctaPrimary}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 text-base font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 active:scale-[0.98]"
                >
                  {hero.ctaSecondary}
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-6 flex items-center gap-2 text-sm text-ink-400">
                <CheckIcon className="h-4 w-4 shrink-0 text-brand-300" />
                {hero.trust}
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-brand-500/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`relative flex h-2 w-2`}
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  <span className="text-xs font-medium text-brand-100">
                    {hero.dashboard.subtitle}
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
                  {hero.dashboard.title}
                </h3>
                <ul className="mt-3 divide-y divide-white/5">
                  {hero.dashboard.rows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="text-ink-300">{row.label}</span>
                      <span
                        className={`flex items-center gap-2 font-semibold ${
                          row.status === "warning"
                            ? "text-brand-300"
                            : row.status === "success"
                              ? "text-white"
                              : "text-white"
                        }`}
                      >
                        {row.status ? (
                          <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span
                              className={`absolute inline-flex h-full w-full animate-pulse-soft rounded-full ${
                                row.status === "success"
                                  ? "bg-white"
                                  : "bg-brand-400"
                              }`}
                            />
                            <span
                              className={`relative inline-flex h-2 w-2 rounded-full ${
                                row.status === "success"
                                  ? "bg-white"
                                  : "bg-brand-400"
                              }`}
                            />
                          </span>
                        ) : null}
                        {row.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="absolute -right-3 -top-4 hidden rounded-xl border border-white/10 bg-ink-900/90 px-3 py-2 text-xs font-medium text-white shadow-xl shadow-black/30 backdrop-blur-sm sm:block">
              <span className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-white" />
                {hero.chipRecovery}
              </span>
            </div>
            <div className="float-soft absolute -bottom-4 -left-3 hidden rounded-xl border border-white/10 bg-ink-900/90 px-3 py-2 text-xs font-medium text-white shadow-xl shadow-black/30 backdrop-blur-sm sm:block">
              <span className="flex items-center gap-1.5">
                <LockIcon className="h-3.5 w-3.5 text-brand-300" />
                {hero.chipEncrypted}
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}