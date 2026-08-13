import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { PlanConfig } from "@/components/dashboard/plan-config";
import { AuthGuard } from "@/components/dashboard/auth-guard";
import type { BackupPlanId } from "@/dictionaries/types";

type SetupPageProps = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PLAN_IDS: BackupPlanId[] = ["private", "cloud", "hybrid"];

export async function generateMetadata({
  params,
}: SetupPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.nav.setup} | ${SITE.name}`,
    description: dict.portal.subtitle,
    alternates: { canonical: `/${lang}/dashboard/backup/setup` },
    robots: { index: false, follow: false },
  };
}

export default async function SetupPage({
  params,
  searchParams,
}: SetupPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const query = await searchParams;
  const requested = Array.isArray(query.plan) ? query.plan[0] : query.plan;
  const initialPlan = PLAN_IDS.includes(requested as BackupPlanId)
    ? (requested as BackupPlanId)
    : "private";

  const dict = getDictionary(lang);
  const { setup } = dict.portal;

  return (
    <AuthGuard lang={lang}>
      <DashboardHeading
        dict={dict}
        lang={lang}
        title={setup.title}
        subtitle={setup.subtitle}
      />

      <div className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <PlanConfig dict={dict} lang={lang} initialPlan={initialPlan} />
          </Reveal>
        </Container>
      </div>
    </AuthGuard>
  );
}