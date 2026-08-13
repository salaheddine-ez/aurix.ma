"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary, Locale } from "@/dictionaries/types";
import { LogoutIcon, UserIcon } from "@/components/icons";
import { getSession, signOut } from "@/lib/demo-auth";

export function AccountChip({
  dict,
  lang,
}: {
  dict: Dictionary;
  lang: Locale;
}) {
  const router = useRouter();
  const [session] = useState<{ name: string; email: string } | null>(() =>
    typeof window === "undefined" ? null : getSession()
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!mounted) {
    return null;
  }

  const logout = () => {
    signOut();
    router.push(`/${lang}/dashboard/login`);
  };

  return (
    <div className="flex items-center gap-3">
      {session ? (
        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <UserIcon className="h-3.5 w-3.5" />
          </span>
          <span className="hidden items-baseline gap-2 sm:flex">
            <span className="text-sm font-medium leading-none text-white">
              {session.name}
            </span>
            <span className="text-xs text-ink-400" dir="ltr">
              {dict.portal.auth.loggedInAs}: {session.email}
            </span>
          </span>
        </div>
      ) : null}
      <button
        type="button"
        onClick={logout}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
      >
        <LogoutIcon className="h-4 w-4" />
        {dict.portal.auth.logout}
      </button>
    </div>
  );
}