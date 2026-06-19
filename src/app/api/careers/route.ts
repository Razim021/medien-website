import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  insertRow,
  sendNotificationEmail,
  uploadCv,
} from "@/lib/submissionServices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const acceptedCvTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const maxCvSize = 5 * 1024 * 1024;
const maxMultipartBytes = 6 * 1024 * 1024;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedPhonePrefixes = new Set(["10", "50", "51", "55", "60", "70", "77", "99"]);
const rateLimitWindowMs = Number(process.env.CAREERS_RATE_LIMIT_WINDOW_MS || 5 * 60 * 1000);
const rateLimitMax = Number(process.env.CAREERS_RATE_LIMIT_MAX || 3);
const allowedRoles = new Set([
  "Photographer",
  "Videographer",
  "SMM Specialist",
  "Content Creator",
  "Graphic Designer",
  "Video Editor",
  "Other",
  "Fotoqraf",
  "Videoqraf",
  "SMM Mütəxəssisi",
  "Kontent Yaradıcısı",
  "Qrafik Dizayner",
  "Video Montajçı",
  "Digər",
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

async function hasValidCvSignature(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const isPdf = bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  const isLegacyDoc = bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  const isZipBasedDocx = bytes[0] === 0x50 && bytes[1] === 0x4b;

  if (file.type === "application/pdf") {
    return isPdf;
  }

  if (file.type === "application/msword") {
    return isLegacyDoc;
  }

  return file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" && isZipBasedDocx;
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > maxMultipartBytes) {
      return Response.json({ error: "Application is too large." }, { status: 413 });
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit({
      key: `careers:${clientIp}`,
      limit: rateLimitMax,
      windowMs: rateLimitWindowMs,
    });

    if (!rateLimit.allowed) {
      return Response.json(
        { error: "Too many applications. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } }
      );
    }

    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const surname = String(formData.get("surname") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phonePrefix = String(formData.get("phonePrefix") || "").trim();
    const phoneNumber = String(formData.get("phoneNumber") || "").replace(/\D/g, "");
    const role = String(formData.get("role") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const cv = formData.get("cv");

    if (
      !isWithinLength(name, 120) ||
      !isWithinLength(surname, 120) ||
      !isWithinLength(email, 254) ||
      !emailPattern.test(email) ||
      !allowedPhonePrefixes.has(phonePrefix) ||
      phoneNumber.length !== 7 ||
      !allowedRoles.has(role) ||
      description.length < 20 ||
      description.length > 3000 ||
      !(cv instanceof File) ||
      !acceptedCvTypes.includes(cv.type) ||
      cv.size > maxCvSize ||
      !(await hasValidCvSignature(cv))
    ) {
      return Response.json({ error: "Please check the application fields." }, { status: 400 });
    }

    const cvPath = await uploadCv(cv, cv.name);
    const phone = `+994 ${phonePrefix} ${phoneNumber}`;

    const application = await insertRow("career_applications", {
      name,
      surname,
      email,
      phone,
      phone_prefix: phonePrefix,
      phone_number: phoneNumber,
      role,
      description,
      cv_name: cv.name,
      cv_type: cv.type,
      cv_size: cv.size,
      cv_path: cvPath,
      status: "new",
    });

    try {
      await sendNotificationEmail({
        subject: `New career application: ${name} ${surname}`,
        html: `
          <h2>New career application</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)} ${escapeHtml(surname)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Role:</strong> ${escapeHtml(role)}</p>
          <p><strong>CV:</strong> ${escapeHtml(cv.name)}</p>
          <p><strong>Description:</strong></p>
          <p>${escapeHtml(description).replace(/\n/g, "<br />")}</p>
        `,
      });
    } catch (emailError) {
      console.error("Career notification email failed:", emailError);
    }

    return Response.json({ application });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Application could not be submitted right now." },
      { status: 500 }
    );
  }
}
