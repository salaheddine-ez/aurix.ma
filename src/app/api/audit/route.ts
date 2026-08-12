import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AuditPayload = {
  name: string;
  company: string;
  phone: string;
  email: string;
  computers: string;
  data: string;
  method: string;
  message: string;
};

function clean(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim().slice(0, 4000) : "";
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const form = await request.formData();

    // Honeypot: legitimate users never fill this hidden field.
    if (clean(form.get("website")) !== "") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const payload: AuditPayload = {
      name: clean(form.get("name")),
      company: clean(form.get("company")),
      phone: clean(form.get("phone")),
      email: clean(form.get("email")).toLowerCase(),
      computers: clean(form.get("computers")),
      data: clean(form.get("data")),
      method: clean(form.get("method")),
      message: clean(form.get("message")),
    };

    if (!payload.name || !payload.phone || !payload.email) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(payload.email)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // ------------------------------------------------------------------
    // Integration point
    //
    // Forward the verified request to your email service or CRM here.
    // Example that sends an email through a transactional provider:
    //   await sendEmail({ to: env.CONTACT_EMAIL, subject: "New backup audit request", payload });
    //
    // A generic webhook is supported out of the box when AUDIT_WEBHOOK_URL
    // is set in the environment (set it in .env.local — never in a public file).
    // ------------------------------------------------------------------
    const webhookUrl = process.env.AUDIT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "backup-audit-request", ...payload }),
        signal: AbortSignal.timeout(8000),
      }).catch(() => {
        console.error("[audit] Failed to forward request to webhook");
      });
    }

    console.log("[audit] Backup audit request received", payload);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[audit] Error processing audit request", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}