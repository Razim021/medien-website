import { createHmac, randomBytes, timingSafeEqual } from "crypto";

type JsonRecord = Record<string, unknown>;
type SubmissionTable = "contact_submissions" | "career_applications";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SUPABASE_CV_BUCKET = process.env.SUPABASE_CV_BUCKET || "career-cvs";
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "Medien <onboarding@resend.dev>";
const ADMIN_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL;
const ADMIN_SESSION_MAX_AGE_SECONDS = 30 * 60;

const allowedTables = new Set<SubmissionTable>([
  "contact_submissions",
  "career_applications",
]);

const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

export function assertSupabaseConfig() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase environment variables are not configured.");
  }
}

function supabaseHeaders(extraHeaders?: HeadersInit) {
  assertSupabaseConfig();

  return {
    apikey: SUPABASE_SERVICE_ROLE_KEY as string,
    Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
    ...extraHeaders,
  };
}

function assertAllowedTable(table: string): asserts table is SubmissionTable {
  if (!allowedTables.has(table as SubmissionTable)) {
    throw new Error("Unsupported submissions table.");
  }
}

function encodeStoragePath(path: string) {
  return path
    .split("/")
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("/");
}

export async function insertRow<T extends JsonRecord>(table: SubmissionTable, payload: T) {
  assertSupabaseConfig();
  assertAllowedTable(table);

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: supabaseHeaders({
      "Content-Type": "application/json",
      Prefer: "return=representation",
    }),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Could not save ${table}: ${errorText}`);
  }

  const rows = (await response.json()) as T[];
  return rows[0];
}

export async function listRows<T>(table: SubmissionTable) {
  assertSupabaseConfig();
  assertAllowedTable(table);

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.desc`,
    {
      headers: supabaseHeaders(),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Could not load ${table}: ${errorText}`);
  }

  return (await response.json()) as T[];
}

export async function uploadCv(file: File, fileName: string) {
  assertSupabaseConfig();

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const encodedBucket = encodeURIComponent(SUPABASE_CV_BUCKET);
  const encodedPath = encodeStoragePath(path);
  const response = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${encodedBucket}/${encodedPath}`,
    {
      method: "POST",
      headers: supabaseHeaders({
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "false",
      }),
      body: file,
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Could not upload CV: ${errorText}`);
  }

  return path;
}

export async function createSignedCvUrl(path: string) {
  assertSupabaseConfig();

  const encodedBucket = encodeURIComponent(SUPABASE_CV_BUCKET);
  const encodedPath = encodeStoragePath(path);
  const response = await fetch(
    `${SUPABASE_URL}/storage/v1/object/sign/${encodedBucket}/${encodedPath}`,
    {
      method: "POST",
      headers: supabaseHeaders({
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({ expiresIn: 60 * 60 }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { signedURL?: string };
  return data.signedURL ? `${SUPABASE_URL}/storage/v1${data.signedURL}` : null;
}

export async function sendNotificationEmail({
  subject,
  html,
}: {
  subject: string;
  html: string;
}) {
  if (!RESEND_API_KEY || !ADMIN_NOTIFICATION_EMAIL) {
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: RESEND_FROM_EMAIL,
      to: ADMIN_NOTIFICATION_EMAIL,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Could not send email: ${errorText}`);
  }
}

export function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

export function checkRateLimit({
  key,
  limit,
  windowMs,
}: {
  key: string;
  limit: number;
  windowMs: number;
}) {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  if (bucket.count >= limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function getAdminSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PORTAL_PASSWORD || "";
}

function signAdminSession(payload: string) {
  const secret = getAdminSessionSecret();
  if (!secret) {
    return "";
  }

  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createAdminSessionCookie() {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE_SECONDS;
  const payload = `${expiresAt}.${randomBytes(16).toString("base64url")}`;
  const signature = signAdminSession(payload);
  if (!signature) {
    throw new Error("Admin session secret is not configured.");
  }

  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  return `admin_session=${payload}.${signature}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${ADMIN_SESSION_MAX_AGE_SECONDS}${secure}`;
}

export function hasValidAdminSession(request: Request) {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("admin_session="));

  const token = cookie?.slice("admin_session=".length);
  if (!token) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 3) {
    return false;
  }

  const [expiresAtText, nonce, signature] = parts;
  const expiresAt = Number(expiresAtText);
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSignature = signAdminSession(`${expiresAtText}.${nonce}`);
  if (!expectedSignature) {
    return false;
  }

  const expected = Buffer.from(expectedSignature);
  const actual = Buffer.from(signature);

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function isValidAdminPassword(password: string | null) {
  const expectedPassword = process.env.ADMIN_PORTAL_PASSWORD;
  if (!expectedPassword || password === null) {
    return false;
  }

  const expected = createHmac("sha256", "admin-password-check")
    .update(expectedPassword)
    .digest();
  const actual = createHmac("sha256", "admin-password-check")
    .update(password)
    .digest();

  return timingSafeEqual(expected, actual);
}
