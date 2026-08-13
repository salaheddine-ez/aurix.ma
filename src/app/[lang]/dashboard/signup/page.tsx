import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { AuthForm } from "@/components/dashboard/auth-form";
import { AuthBranding } from "@/components/dashboard/auth-shell";

type AuthPageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: AuthPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.portal.auth.createAccount} | ${SITE.name}`,
    robots: { index: false, follow: false },
  };
}

export default async function SignupPage({ params }: AuthPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto grid max-w-4xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden rounded-3xl border border-ink-200 bg-ink-950 p-8 text-white sm:p-10 lg:block">
            <AuthBranding dict={dict} lang={lang} />
          </div>
          <AuthForm dict={dict} lang={lang} mode="signup" />
        </div>
      </Container>
    </div>
  );
}