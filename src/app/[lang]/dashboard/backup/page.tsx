import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { AuthGuard } from "@/components/dashboard/auth-guard";
import {
  ArrowRightIcon,
  CheckIcon,
  CloudIcon,
  RefreshIcon,
  ServerIcon,
} from "@/components/icons";
import type { BackupPlanId } from "@/dictionaries/types";

type BackupPageProps = {
  params: Promise<{ lang: string }>;
};

const PLAN_ICONS: Record<BackupPlanId, typeof ServerIcon> = {
  private: ServerIcon,
  cloud: CloudIcon,
  hybrid: RefreshIcon,
};

export async function generateMetadata({
  params,
}: BackupPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.nav.backup} | ${SITE.name}`,
    description: dict.portal.subtitle,
    alternates: { canonical: `/${lang}/dashboard/backup` },
    robots: { index: false, follow: false },
  };
}

export default async function BackupPage({ params }: BackupPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { overview, plans, setup } = dict.portal;

  return (
    <AuthGuard lang={lang}>
      <DashboardHeading
        dict={dict}
        lang={lang}
        title={overview.plansTitle}
        subtitle={overview.plansIntro}
      />

      <div className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan, index) => {
              const Icon = PLAN_ICONS[plan.id];
              return (
                <Reveal
                  key={plan.id}
                  delay={index * 90}
                  className="h-full"
                >
                  <div
                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                      plan.id === "cloud"
                        ? "border-ink-950 shadow-lg shadow-ink-950/10"
                        : "border-ink-200 hover:border-ink-950"
                    }`}
                  >
                    <span
                      className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 ${
                        plan.id === "cloud"
                          ? "bg-gradient-to-r from-ink-950 via-ink-600 to-ink-300"
                          : "bg-gradient-to-r from-ink-200 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    />
                    {plan.id === "cloud" ? (
                      <span className="absolute end-5 top-5 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white shadow-lg shadow-ink-950/25">
                        {overview.recommended}
                      </span>
                    ) : null}
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-950 text-white transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-ink-100 bg-ink-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ink-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="mt-5 pe-20 text-xl font-semibold tracking-tight text-ink-950">
                      {plan.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-ink-400">
                      {plan.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">
                      {plan.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-ink-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink-200 bg-ink-50 text-ink-950 transition-colors duration-300 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-1 items-end">
                      <Link
                        href={`/${lang}/dashboard/backup/setup?plan=${plan.id}`}
                        className="group/link inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800"
                      >
                        {overview.configure} {setup.switchTitle}
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </div>
    </AuthGuard>
  );
}