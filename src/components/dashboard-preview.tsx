"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Counter } from "@/components/counter";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const TICK_MS = 2200;

export function DashboardPreview({
  dict,
  lang,
}: {
  dict: Dictionary;
  lang: Locale;
}) {
  const { dashboard } = dict;
  const activityMax = Math.max(...dashboard.charts.activity.values);
  const storageMax = Math.max(...dashboard.charts.storage.values);

  const [tick, setTick] = useState(0);
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const formatTime = () =>
      new Date().toLocaleTimeString(lang, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

    if (clockRef.current) {
      clockRef.current.textContent = formatTime();
    }

    const id = window.setInterval(() => {
      setTick((current) => current + 1);
      if (clockRef.current) {
        clockRef.current.textContent = formatTime();
      }
    }, TICK_MS);

    return () => window.clearInterval(id);
  }, [lang]);

  const health = 96 + (tick % 3);
  const successful = 124 + (tick % 5);
  const failed = 2 + ((tick + 1) % 3);
  const devices = 18 + (tick % 4);
  const metricValues = [health, successful, failed, devices];

  const storagePercent = Math.min(
    100,
    Math.max(10, Math.round(dashboard.storage.percent + Math.sin(tick * 0.7) * 3))
  );
  const ringPercent = Math.abs(
    0.94 + 0.04 * Math.sin(tick * 0.5)
  );
  const barHeight = (value: number, max: number, index: number) =>
    Math.max(
      6,
      Math.min(100, (value / max) * 100 + Math.sin(tick * 0.7 + index * 1.2) * 6)
    );

  return (
    <section className="bg-white py-20 sm:py-28">
      <SectionHeading
        eyebrow={dashboard.eyebrow}
        title={dashboard.title}
        subtitle={dashboard.subtitle}
      />

      <Container className="mt-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ink-200/70 bg-ink-950 shadow-2xl shadow-ink-950/20">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/10 to-transparent"
              aria-hidden="true"
            />

            <div className="relative p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="text-sm font-medium text-white">
                    {dashboard.overview}
                  </span>
                  <span
                    ref={clockRef}
                    className="text-xs tabular-nums text-brand-400"
                    aria-hidden="true"
                  >
                    —:—:—
                  </span>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-brand-100">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  {dashboard.live}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {dashboard.metrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-brand-200">
                        {metric.label}
                      </span>
                      {metric.status ? (
                        <span
                          className={`h-2 w-2 rounded-full ${
                            metric.status === "warning"
                              ? "bg-brand-400"
                              : "bg-white"
                          }`}
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      <Counter
                        key={`${metric.label}-${tick}`}
                        value={metricValues[index] ?? metric.value}
                        suffix={metric.suffix ?? ""}
                        duration={TICK_MS - 700}
                      />
                    </p>
                    {metric.hint ? (
                      <p className="mt-1 text-xs text-ink-400">{metric.hint}</p>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:gap-4 lg:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-brand-200">
                      {dashboard.storage.label}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {dashboard.storage.used} / {dashboard.storage.total}
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400 transition-all duration-700"
                      style={{ width: `${storagePercent}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                  </span>
                  <div>
                    <p className="text-xs text-brand-200">
                      {dashboard.recovery.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {dashboard.recovery.value}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:gap-4 lg:grid-cols-3">
                <ChartCard title={dashboard.charts.activity.title} hint={dashboard.charts.activity.hint}>
                  <div className="flex h-36 items-end justify-between gap-1.5 sm:gap-2">
                    {dashboard.charts.activity.values.map((value, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >
                        <div
                          className="grow-bar w-full rounded-t-md bg-gradient-to-t from-white/25 to-white/10 transition-all duration-700"
                          style={{
                            height: `${barHeight(value, activityMax, index)}%`,
                            animationDelay: `${index * 70}ms`,
                          }}
                        />
                        <span className="text-[11px] text-ink-400 lg:text-[10px]">
                          {dashboard.charts.activity.days[index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </ChartCard>

                <ChartCard title={dashboard.charts.storage.title} hint={dashboard.charts.storage.hint}>
                  <div className="flex h-36 items-end justify-between gap-1.5 sm:gap-2">
                    {dashboard.charts.storage.values.map((value, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >
                        <div
                          className="grow-bar w-full rounded-t-md bg-gradient-to-t from-brand-600/70 to-brand-300 transition-all duration-700"
                          style={{
                            height: `${barHeight(value, storageMax, index)}%`,
                            animationDelay: `${index * 80}ms`,
                          }}
                        />
                        <span className="text-[11px] text-ink-400 lg:text-[10px]">
                          {dashboard.charts.storage.labels[index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </ChartCard>

                <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white">
                      {dashboard.charts.success.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-400">
                    {dashboard.charts.success.hint}
                  </p>
                  <div className="flex flex-1 items-center justify-center py-5">
                    <div
                      className="relative h-28 w-28"
                      role="img"
                      aria-label={`${Math.round(ringPercent * 100)}%`}
                    >
                      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                        <circle
                          cx="60"
                          cy="60"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="rgb(255 255 255 / 0.1)"
                          strokeWidth="12"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="#e4e4e7"
                          strokeWidth="12"
                          strokeLinecap="round"
                          style={{
                            strokeDasharray: RING_CIRCUMFERENCE,
                            strokeDashoffset:
                              RING_CIRCUMFERENCE * (1 - ringPercent),
                            transition: "stroke-dashoffset 1400ms ease-out",
                          }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-semibold text-white">
                          {Math.round(ringPercent * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-xs text-brand-300">
                    {dashboard.charts.success.legend}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ChartCard({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-white">{title}</span>
        <span className="text-[11px] text-ink-400">{hint}</span>
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  );
}