import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { StoragePanel } from "@/components/dashboard/storage-panel";
import { AuthGuard } from "@/components/dashboard/auth-guard";

type StoragePageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: StoragePageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.nav.storage} | ${SITE.name}`,
    description: dict.portal.subtitle,
    alternates: { canonical: `/${lang}/dashboard/backup/storage` },
    robots: { index: false, follow: false },
  };
}

export default async function StoragePage({ params }: StoragePageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { storage } = dict.portal;

  const totalPercent = storage.destinations.reduce(
    (sum, destination) => sum + destination.percent,
    0
  );

  return (
    <AuthGuard lang={lang}>
      <DashboardHeading
        dict={dict}
        lang={lang}
        title={storage.title}
        subtitle={storage.subtitle}
      />

      <div className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-ink-200 bg-ink-50 p-6 sm:p-8">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-ink-950 via-ink-600 to-ink-300"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-ink-400">
                    {storage.totalCapacity}
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight text-ink-950">
                    {totalPercent}%
                  </p>
                </div>
                <p className="text-sm text-ink-500">
                  {storage.usedLabel} · {storage.freeLabel}
                </p>
              </div>
              <div
                className="mt-5 h-3 overflow-hidden rounded-full bg-ink-200"
                role="progressbar"
                aria-valuenow={totalPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-ink-950 to-ink-500 transition-all duration-700"
                  style={{ width: `${Math.min(100, totalPercent)}%` }}
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-6">
            <StoragePanel dict={dict} />
          </Reveal>
        </Container>
      </div>
    </AuthGuard>
  );
}