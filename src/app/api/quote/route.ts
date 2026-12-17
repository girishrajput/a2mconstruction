import { NextResponse } from "next/server";
import { positions } from "@/data/careers";
import { services } from "@/data/services";
import { isAllowedOption, normalizeForm, validateForm } from "@/lib/validate";

export const runtime = "nodejs";

const SERVICE_OPTIONS = [...services.map((s) => s.slug), "other"];
const POSITION_OPTIONS = [...positions.map((p) => p.slug), "general"];

/**
 * POST /api/quote — receives quote requests and careers applications.
 *
 * Set FORM_FORWARD_URL to deliver submissions to a form service or webhook
 * (Formspree, Zapier, your own API...). Without it the submission is accepted
 * and acknowledged, and a warning is logged so the site owner knows leads are
 * not yet being delivered anywhere.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { message: "Invalid request body." } }, { status: 400 });
  }

  const values = normalizeForm(body);
  if (!values) {
    return NextResponse.json({ ok: false, errors: { message: "Invalid request body." } }, { status: 400 });
  }

  // Honeypot filled in → treat as spam but respond as if it succeeded.
  if (values.website) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateForm(values);
  if (values.kind === "quote" && !isAllowedOption(values.service, SERVICE_OPTIONS)) errors.service = "Please choose a listed option.";
  if (values.kind === "careers" && !isAllowedOption(values.position, POSITION_OPTIONS)) errors.position = "Please choose a listed option.";
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const forwardUrl = process.env.FORM_FORWARD_URL;
  const reference = `A2M-${Date.now().toString(36).toUpperCase()}`;

  if (!forwardUrl) {
    console.warn(
      `[quote] ${reference} accepted a ${values.kind} submission but FORM_FORWARD_URL is not configured — nothing was delivered.`,
    );
    return NextResponse.json({ ok: true, reference });
  }

  try {
    const response = await fetch(forwardUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, ...values }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Forwarding failed with status ${response.status}`);
  } catch (error) {
    console.error(`[quote] ${reference} could not be forwarded:`, error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, errors: { message: "We could not send your message right now." } }, { status: 502 });
  }

  return NextResponse.json({ ok: true, reference });
}

export function GET() {
  return NextResponse.json({ ok: false, errors: { message: "Use POST." } }, { status: 405 });
}
