import {
  checkRateLimit,
  createAdminSessionCookie,
  createSignedCvUrl,
  getClientIp,
  hasValidAdminSession,
  isValidAdminPassword,
  listRows,
} from "@/lib/submissionServices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const adminRateLimitWindowMs = 5 * 60 * 1000;
const adminRateLimitMax = 10;

type CareerApplication = {
  id: string;
  cv_path?: string | null;
  [key: string]: unknown;
};

export async function GET(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit({
    key: `admin:${clientIp}`,
    limit: adminRateLimitMax,
    windowMs: adminRateLimitWindowMs,
  });

  if (!rateLimit.allowed) {
    return Response.json(
      { error: "Too many admin attempts. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfter),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const password = request.headers.get("x-admin-password");
  const passwordIsValid = isValidAdminPassword(password);

  if (!passwordIsValid && !hasValidAdminSession(request)) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const [contacts, applications] = await Promise.all([
      listRows("contact_submissions"),
      listRows<CareerApplication>("career_applications"),
    ]);

    const applicationsWithCv = await Promise.all(
      applications.map(async (application) => ({
        ...application,
        cv_download_url: application.cv_path
          ? await createSignedCvUrl(String(application.cv_path))
          : null,
      }))
    );

    return Response.json({
      contacts,
      applications: applicationsWithCv,
    }, {
      headers: {
        "Cache-Control": "no-store",
        ...(passwordIsValid ? { "Set-Cookie": createAdminSessionCookie() } : {}),
      },
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Submissions could not be loaded." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
