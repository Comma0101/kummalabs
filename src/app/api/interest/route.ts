import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml } from "@/lib/brief";
import { getEntry } from "@/lib/catalogue";
import { interestSubject, validateInterest } from "@/lib/interest";

// Receives "tell me when it's ready" and KOTA setup requests and emails them to the studio inbox.
// Same delivery rules as /api/brief: success only when the provider accepted the email.
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const result = validateInterest(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.form ?? "Check the highlighted fields.", fields: result.errors }, { status: 400 });
  }
  if (result.spam) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BRIEF_NOTIFICATION_EMAIL || process.env.NOTIFICATION_EMAIL;
  if (!apiKey || !to) {
    console.error("interest: email delivery is not configured (RESEND_API_KEY / BRIEF_NOTIFICATION_EMAIL)");
    return NextResponse.json({ error: "delivery_unavailable" }, { status: 503 });
  }

  const { interest } = result;
  const entry = getEntry(interest.work);
  const plan = interest.plan ? entry.plans?.find((p) => p.id === interest.plan) : undefined;
  const subject = interestSubject(interest);
  const row = (label: string, value: string) =>
    value ? `<p><strong>${label}</strong><br><span style="white-space:pre-wrap">${escapeHtml(value)}</span></p>` : "";
  const planLine = plan ? `${plan.name} (${plan.from ? "from " : ""}$${plan.amount}/month)` : "";
  const sourceLine = Object.entries(interest.source).map(([k, v]) => `${k}: ${v}`).join("\n");
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.BRIEF_FROM_EMAIL || "KummaLabs site <onboarding@resend.dev>",
      to,
      replyTo: interest.email,
      subject,
      html: [
        `<div style="font-family:Arial,sans-serif;max-width:640px">`,
        `<h2>${escapeHtml(subject)}</h2>`,
        row("Reply to", interest.email),
        row("Work", entry.name),
        row("Plan", planLine),
        row("Business", interest.business),
        row("Note", interest.note),
        row("Source", sourceLine),
        `</div>`,
      ].join(""),
    });
    if (error) {
      console.error("interest: provider rejected the email:", error.name);
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("interest: send failed:", err instanceof Error ? err.name : "unknown");
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
