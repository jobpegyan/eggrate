/**
 * Shared auth for cron endpoints.
 * If CRON_SECRET (or AUTOMATION_API_KEY) is set, the caller must send it as
 * `Authorization: Bearer <secret>` (Vercel Cron and the GitHub workflow do)
 * or `?key=<secret>`. If no secret is configured the endpoint stays open so
 * existing triggers keep working — set CRON_SECRET in Vercel + GitHub to lock it.
 */
export function isCronAuthorized(request: Request): boolean {
  const expected = process.env["CRON_SECRET"] || process.env["AUTOMATION_API_KEY"];
  if (!expected) return true;
  const authHeader = request.headers.get("authorization");
  if (authHeader === `Bearer ${expected}`) return true;
  const keyParam = new URL(request.url).searchParams.get("key");
  return keyParam === expected;
}

export function cronUnauthorizedResponse(): Response {
  return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
    status: 401,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
