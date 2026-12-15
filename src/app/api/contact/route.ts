import { NextResponse } from "next/server";
import { validatePayload, type FormPayload } from "@/lib/validation";

export const runtime = "nodejs";

// Қарапайым жылдамдық шектеуі (бір IP-ден минутына 5 сұраныс)
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: FormPayload;
  try {
    body = (await request.json()) as FormPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  if (body.kind !== "contact" && body.kind !== "application") {
    return NextResponse.json({ ok: false, error: "invalid_kind" }, { status: 400 });
  }
  // Жасырын өріс толтырылса — бот. Сыртқа «сәтті» деп жауап береміз.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validatePayload(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const subject =
    body.kind === "application"
      ? `[SENEnergy] Болашақ командаға өтінім — ${body.role}`
      : `[SENEnergy] Байланыс формасы — ${body.topic ?? "general"}`;
  const lines = [
    `Түрі: ${body.kind}`,
    body.role ? `Мамандығы: ${body.role}` : null,
    body.topic ? `Тақырып: ${body.topic}` : null,
    `Аты-жөні: ${body.name.trim()}`,
    `Email: ${body.email.trim()}`,
    `Тіл: ${body.locale ?? "-"}`,
    "",
    body.message.trim(),
  ].filter((l) => l !== null) as string[];

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (apiKey && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "SENEnergy Website <onboarding@resend.dev>",
        to: [to],
        reply_to: body.email.trim(),
        subject,
        text: lines.join("\n"),
        html: `<pre style="font-family:inherit;white-space:pre-wrap">${escape(lines.join("\n"))}</pre>`,
      }),
    });
    if (!res.ok) {
      console.error("[contact] email send failed", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } else {
    // Пошта бапталмаған: өтінім сервер логына жазылады.
    console.info(`[contact] ${subject}\n${lines.join("\n")}`);
  }
  return NextResponse.json({ ok: true });
}
