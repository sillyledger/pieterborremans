import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PLANS = ["Not sure yet", "1-month sprint", "3-month sprint", "Something else"];

const APPLY_INBOX = "p@point7.be";
const FROM = "Pieter Borremans <coaching@pieterborremans.com>";

// Remove HTML tags and control characters. Used on every user value.
function clean(value: string): string {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

// Same as clean, and also removes line breaks (names and subjects).
function cleanLine(value: string): string {
  return clean(value).replace(/[\r\n\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim();
}

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot: humans never fill this. Pretend success and send nothing.
  if (str(body.website).trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const name = cleanLine(str(body.name));
  const email = str(body.email).trim();
  const building = clean(str(body.building));
  const hard = clean(str(body.hard));
  const plan = str(body.plan);

  if (name.length < 1 || name.length > 100) {
    return NextResponse.json({ error: "Name must be 1 to 100 characters" }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254 || /[\r\n]/.test(email)) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }
  if (building.length < 1 || building.length > 2000) {
    return NextResponse.json(
      { error: "Tell me what you are building (1 to 2000 characters)" },
      { status: 400 },
    );
  }
  if (hard.length < 1 || hard.length > 2000) {
    return NextResponse.json(
      { error: "Tell me what is hard right now (1 to 2000 characters)" },
      { status: 400 },
    );
  }
  if (!PLANS.includes(plan)) {
    return NextResponse.json({ error: "Choose one of the listed plans" }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Coaching apply: email service is not configured");
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }

  // Imported here so a missing key returns the 500 above instead of failing at module load.
  const { resend } = await import("@/lib/resend");

  const submittedAt = new Date().toISOString().replace("T", " ").replace(/\.\d+Z$/, " UTC");

  const notification = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Plan: ${plan}`,
    `Submitted: ${submittedAt}`,
    "",
    "What are you building?",
    building,
    "",
    "What is hard right now?",
    hard,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: APPLY_INBOX,
      replyTo: email,
      subject: `Coaching application: ${name}`,
      text: notification,
    });
    if (error) {
      console.error("Coaching apply: failed to send application email:", error);
      return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
  } catch (error) {
    console.error("Coaching apply: failed to send application email:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }

  const firstName = name.split(" ")[0];
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      replyTo: APPLY_INBOX,
      subject: "I got your application",
      text: `Thanks ${firstName}. I read every application myself and reply within two days. If it fits, we book a 15-minute call. You do not need to do anything until then.`,
    });
    if (error) {
      console.error("Coaching apply: failed to send confirmation email:", error);
    }
  } catch (error) {
    console.error("Coaching apply: failed to send confirmation email:", error);
  }

  return NextResponse.json({ success: true });
}
