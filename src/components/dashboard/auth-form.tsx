"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Dictionary, Locale } from "@/dictionaries/types";
import {
  CheckCircleIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "@/components/icons";
import { signIn, signUp } from "@/lib/demo-auth";

type Errors = {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  general?: string;
};

export function AuthForm({
  dict,
  lang,
  mode,
}: {
  dict: Dictionary;
  lang: Locale;
  mode: "login" | "signup";
}) {
  const router = useRouter();
  const { portal } = dict;
  const auth = portal.auth;
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const isLogin = mode === "login";

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") as string | null)?.trim() ?? "";
    const email = (data.get("email") as string | null)?.trim() ?? "";
    const password = (data.get("password") as string | null) ?? "";
    const confirm = (data.get("confirm") as string | null) ?? "";

    const next: Errors = {};
    if (!email) next.email = auth.requiredError;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = auth.emailError;

    if (!isLogin) {
      if (!name) next.name = auth.nameError;
      if (!password) next.password = auth.requiredError;
      else if (password.length < 8) next.password = auth.passwordLengthError;
      if (!confirm) next.confirm = auth.requiredError;
      else if (confirm !== password) next.confirm = auth.matchError;
    } else {
      if (!password) next.password = auth.requiredError;
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    if (isLogin) {
      const ok = signIn(email, password);
      if (!ok) {
        setErrors({ general: auth.invalidCredentialsError });
        return;
      }
    } else {
      const ok = signUp(name, email, password);
      if (!ok) {
        setErrors({ general: auth.accountExistsError });
        return;
      }
    }

    setErrors({});
    setDone(true);
    window.setTimeout(() => router.push(`/${lang}/dashboard`), 700);
  };

  if (done) {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-ink-200 bg-ink-50 p-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-white">
          <CheckCircleIcon className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-ink-950">
          {isLogin ? auth.loginTitle : auth.welcome}
        </h2>
        <p className="mt-2 text-ink-500">{portal.subtitle}</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
        {auth.eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-950">
        {isLogin ? auth.loginTitle : auth.signupTitle}
      </h1>
      <p className="mt-2 text-ink-500">
        {isLogin ? auth.loginSubtitle : auth.signupSubtitle}
      </p>

      <form onSubmit={submit} noValidate className="mt-8">
        <div className="grid gap-4">
          {!isLogin ? (
            <Field label={auth.nameLabel} error={errors.name}>
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder={auth.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                className={inputClass(Boolean(errors.name))}
              />
            </Field>
          ) : null}

          <Field label={auth.emailLabel} error={errors.email}>
            <div className="relative">
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder={auth.emailPlaceholder}
                dir="ltr"
                aria-invalid={Boolean(errors.email)}
                className={`${inputClass(Boolean(errors.email))} ps-11`}
              />
              <MailIcon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            </div>
          </Field>

          <Field label={auth.passwordLabel} error={errors.password}>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder={auth.passwordPlaceholder}
                dir="ltr"
                aria-invalid={Boolean(errors.password)}
                className={`${inputClass(Boolean(errors.password))} ps-11 pe-14`}
              />
              <LockIcon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? auth.hidePassword : auth.showPassword}
                aria-pressed={showPassword}
                className="absolute end-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-950"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-4 w-4" />
                ) : (
                  <EyeIcon className="h-4 w-4" />
                )}
              </button>
            </div>
          </Field>

          {!isLogin ? (
            <Field label={auth.confirmLabel} error={errors.confirm}>
              <div className="relative">
                <input
                  name="confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={auth.confirmPlaceholder}
                  dir="ltr"
                  aria-invalid={Boolean(errors.confirm)}
                  className={`${inputClass(Boolean(errors.confirm))} pe-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((value) => !value)}
                  aria-label={showConfirm ? auth.hidePassword : auth.showPassword}
                  aria-pressed={showConfirm}
                  className="absolute end-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-950"
                >
                  {showConfirm ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Field>
          ) : null}

          <div aria-live="polite">
            {errors.general ? (
              <p
                role="alert"
                className="rounded-xl border border-ink-950/20 bg-ink-100 px-4 py-3 text-sm font-medium text-ink-900"
              >
                {errors.general}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-950 text-base font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98]"
          >
            {!isLogin ? (
              <UserIcon className="h-4 w-4" />
            ) : (
              <CheckIcon className="h-4 w-4" />
            )}
            {isLogin ? auth.signIn : auth.createAccount}
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        {isLogin ? auth.noAccount : auth.haveAccount}{" "}
        <Link
          href={`/${lang}/dashboard/${isLogin ? "signup" : "login"}`}
          className="font-semibold text-ink-950 underline-offset-4 hover:underline"
        >
          {isLogin ? auth.signUpLink : auth.signInLink}
        </Link>
      </p>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-400">
        <LockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {auth.demoNote}
      </p>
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
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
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