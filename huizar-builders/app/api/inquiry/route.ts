import { NextResponse } from "next/server";
import { Resend } from "resend";

const FIELDS = [
  ["name", "Name"],
  ["company", "Company"],
  ["role", "Role"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["location", "Project location"],
  ["projectType", "Project type"],
  ["size", "Approximate size"],
  ["budget", "Construction budget"],
  ["timeline", "Target start"],
  ["message", "About the project"],
] as const;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden "nickname" field; pretend success and drop it.
  if (typeof body.nickname === "string" && body.nickname.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const data: Record<string, string> = {};
  for (const [key] of FIELDS) {
    const v = body[key];
    data[key] = typeof v === "string" ? v.trim().slice(0, 4000) : "";
  }

  if (!data.name || !data.company || !data.location || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL;
  if (!apiKey || !to) {
    console.error("Inquiry not sent: RESEND_API_KEY or LEAD_EMAIL is not set.");
    return NextResponse.json({ error: "Email is not configured" }, { status: 500 });
  }

  const rows = FIELDS.filter(([k]) => data[k])
    .map(
      ([k, label]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#8a8174;vertical-align:top">${label}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(data[k])}</td></tr>`
    )
    .join("");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "Huizar Builders <onboarding@resend.dev>",
      to,
      reply_to: data.email,
      subject: `New project inquiry: ${data.company} (${data.projectType || "project"}, ${data.location})`,
      html: `<h2 style="font-family:Georgia,serif;font-weight:400">New project inquiry</h2><table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
    });
    if (error) throw error;
  } catch (err) {
    console.error("Inquiry email failed", err);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
