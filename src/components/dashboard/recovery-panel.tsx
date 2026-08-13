"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries/types";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  ClockIcon,
  DatabaseIcon,
  RefreshIcon,
} from "@/components/icons";

type Phase = "idle" | "restoring" | "done";

export function RecoveryPanel({ dict }: { dict: Dictionary }) {
  const { recovery } = dict.portal;
  const [pointIndex, setPointIndex] = useState(0);
  const [typeIndex, setTypeIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const start = () => {
    setPhase("restoring");
    setProgress(0);
    const step = () =>
      setProgress((current) => {
        const next = current + 4;
        if (next >= 100) {
          setTimeout(() => setPhase("done"), 150);
          return 100;
        }
        return next;
      });
    step();
    timerRef.current = window.setInterval(step, 110);
  };

  const reset = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPhase("idle");
    setProgress(0);
  };

  const inputClass =
    "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:border-ink-950 focus:ring-2 focus:ring-ink-950/20";

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8 lg:col-span-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-white">
            <DatabaseIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-ink-950">
              {recovery.pointsTitle}
            </h2>
            <p className="mt-0.5 text-sm text-ink-500">{recovery.pointsIntro}</p>
          </div>
        </div>

        <div className="mt-6 relative">
          <span
            className="pointer-events-none absolute start-[22px] top-5 bottom-5 w-px bg-ink-100"
            aria-hidden="true"
          />
          <div className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100">
            {recovery.points.map((point, index) => {
              const active = pointIndex === index;
              const restored = phase === "done" && active;
              return (
                <button
                  key={`${point.time}-${point.size}`}
                  type="button"
                  onClick={() => {
                    if (phase !== "restoring") {
                      setPointIndex(index);
                      setProgress(0);
                    }
                  }}
                  aria-pressed={active}
                  className={`relative flex w-full items-center justify-between gap-3 px-4 py-4 text-start transition-colors ${
                    active ? "bg-ink-50" : "bg-white hover:bg-ink-50/60"
                  } ${phase === "restoring" ? "cursor-not-allowed" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-white transition-colors ${
                        restored
                          ? "border-ink-950 bg-ink-950 text-white"
                          : active
                            ? "border-ink-950 bg-white text-ink-950"
                            : "border-ink-200 bg-white text-ink-400"
                      }`}
                    >
                      {restored ? (
                        <CheckCircleIcon className="h-4 w-4" />
                      ) : (
                        <ClockIcon className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-950">
                        {point.label}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-500">{point.time}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-ink-400">
                    {point.size}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8">
          <h2 className="text-base font-semibold text-ink-950">
            {recovery.typeTitle}
          </h2>

          {phase === "done" ? (
            <div role="status" className="mt-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-white">
                <CheckCircleIcon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink-950">
                {recovery.restoredTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {recovery.restoredNote}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 h-11 rounded-full border border-ink-200 bg-white px-6 text-sm font-semibold text-ink-700 transition-colors hover:border-ink-950 hover:text-ink-950"
              >
                {recovery.restoreAgain}
              </button>
            </div>
          ) : (
            <>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium text-ink-700">
                  {recovery.typeLabel}
                </label>
                <div className="relative">
                  <select
                    value={recovery.typeOptions[typeIndex]}
                    onChange={(event) =>
                      setTypeIndex(
                        recovery.typeOptions.indexOf(event.target.value)
                      )
                    }
                    className={`${inputClass} appearance-none pe-10`}
                  >
                    {recovery.typeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium text-ink-700">
                  {recovery.points[pointIndex].size}
                </label>
                <p className="w-full rounded-xl border border-ink-100 bg-ink-50 px-4 py-3 text-sm text-ink-600">
                  {recovery.points[pointIndex].label} —{" "}
                  {recovery.points[pointIndex].time}
                </p>
              </div>

              {phase === "restoring" ? (
                <div className="mt-6">
                  <div
                    className="h-2 overflow-hidden rounded-full bg-ink-100"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-ink-950 transition-all duration-100 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink-600">
                    {recovery.restoring} {progress}%
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={start}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98]"
                >
                  <RefreshIcon className="h-4 w-4" />
                  {recovery.restoreButton}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}