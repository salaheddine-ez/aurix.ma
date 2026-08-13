"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/dictionaries/types";
import { getSession } from "@/lib/demo-auth";

export function AuthGuard({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const [session] = useState<{ name: string; email: string } | null>(() =>
    typeof window === "undefined" ? null : getSession()
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!session) {
      router.replace(`/${lang}/dashboard/login`);
      return;
    }
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(id);
  }, [session, lang, router]);

  if (typeof window === "undefined" || !mounted) {
    return null;
  }

  return <>{children}</>;
}