import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/site";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  organization: z.string().trim().max(120).optional(),
  inquiryType: z.enum([
    "SaaS / Product Build",
    "Agency / Contract Frontend",
    "Full-Time Frontend Role",
    "UI / Performance Audit",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least a brief overview (15+ characters).")
    .max(3000),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please check your form inputs.";
      return NextResponse.json(
        { ok: false, error: firstError },
        { status: 400 }
      );
    }

    const { name, email, organization, inquiryType, message, website } =
      parsed.data;

    // Honeypot check: silently succeed for bots
    if (website && website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: "filtered" });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [SITE_CONFIG.email],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${inquiryType} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Organization: ${organization || "Not specified"}`,
            `Inquiry Type: ${inquiryType}`,
            "",
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `Email delivery service returned status ${res.status}. Please email ${SITE_CONFIG.email} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: "email" });
    }

    return NextResponse.json({
      ok: true,
      delivered: "queued",
      note: `Inquiry validated. Configure RESEND_API_KEY in production to forward directly to ${SITE_CONFIG.email}.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
