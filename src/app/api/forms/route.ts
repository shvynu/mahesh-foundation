import { NextResponse } from "next/server";

/**
 * Receives contact, volunteer and newsletter submissions.
 * Set FORMS_WEBHOOK_URL (Zapier, Make, Formspree, Google Apps Script, Slack, ...) to forward them.
 * Without it the route answers 501 so visitors are told the truth instead of being shown a fake success.
 */
export const runtime = "nodejs";

const required: Record<string, string[]> = {
  contact: ["name", "email", "message"],
  volunteer: ["name", "phone", "interest"],
  newsletter: ["email"],
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }

  const kind = String(body.kind ?? "");
  if (!(kind in required)) return NextResponse.json({ message: "Unknown form." }, { status: 400 });
  if (body.website) return NextResponse.json({ message: "Thank you!" }); // honeypot: silently drop bots

  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) if (typeof v === "string") clean[k] = v.trim().slice(0, 4000);
  for (const f of required[kind]) if (!clean[f]) return NextResponse.json({ message: `Please fill in: ${f}.` }, { status: 422 });
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) return NextResponse.json({ message: "Please enter a valid email address." }, { status: 422 });

  const hook = process.env.FORMS_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ message: "Online submissions are not enabled yet. Please reach us using the contact details on this page." }, { status: 501 });

  const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...clean, receivedAt: new Date().toISOString() }) }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ message: "We could not deliver your message. Please try again shortly." }, { status: 502 });

  const msg = kind === "newsletter" ? "Subscribed. Thank you!" : kind === "volunteer" ? "Thank you for volunteering - we'll be in touch soon." : "Thank you - your message has been sent.";
  return NextResponse.json({ message: msg });
}
