"use client";

import { useState } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ChevronDownIcon } from "@/components/icons";

export function HowItWorks({ dict }: { dict: Dictionary }) {
  const { how } = dict;
  const [active, setActive] = useState<number>(-1);
  const total = how.steps.length;

  const select = (index: number) => {
    setActive((current) => (current === index ? -1 : index));
  };

  const pct =
    active >= 0 ? (active / Math.max(1, total - 1)) * 100 : 0;

  return (
    <section id="how-it-works" className="bg-ink-50/70 py-20 sm:py-28">
      <SectionHeading
        eyebrow={how.eyebrow}
        title={how.title}
        subtitle={how.subtitle}
      />

      <Container className="mt-16">
        <div className="relative">
          <div
            className="absolute inset-x-[8%] top-6 hidden h-px overflow-hidden rounded-full bg-ink-200 lg:block"
            aria-hidden="true"
          >
            <div
              className="absolute start-0 top-0 h-full bg-ink-950 transition-all duration-700 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {how.steps.map((step, index) => {
              const isActive = active === index;
              const isOpen = isActive || (active < 0 && index === 0);
              return (
                <Reveal key={step.title} delay={index * 90}>
                  <button
                    type="button"
                    onClick={() => select(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        select(index);
                      }
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`hiw-panel-${index}`}
                    className={`group flex h-full w-full flex-col gap-4 rounded-3xl border p-5 text-start transition-all duration-500 sm:flex-row sm:items-start lg:flex-col lg:items-center lg:text-center ${
                      isActive
                        ? "border-ink-950 bg-ink-950 shadow-xl shadow-ink-950/15"
                        : "border-ink-200 bg-white hover:border-ink-400"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-sm font-semibold transition-all duration-500 ${
                        isActive
                          ? "border-transparent bg-white text-ink-950"
                          : "border-ink-200 bg-white text-ink-700 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3 lg:justify-center">
                        <h3
                          className={`text-base font-semibold transition-colors duration-500 ${
                            isActive ? "text-white" : "text-ink-950"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <ChevronDownIcon
                          className={`h-4 w-4 shrink-0 text-ink-400 transition-transform duration-500 lg:hidden ${
                            isActive ? "rotate-180 text-white" : ""
                          }`}
                        />
                      </div>

                      <div
                        id={`hiw-panel-${index}`}
                        className={`grid transition-all duration-500 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0 lg:grid-rows-[1fr] lg:opacity-100"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className={`mt-2 text-sm leading-relaxed transition-colors duration-500 ${
                              isActive ? "text-ink-300" : "text-ink-500"
                            }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}