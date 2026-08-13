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
  CloudIcon,
  DatabaseIcon,
  GaugeIcon,
  HardDriveIcon,
  RefreshIcon,
  ServerIcon,
  SettingsIcon,
} from "@/components/icons";
import type { IconProps } from "@/components/icons";

type DashboardPageProps = {
  params: Promise<{ lang: string }>;
};

const QUICK_ICONS = [SettingsIcon, HardDriveIcon, DatabaseIcon, ServerIcon];
const PLAN_ICONS = [ServerIcon, CloudIcon, RefreshIcon];

export async function generateMetadata({
  params,
}: DashboardPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.overview.title} | ${SITE.name}`,
    description: dict.portal.subtitle,
    alternates: { canonical: `/${lang}/dashboard` },
    robots: { index: false, follow: false },
  };
}

export default async function DashboardPage({
  params,
}: DashboardPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { overview } = dict.portal;

  return (
    <AuthGuard lang={lang}>
      <DashboardHeading
        dict={dict}
        lang={lang}
        title={overview.title}
        subtitle={overview.subtitle}
      />

      <div className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={GaugeIcon}
              label={overview.stats[0].label}
              value={overview.stats[0].value}
              hint={overview.stats[0].hint}
            />
            <StatCard
              icon={DatabaseIcon}
              label={overview.stats[1].label}
              value={overview.stats[1].value}
              hint={overview.stats[1].hint}
            />
            <StatCard
              icon={HardDriveIcon}
              label={overview.stats[2].label}
              value={overview.stats[2].value}
              hint={overview.stats[2].hint}
            />
            <StatCard
              icon={RefreshIcon}
              label={overview.stats[3].label}
              value={overview.stats[3].value}
              hint={overview.stats[3].hint}
            />
          </div>

          <Reveal className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950">
              {overview.quickTitle}
            </h2>
            <p className="mt-2 text-ink-500">{overview.quickIntro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {overview.quick.map((item, index) => {
                const Icon = QUICK_ICONS[index % QUICK_ICONS.length];
                return (
                  <Link
                    key={item.title}
                    href={`/${lang}${item.href}`}
                    className="group rounded-3xl border border-ink-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950 hover:shadow-xl"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950 text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 flex items-center justify-between gap-2 text-base font-semibold text-ink-950">
                      {item.title}
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:-translate-x-1 rtl:group-hover:translate-x-0 rtl:group-hover:-translate-x-1" />
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                      {item.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950">
              {overview.plansTitle}
            </h2>
            <p className="mt-2 text-ink-500">{overview.plansIntro}</p>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {dict.portal.plans.map((plan, index) => {
                const Icon = PLAN_ICONS[index % PLAN_ICONS.length];
                const recommended = plan.id === "cloud";
                return (
                  <div
                    key={plan.id}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                      recommended ? "border-ink-950 shadow-lg shadow-ink-950/10" : "border-ink-200 hover:border-ink-950"
                    }`}
                  >
                    <span
                      className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 ${
                        recommended
                          ? "bg-gradient-to-r from-ink-950 via-ink-600 to-ink-300"
                          : "bg-gradient-to-r from-ink-200 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    />
                    {recommended ? (
                      <span className="absolute end-4 top-4 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white shadow-lg shadow-ink-950/25">
                        {overview.recommended}
                      </span>
                    ) : null}
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-50 border border-ink-200 text-ink-950 transition-colors duration-300 group-hover:bg-ink-950 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 pe-24 text-lg font-semibold text-ink-950">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-400">
                      {plan.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">
                      {plan.description}
                    </p>
                    <div className="mt-5 flex flex-1 items-end">
                      <Link
                        href={`/${lang}/dashboard/backup/setup?plan=${plan.id}`}
                        className="group/link inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white transition-all hover:bg-ink-800"
                      >
                        {overview.configure}
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </div>
    </AuthGuard>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: (props: IconProps) => React.ReactElement;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <Reveal className="group rounded-3xl border border-ink-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950 hover:shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950 text-white transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-ink-100 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-500">
          {hint}
        </span>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">
        {value}
      </p>
      <p className="mt-1 text-sm text-ink-500">{label}</p>
    </Reveal>
  );
}