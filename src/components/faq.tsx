import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PlusIcon } from "@/components/icons";

export function FAQ({ dict }: { dict: Dictionary }) {
  const { faq } = dict;

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <SectionHeading
        eyebrow={faq.eyebrow}
        title={faq.title}
        subtitle={faq.subtitle}
      />

      <Container className="mt-14">
        <Reveal>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink-100 bg-white">
            {faq.items.map((item, index) => (
              <details
                key={item.q}
                name="faq"
                className={`group ${index > 0 ? "border-t border-ink-100" : ""}`}
                >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-start text-base font-medium text-ink-950 transition-colors hover:bg-ink-50 sm:px-8 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-all group-open:rotate-45 group-open:border-ink-950 group-open:text-ink-950">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-ink-500 sm:px-8">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}