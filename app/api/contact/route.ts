import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { message: "Content-Type must be application/json" },
      { status: 400 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields; humans never see this one.
  const website = sanitize(body.website);
  if (website) {
    return NextResponse.json({ message: "OK" }, { status: 200 });
  }

  const fullName = sanitize(body.fullName, 100);
  const email = sanitize(body.email, 254);
  const company = sanitize(body.company, 200);
  const message = sanitize(body.message, 1000);

  const functions = Array.isArray(body.functions) ? body.functions : [];
  const validFunctions = [
    "Finance",
    "Marketing",
    "Data & AI",
    "Engineering",
    "Customer Support",
  ];
  const selectedFunctions = functions
    .map((f: unknown) => sanitize(f, 100))
    .filter((f: string) => f && validFunctions.includes(f));

  if (!fullName) {
    return NextResponse.json({ message: "Full name is required" }, { status: 400 });
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ message: "Valid work email is required" }, { status: 400 });
  }
  if (!company) {
    return NextResponse.json({ message: "Company is required" }, { status: 400 });
  }
  if (selectedFunctions.length === 0) {
    return NextResponse.json(
      { message: "Please select at least one function" },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    console.error("Missing RESEND_API_KEY or CONTACT_EMAIL environment variables");
    return NextResponse.json(
      { message: "Server configuration error. Please email us directly." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Talera Contact Form <onboarding@resend.dev>",
      to: contactEmail,
      replyTo: email,
      subject: `New Consultation Request — ${selectedFunctions.join(", ")} — ${company}`,
      text: [
        `New consultation request from the Talera website:`,
        ``,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Functions: ${selectedFunctions.join(", ")}`,
        `Message: ${message || "(none provided)"}`,
      ].join("\n"),
      html: `
        <h2>New Consultation Request</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px;font-weight:bold;color:#1E6AFF;">Name</td><td style="padding:8px;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;color:#1E6AFF;">Email</td><td style="padding:8px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:8px;font-weight:bold;color:#1E6AFF;">Company</td><td style="padding:8px;">${escapeHtml(company)}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;color:#1E6AFF;">Functions</td><td style="padding:8px;">${escapeHtml(selectedFunctions.join(", "))}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;color:#1E6AFF;vertical-align:top;">Message</td><td style="padding:8px;">${escapeHtml(message || "(none provided)")}</td></tr>
        </table>
      `,
    });

    return NextResponse.json({ message: "OK" }, { status: 200 });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { message: "Failed to send email. Please try again or email us directly." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}
