import { NextResponse } from "next/server";
import { DEVELOPER_PROFILE } from "@/lib/constants";

// In-memory rate limiting map (IP -> timestamps array)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = rateLimitMap.get(ip) || [];
  const activeTimestamps = timestamps.filter((t) => t > windowStart);

  if (activeTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, activeTimestamps);
    return true;
  }

  activeTimestamps.push(now);
  rateLimitMap.set(ip, activeTimestamps);

  if (rateLimitMap.size > 1000) {
    for (const [key, times] of rateLimitMap.entries()) {
      if (times.every((t) => t <= windowStart)) {
        rateLimitMap.delete(key);
      }
    }
  }

  return false;
}

function sanitizeText(str) {
  if (typeof str !== "string") return "";
  return str.replace(/[<>]/g, "").trim();
}

async function forwardViaResend({ name, email, subject, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { sent: false };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: [DEVELOPER_PROFILE.email],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend failed: ${res.status} ${errText}`);
  }

  return { sent: true, provider: "resend" };
}

async function forwardViaWeb3Forms({ name, email, subject, message }) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return { sent: false };

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: "MANEET Portfolio",
      replyto: email,
      name,
      email,
      subject: `[Portfolio] ${subject}`,
      message,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(`Web3Forms failed: ${res.status}`);
  }

  return { sent: true, provider: "web3forms" };
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      Allow: "POST, OPTIONS",
    },
  });
}

export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many messages sent. Wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const { name, email, subject, message, _gotcha } = body || {};

    if (_gotcha) {
      return NextResponse.json(
        { success: false, error: "Spam submission detected." },
        { status: 400 }
      );
    }

    const sanitizedName = sanitizeText(name);
    const sanitizedEmail = sanitizeText(email);
    const sanitizedSubject = sanitizeText(subject);
    const sanitizedMessage = sanitizeText(message);

    if (!sanitizedName || sanitizedName.length < 2 || sanitizedName.length > 80) {
      return NextResponse.json(
        { success: false, error: "Please enter your full name (2 to 80 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!sanitizedEmail || !emailRegex.test(sanitizedEmail) || sanitizedEmail.length > 120) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!sanitizedSubject || sanitizedSubject.length < 3 || sanitizedSubject.length > 120) {
      return NextResponse.json(
        { success: false, error: "Please specify a subject (3 to 120 characters)." },
        { status: 400 }
      );
    }

    if (!sanitizedMessage || sanitizedMessage.length < 10 || sanitizedMessage.length > 3000) {
      return NextResponse.json(
        { success: false, error: "Please enter a message (10 to 3000 characters)." },
        { status: 400 }
      );
    }

    const payload = {
      name: sanitizedName,
      email: sanitizedEmail,
      subject: sanitizedSubject,
      message: sanitizedMessage,
    };

    let delivery = { sent: false, provider: "server-log" };

    if (process.env.RESEND_API_KEY) {
      delivery = await forwardViaResend(payload);
    } else if (process.env.WEB3FORMS_ACCESS_KEY) {
      delivery = await forwardViaWeb3Forms(payload);
    }

    console.info("[Contact Submission]", {
      timestamp: new Date().toISOString(),
      provider: delivery.provider || "server-log",
      name: sanitizedName,
      email: sanitizedEmail,
      subject: sanitizedSubject,
      ip,
    });

    return NextResponse.json(
      {
        success: true,
        delivered: delivery.sent,
        provider: delivery.provider || "server-log",
        message: delivery.sent
          ? "Thank you. Your inquiry has been sent and will be reviewed shortly."
          : "Thank you. Your inquiry has been recorded; you may also dispatch it via your email client below.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Could not send right now. Use the direct email option instead.",
      },
      { status: 500 }
    );
  }
}
