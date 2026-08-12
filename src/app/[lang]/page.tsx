import type { Dictionary } from "@/dictionaries/types";
import { getDictionary } from "@/dictionaries";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Hero } from "@/components/hero";
import { ProblemSection } from "@/components/problem-section";
import { HowItWorks } from "@/components/how-it-works";
import { BackupDemo } from "@/components/backup-demo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Features } from "@/components/features";
import { Security } from "@/components/security";
import { Pricing } from "@/components/pricing";
import { AuditAbout, AuditForm } from "@/components/audit-form";
import { FAQ } from "@/components/faq";
import { CTA } from "@/components/cta";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <>
      <Hero dict={dict} lang={lang} />
      <ProblemSection dict={dict} />
      <HowItWorks dict={dict} />
      <BackupDemo dict={dict} />
      <DashboardPreview dict={dict} lang={lang} />
      <Features dict={dict} />
      <Security dict={dict} />
      <Pricing dict={dict} />
      <AuditSection dict={dict} />
      <FAQ dict={dict} />
      <CTA dict={dict} />
    </>
  );
}

function AuditSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="bg-ink-50/70 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <AuditAbout dict={dict} />
          <AuditForm dict={dict} />
        </div>
      </Container>
    </section>
  );
}