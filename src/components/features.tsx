import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  EyeIcon,
  LockIcon,
  RefreshIcon,
  SettingsIcon,
  TagIcon,
  ZapIcon,
} from "@/components/icons";

const ICONS = [ZapIcon, EyeIcon, LockIcon, RefreshIcon, SettingsIcon, TagIcon];

export function Features({ dict }: { dict: Dictionary }) {
  const { features } = dict;

  return (
    <section className="bg-white py-20 sm:py-28">
      <SectionHeading
        eyebrow={features.eyebrow}
        title={features.title}
        subtitle={features.subtitle}
      />

      <Container className="mt-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.cards.map((card, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal key={card.title} delay={(index % 3) * 90}>
                <div className="group flex h-full gap-4 rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-lg hover:shadow-ink-950/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-100 text-ink-900 transition-colors group-hover:bg-ink-950 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink-950">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}