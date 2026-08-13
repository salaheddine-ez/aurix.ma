import Link from "next/link";
import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries/types";
import { Container } from "@/components/container";
import {
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { buildWhatsAppLink, SITE } from "@/lib/site";

export function Footer({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const { footer, nav } = dict;

  const links = [
    { label: nav.home, href: `/${lang}` },
    { label: nav.service, href: "#how-it-works" },
    { label: nav.security, href: "#security" },
    { label: nav.faq, href: "#faq" },
    { label: nav.contact, href: "#contact" },
    { label: footer.privacy, href: `/${lang}/privacy` },
  ];

  return (
    <footer className="border-t border-white/10 bg-ink-950 pb-8 pt-16 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_1fr]">
          <div>
            <Link
              href={`/${lang}`}
              className="flex items-center gap-2.5"
              aria-label={SITE.name}
            >
              <span className="logo-blob block h-10 w-10 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt={SITE.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 object-cover"
                />
              </span>
              <span className="text-lg font-semibold tracking-tight">AURIX</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              {footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-300 transition-colors hover:border-brand-400/40 hover:text-white lg:h-10 lg:w-10"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={buildWhatsAppLink("")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-300 transition-colors hover:border-brand-400/40 hover:text-white lg:h-10 lg:w-10"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-300 transition-colors hover:border-brand-400/40 hover:text-white lg:h-10 lg:w-10"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {footer.linksTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-200">
              <li>
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-brand-300" />
                  <span dir="ltr">{footer.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink("")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-brand-300" />
                  <span dir="ltr">{footer.contact.whatsapp}</span>
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2.5">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-brand-300" />
                  {footer.contact.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {footer.rights}
          </p>
          <p>{SITE.name}</p>
        </div>
      </Container>
    </footer>
  );
}