import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

export function ProblemSection({ dict }: { dict: Dictionary }) {
  const { problem } = dict;

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-ink-500">
            {problem.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl">
            {problem.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-ink-500">
            {problem.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problem.risks.map((risk, index) => (
            <Reveal key={risk.title} delay={index * 80}>
              <div className="group h-full rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-lg hover:shadow-ink-950/5">
                <span className="inline-flex h-8 w-12 items-center justify-center rounded-lg bg-ink-100 text-xs font-semibold text-ink-700 transition-colors group-hover:bg-ink-950 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink-950">
                  {risk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {risk.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-16 overflow-hidden rounded-2xl border border-ink-200 bg-gradient-to-br from-ink-100 via-white to-white p-8 sm:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-ink-200/60 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative text-center">
              <p className="text-lg font-medium leading-relaxed text-ink-700 sm:text-xl">
                {problem.note}
              </p>
              <p className="mx-auto mt-3 max-w-xl text-2xl font-semibold leading-snug text-balance sm:text-3xl">
                <span className="text-gradient">{problem.claim}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}