import { createFileRoute } from "@tanstack/react-router";
import { getCurrentDate } from "@/lib/date-system";
import { isCronAuthorized, cronUnauthorizedResponse } from "@/lib/cron-auth.server";

export const Route = createFileRoute("/api/cron/update-rates")({
  server: {
    handlers: {
      GET: async ({ request }) => handleCronRequest(request),
      POST: async ({ request }) => handleCronRequest(request),
    },
  },
});

async function handleCronRequest(request: Request) {
  if (!isCronAuthorized(request)) return cronUnauthorizedResponse();
  try {
    const { AutomationEngine } = await import("@/services/automation-engine.server");
    const engine = new AutomationEngine();
    const result = await engine.executeFullPipeline();
    const isSuccess = result.status === "PUBLISHED" || result.status === "PARTIAL";
    // Report the real result. Never invent counts, never call a failure success:
    // the GitHub workflow and Vercel rely on this status to alert.
    return new Response(
      JSON.stringify({
        success: isSuccess,
        date: getCurrentDate(),
        status: result.status,
        fetched: result.recordsProcessed,
        published: result.recordsPublished,
        failed: isSuccess ? 0 : 1,
        coveragePercent: result.coveragePercent,
        error: result.error || null,
        timestamp: new Date().toISOString(),
      }),
      {
        status: isSuccess ? 200 : 500,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      },
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        success: false,
        date: getCurrentDate(),
        status: "FAILED",
        error: error?.message || "Cron execution failed",
        timestamp: new Date().toISOString(),
      }),
      { status: 500, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } },
    );
  }
}
