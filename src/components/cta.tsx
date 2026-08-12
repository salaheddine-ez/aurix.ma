import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ArrowRightIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/site";

export function CTA({ dict }: { dict: Dictionary }) {
  const { cta } = dict;

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[400px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-balance text-white sm:text-5xl">
            {cta.titleLine1}
            <span className="text-gradient-dark block">{cta.titleLine2}</span>
          </h2>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#audit"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-ink-950 shadow-xl shadow-black/30 transition-all hover:bg-brand-200 active:scale-[0.98] sm:w-auto"
            >
              {cta.ctaPrimary}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </a>
            <a
              href={buildWhatsAppLink(cta.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 active:scale-[0.98] sm:w-auto"
            >
              {cta.ctaSecondary}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}