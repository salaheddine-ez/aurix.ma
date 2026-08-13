import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { RecoveryPanel } from "@/components/dashboard/recovery-panel";
import { AuthGuard } from "@/components/dashboard/auth-guard";

type RecoveryPageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: RecoveryPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.nav.recovery} | ${SITE.name}`,
    description: dict.portal.subtitle,
    alternates: { canonical: `/${lang}/dashboard/backup/recovery` },
    robots: { index: false, follow: false },
  };
}

export default async function RecoveryPage({ params }: RecoveryPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { recovery } = dict.portal;

  return (
    <AuthGuard lang={lang}>
      <DashboardHeading
        dict={dict}
        lang={lang}
        title={recovery.title}
        subtitle={recovery.subtitle}
      />

      <div className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <RecoveryPanel dict={dict} />
          </Reveal>
        </Container>
      </div>
    </AuthGuard>
  );
}