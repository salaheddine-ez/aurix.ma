"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  CheckIcon,
  CheckCircleIcon,
  CloudIcon,
  FolderIcon,
  LockIcon,
  PlayIcon,
  RefreshIcon,
  ShieldCheckIcon,
} from "@/components/icons";

type DemoState = "idle" | "running" | "done";

const STEP_MS = 1150;
const STAGE_ICONS = [FolderIcon, LockIcon, CloudIcon, ShieldCheckIcon];

export function BackupDemo({ dict }: { dict: Dictionary }) {
  const { backupDemo } = dict;
  const [state, setState] = useState<DemoState>("idle");
  const [step, setStep] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const run = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setState("running");
    setStep(0);

    const total = backupDemo.statuses.length;
    for (let i = 1; i <= total; i++) {
      timersRef.current.push(
        window.setTimeout(() => {
          if (i >= total) {
            setState("done");
          } else {
            setStep(i);
          }
        }, i * STEP_MS)
      );
    }
  };

  const total = backupDemo.statuses.length;
  const progress =
    state === "done" ? 100 : state === "running" ? Math.round(((step + 1) / total) * 100) : 0;
  const stageDone = (index: number) =>
    state === "done" || (state === "running" && step > index);
  const stageCurrent = (index: number) =>
    state === "running" && step === index;

  return (
    <section className="bg-white py-20 sm:py-28">
      <SectionHeading
        eyebrow={backupDemo.eyebrow}
        title={backupDemo.title}
        subtitle={backupDemo.subtitle}
      />

      <Container className="mt-14">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-ink-200/70 bg-ink-950 shadow-2xl shadow-ink-950/20">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/10 to-transparent"
              aria-hidden="true"
            />

            <div className="relative p-5 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
                {backupDemo.stages.map((label, index) => {
                  const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
                  const complete = stageDone(index);
                  const current = stageCurrent(index);
                  return (
                    <Fragment key={label}>
                      {index > 0 ? (
                        <div
                          className="hidden h-0.5 w-8 shrink-0 overflow-hidden rounded-full bg-white/15 sm:block lg:w-12"
                          aria-hidden="true"
                        >
                          <div
                            className={`h-full bg-white transition-all duration-700 ${
                              stageDone(index - 1) ? "w-full" : "w-0"
                            }`}
                          />
                        </div>
                      ) : null}
                      <div
                        aria-current={current ? "step" : undefined}
                        className={`flex flex-1 items-center gap-3 rounded-2xl border p-3.5 transition-all duration-500 sm:flex-col sm:justify-center sm:p-5 sm:gap-3 sm:text-center ${
                          complete
                            ? "border-white/60 bg-white/10"
                            : current
                              ? "border-white/25 bg-white/[0.06]"
                              : "border-white/10 bg-white/[0.02]"
                        }`}
                      >
                        <span
                          className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                            complete
                              ? "border-white bg-white text-ink-950"
                              : current
                                ? "border-white bg-white/10 text-white"
                                : "border-white/20 bg-white/[0.03] text-brand-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {current ? (
                            <span
                              className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"
                              aria-hidden="true"
                            >
                              <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                            </span>
                          ) : null}
                        </span>
                        <span
                          className={`text-sm font-medium transition-colors duration-500 ${
                            complete ? "text-white" : current ? "text-white" : "text-brand-300"
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                    </Fragment>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <ol className="space-y-2.5">
                  {backupDemo.statuses.map((status, index) => {
                    const done = stageDone(index);
                    const current = stageCurrent(index);
                    return (
                      <li
                        key={status}
                        className={`flex items-center gap-3 text-sm transition-all duration-500 ${
                          state === "idle"
                            ? "text-brand-400"
                            : done || current
                              ? "text-white"
                              : "text-brand-400"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                            done
                              ? "border-white bg-white text-ink-950"
                              : current
                                ? "border-white/40 text-white"
                                : "border-white/20 text-brand-500"
                          }`}
                        >
                          {done ? (
                            <CheckIcon className="h-3 w-3" />
                          ) : current ? (
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                              <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-white" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                            </span>
                          ) : null}
                        </span>
                        {status}
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-4 flex items-center gap-3">
                  <div
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-300 transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-xs font-semibold tabular-nums text-white">
                    {progress}%
                  </span>
                </div>

                {state === "done" ? (
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium text-white">
                    <CheckCircleIcon className="h-4 w-4 text-brand-300" />
                    {backupDemo.complete}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={run}
                  disabled={state === "running"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink-950 shadow-lg shadow-black/30 transition-all hover:bg-brand-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state === "running" ? (
                    <>
                      <RefreshIcon className="h-4 w-4 animate-spin" />
                      {backupDemo.runningButton}
                    </>
                  ) : (
                    <>
                      <PlayIcon className="h-4 w-4" />
                      {state === "done"
                        ? backupDemo.rerunButton
                        : backupDemo.runButton}
                    </>
                  )}
                </button>
                <p className="text-xs text-ink-400">{backupDemo.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}