import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

type PrivacyPageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  const dict = getDictionary(lang);

  return {
    title: `${dict.privacy.title} | ${SITE.name}`,
    description: dict.meta.description,
    alternates: { canonical: `/${lang}/privacy` },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({
  params,
}: PrivacyPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div className="bg-white py-20 sm:py-28">
      <SectionHeading
        eyebrow={dict.nav.contact}
        title={dict.privacy.title}
      />
      <Container className="mt-8">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm text-ink-400">{dict.privacy.lastUpdated}</p>
          <div className="mt-8 space-y-8">
            {dict.privacy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-ink-950">
                  {section.heading}
                </h2>
                <p className="mt-2 leading-relaxed text-ink-500">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}