"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type {
  BackupPlanId,
  ConfigField,
  Dictionary,
  Locale,
} from "@/dictionaries/types";
import {
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  CloudIcon,
  LockIcon,
  RefreshIcon,
  ServerIcon,
} from "@/components/icons";

const PLAN_ICONS: Record<BackupPlanId, typeof ServerIcon> = {
  private: ServerIcon,
  cloud: CloudIcon,
  hybrid: RefreshIcon,
};

export function PlanConfig({
  dict,
  lang,
  initialPlan,
}: {
  dict: Dictionary;
  lang: Locale;
  initialPlan: BackupPlanId;
}) {
  const { setup, plans } = dict.portal;
  const [plan, setPlan] = useState<BackupPlanId>(initialPlan);
  const [encrypted, setEncrypted] = useState(true);
  const [phase, setPhase] = useState<"idle" | "saving" | "saved">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const fieldSets: Record<BackupPlanId, ConfigField[]> = {
    private: setup.privateFields,
    cloud: setup.cloudFields,
    hybrid: setup.hybridFields,
  };
  const fields = fieldSets[plan];

  const selectPlan = (next: BackupPlanId) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPlan(next);
    setPhase("idle");
  };

  const save = () => {
    setPhase("saving");
    timerRef.current = window.setTimeout(() => setPhase("saved"), 900);
  };

  if (phase === "saved") {
    return (
      <div
        role="status"
        className="col-span-full rounded-3xl border border-ink-200 bg-ink-50 p-10 text-center sm:p-14"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-white">
          <CheckCircleIcon className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-ink-950">
          {setup.savedTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-ink-500">{setup.savedNote}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/${lang}/dashboard/backup/storage`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-ink-950 px-6 text-sm font-semibold text-white shadow-lg shadow-ink-950/25 transition-colors hover:bg-ink-800"
          >
            {setup.toStorage}
          </Link>
          <Link
            href={`/${lang}/dashboard/backup/recovery`}
            className="inline-flex h-11 items-center justify-center rounded-full border border-ink-200 bg-white px-6 text-sm font-semibold text-ink-700 transition-colors hover:border-ink-950 hover:text-ink-950"
          >
            {setup.toRecovery}
          </Link>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setPhase("idle")}
            className="text-sm font-medium text-ink-400 underline-offset-4 transition-colors hover:text-ink-950 hover:underline"
          >
            {setup.editAgain}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink-950">
          {setup.switchTitle}
        </h2>
        <div
              role="group"
              aria-label={setup.switchTitle}
              className="flex flex-col items-stretch gap-1 rounded-2xl border border-ink-200 bg-ink-50 p-1 sm:flex-row sm:items-center sm:rounded-full"
            >
              {plans.map((item) => {
                const active = item.id === plan;
                const TabIcon = PLAN_ICONS[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectPlan(item.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 lg:py-1.5 ${
                      active
                        ? "bg-ink-950 text-white shadow-lg shadow-ink-950/25"
                        : "text-ink-600 hover:text-ink-950"
                    }`}
                  >
                    <TabIcon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-white" : "text-ink-400"
                      }`}
                    />
                    {item.name}
                  </button>
                );
              })}
            </div>
      </div>

      <div className="mt-6 border-t border-ink-100 pt-6">
        <div className="flex items-start gap-3">
          {(() => {
            const Icon = PLAN_ICONS[plan];
            return (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-white">
                <Icon className="h-5 w-5" />
              </span>
            );
          })()}
          <div>
            <h3 className="text-base font-semibold text-ink-950">
              {setup.configTitle}
            </h3>
            <p className="mt-0.5 text-sm text-ink-500">
              {plans.find((item) => item.id === plan)?.tagline}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map((field, index) => (
            <Field
              key={`${plan}-${field.label}`}
              field={field}
              className={index === 0 ? "sm:col-span-1" : undefined}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-ink-50 px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-ink-950">
              {setup.encryptionLabel}
            </p>
            <p className="mt-0.5 text-xs text-ink-500">{setup.practiceNote}</p>
          </div>
          <div
            role="group"
            aria-label={setup.encryptionLabel}
            className="flex items-center gap-0.5 rounded-full border border-ink-200 bg-white p-0.5"
          >
            {[false, true].map((value) => {
              const active = encrypted === value;
              return (
                <button
                  key={String(value)}
                  type="button"
                  onClick={() => setEncrypted(value)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors lg:py-1.5 ${
                    active
                      ? "bg-ink-950 text-white"
                      : "text-ink-600 hover:text-ink-950"
                  }`}
                >
                  {active && value ? <LockIcon className="h-3.5 w-3.5" /> : null}
                  {value ? setup.encryptionOn : setup.encryptionOff}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={save}
          disabled={phase === "saving"}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-950 text-base font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {phase === "saving" ? (
            <>
              <RefreshIcon className="h-4 w-4 animate-spin" />
              {setup.saving}
            </>
          ) : (
            <>
              <CheckIcon className="h-4 w-4" />
              {setup.save}
            </>
          )}
        </button>
      </div>

      <p className="mt-6 text-center text-sm">
        <Link
          href={`/${lang}/dashboard/backup`}
          className="inline-block px-4 py-3 text-sm font-medium text-ink-400 transition-colors hover:text-ink-950 lg:py-2"
        >
          {setup.backToPlans}
        </Link>
      </p>
    </div>
  );
}

function Field({
  field,
  className,
}: {
  field: ConfigField;
  className?: string;
}) {
  const inputClass =
    "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:border-ink-950 focus:ring-2 focus:ring-ink-950/20";

  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-ink-700">
        {field.label}
      </label>
      {field.options ? (
        <div className="relative">
          <select
            defaultValue={field.options[0]}
            className={`${inputClass} appearance-none pe-10`}
          >
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        </div>
      ) : (
        <input
          type="text"
          dir="auto"
          placeholder={field.placeholder}
          className={inputClass}
        />
      )}
    </div>
  );
}