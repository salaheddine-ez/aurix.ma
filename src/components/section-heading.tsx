import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <Container>
      <Reveal className="mx-auto max-w-2xl text-center">
        <p
          className={`text-sm font-semibold uppercase tracking-widest ${
            dark ? "text-brand-300" : "text-brand-600"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
            dark ? "text-white" : "text-ink-950"
          }`}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            className={`mt-4 text-lg leading-relaxed text-pretty ${
              dark ? "text-ink-300" : "text-ink-500"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </Reveal>
    </Container>
  );
}
