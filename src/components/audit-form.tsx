"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { buildWhatsAppLink } from "@/lib/site";
import {
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  LockIcon,
  WhatsAppIcon,
} from "@/components/icons";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function AuditForm({ dict }: { dict: Dictionary }) {
  const { audit } = dict;
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: HTMLFormElement) => {
    const next: Record<string, string> = {};
    const value = (name: string) =>
      (new FormData(form).get(name) as string | null)?.trim() ?? "";

    if (!value("name")) next.name = audit.form.required;
    if (!value("phone")) next.phone = audit.form.required;
    const email = value("email");
    if (!email) next.email = audit.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = audit.form.emailError;

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-ink-200 bg-ink-50 p-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-white">
          <CheckCircleIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-ink-950">
          {audit.success}
        </h3>
        <p className="mt-2 text-ink-500">{audit.successNote}</p>
      </div>
    );
  }

  return (
    <div
      id="audit"
      className="scroll-mt-24 rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="audit-name" label={audit.form.name} required error={errors.name}>
            <input
              id="audit-name"
              name="name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              className={inputClass(Boolean(errors.name))}
            />
          </Field>

          <Field id="audit-company" label={audit.form.company}>
            <input
              id="audit-company"
              name="company"
              type="text"
              autoComplete="organization"
              className={inputClass()}
            />
          </Field>

          <Field id="audit-phone" label={audit.form.phone} required error={errors.phone}>
            <input
              id="audit-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              aria-invalid={Boolean(errors.phone)}
              className={inputClass(Boolean(errors.phone))}
            />
          </Field>

          <Field id="audit-email" label={audit.form.email} required error={errors.email}>
            <input
              id="audit-email"
              name="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              aria-invalid={Boolean(errors.email)}
              className={inputClass(Boolean(errors.email))}
            />
          </Field>

          <Field id="audit-computers" label={audit.form.computers}>
            <SelectField
              id="audit-computers"
              name="computers"
              options={audit.form.computersOptions}
            />
          </Field>

          <Field id="audit-data" label={audit.form.data}>
            <SelectField
              id="audit-data"
              name="data"
              options={audit.form.dataOptions}
            />
          </Field>

          <Field id="audit-method" label={audit.form.method}>
            <SelectField
              id="audit-method"
              name="method"
              options={audit.form.methodOptions}
            />
          </Field>

          <Field id="audit-message" label={audit.form.message} className="sm:col-span-2">
            <textarea
              id="audit-message"
              name="message"
              rows={3}
              className={`${inputClass()} resize-none`}
            />
          </Field>

          {/* Honeypot field — hidden from real users, trawled by bots */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="audit-website">Website</label>
            <input
              id="audit-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
        </div>

        <div aria-live="polite">
          {status === "error" ? (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-ink-950/20 bg-ink-100 px-4 py-3 text-sm font-medium text-ink-900"
            >
              {audit.error}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-950 text-base font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <CheckIcon className="h-4 w-4" />
          {status === "submitting" ? "…" : audit.form.submit}
        </button>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-400">
          <LockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {audit.privacy}
        </p>
      </form>
    </div>
  );
}

function inputClass(hasError = false) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:ring-2 ${
    hasError
      ? "border-ink-950 focus:border-ink-950 focus:ring-ink-950/20"
      : "border-ink-200 focus:border-ink-950 focus:ring-ink-950/20"
  }`;
}

function Field({
  id,
  label,
  required,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
        {required ? <span className="text-brand-600"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-ink-900" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SelectField({
  id,
  name,
  options,
}: {
  id: string;
  name: string;
  options: string[];
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        defaultValue=""
        className={`${inputClass()} appearance-none pe-10`}
      >
        <option value="" disabled hidden />
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
    </div>
  );
}

export function AuditAbout({ dict }: { dict: Dictionary }) {
  const { audit, cta } = dict;
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
        {audit.eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl">
        {audit.title}
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-pretty text-ink-500">
        {audit.subtitle}
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-ink-950" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink-950" />
          </span>
          <p className="text-sm leading-relaxed text-ink-600">{audit.privacy}</p>
        </div>
        <a
          href={buildWhatsAppLink(cta.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink-200 bg-white px-6 text-sm font-semibold text-ink-700 transition-colors hover:border-ink-950 hover:text-ink-950 active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {cta.ctaSecondary}
        </a>
      </div>
    </div>
  );
}