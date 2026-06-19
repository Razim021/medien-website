import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  insertRow,
  sendNotificationEmail,
} from "@/lib/submissionServices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+994\s?(10|50|51|55|60|70|77|99)\s?\d{7}$/;
const maxJsonBytes = 20 * 1024;
const rateLimitWindowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || 60 * 1000);
const rateLimitMax = Number(process.env.CONTACT_RATE_LIMIT_MAX || 5);
const allowedServices = new Set([
  "Social Media Management",
  "Photography",
  "Video Production",
  "Advertising Services",
  "Creative Content",
  "Brand Identity",
  "Sosial Media İdarəsi",
  "Fotoqrafiya",
  "Video İstehsalı",
  "Reklam Xidmətləri",
  "Kreativ Kontent",
  "Brend Kimliyi",
]);

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  return origin === new URL(request.url).origin;
}

function isWithinLength(value: string, maxLength: number) {
  return value.length > 0 && value.length <= maxLength;
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > maxJsonBytes) {
      return Response.json({ error: "Message is too large." }, { status: 413 });
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit({
      key: `contact:${clientIp}`,
      limit: rateLimitMax,
      windowMs: rateLimitWindowMs,
    });

    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Too many messages. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } }
      );
    }

    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || "").trim();
    const message = String(body.message || "").trim();

    if (
      !isWithinLength(name, 120) ||
      !isWithinLength(email, 254) ||
      !emailPattern.test(email) ||
      !isWithinLength(phone, 32) ||
      !phonePattern.test(phone) ||
      !allowedServices.has(service) ||
      message.length < 10 ||
      message.length > 3000
    ) {
      return Response.json({ error: "Please check the form fields." }, { status: 400 });
    }

    const submission = await insertRow("contact_submissions", {
      name,
      email,
      phone,
      service,
      message,
      status: "new",
    });

    try {
      await sendNotificationEmail({
        subject: `New contact request: ${name}`,
        html: `
          <h2>New contact request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Service:</strong> ${escapeHtml(service)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        `,
      });
    } catch (emailError) {
      console.error("Contact notification email failed:", emailError);
    }

    return Response.json({ submission });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Message could not be sent right now." },
      { status: 500 }
    );
  }
}
