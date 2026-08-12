import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CheckIcon, ShieldCheckIcon } from "@/components/icons";
import { SITE } from "@/lib/site";

export function Pricing({ dict }: { dict: Dictionary }) {
  const { pricing } = dict;
  const hasPrice = SITE.priceFromMAD !== null;

  return (
    <section className="bg-ink-50/70 py-20 sm:py-28">
      <SectionHeading
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        subtitle={pricing.subtitle}
      />

      <Container className="mt-14">
        <Reveal>
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-xl shadow-ink-950/5">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300"
              aria-hidden="true"
            />
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <ShieldCheckIcon className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold text-ink-950">
                  {pricing.planName}
                </h3>
              </div>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-sm font-medium text-ink-500">
                  {pricing.from}
                </span>
                <span className="text-4xl font-semibold tracking-tight text-ink-950">
                  {hasPrice ? SITE.priceFromMAD : "—"}
                </span>
                <span className="pb-1 text-sm font-medium text-ink-500">
                  {pricing.currency} {pricing.month}
                </span>
              </div>

              <div className="mt-8 border-t border-ink-100 pt-7">
                <p className="text-sm font-semibold uppercase tracking-widest text-ink-400">
                  {pricing.includes}
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {pricing.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-700"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#audit"
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-ink-950 text-base font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98]"
              >
                {pricing.cta}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-ink-400">
            {pricing.footnote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}