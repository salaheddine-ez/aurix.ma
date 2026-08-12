import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CheckIcon } from "@/components/icons";

export function Security({ dict }: { dict: Dictionary }) {
  const { security } = dict;

  return (
    <section
      id="security"
      className="relative overflow-hidden bg-ink-950 py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative">
        <SectionHeading
          eyebrow={security.eyebrow}
          title={security.title}
          subtitle={security.intro}
          dark
        />

        <Container className="mt-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {security.practices.map((practice, index) => (
              <Reveal key={practice.title} delay={(index % 3) * 80}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {practice.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">
                    {practice.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-12 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-6 sm:items-center">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-white sm:mt-0" />
              <p className="text-sm font-medium leading-relaxed text-white sm:text-base">
                {security.note}
              </p>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}