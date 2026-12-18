import { createFileRoute } from "@tanstack/react-router";
import { NECCConnectorEngine } from "@/services/necc-connector.server";
import { isCronAuthorized, cronUnauthorizedResponse } from "@/lib/cron-auth.server";

export const Route = createFileRoute("/api/cron/update-necc-rates")({
  server: {
    handlers: {
      GET: async ({ request }) => handleNeccCron(request),
      POST: async ({ request }) => handleNeccCron(request),
    },
  },
});

async function handleNeccCron(request: Request) {
  if (!isCronAuthorized(request)) return cronUnauthorizedResponse();
  try {
    const engine = new NECCConnectorEngine();
    const result = await engine.fetchCurrentNECCRates();
    return new Response(
      JSON.stringify({
        success: result.success,
        status: result.success ? "PUBLISHED" : "FAILED",
        date: result.date,
        importedCount: result.importedCount,
        dbConfirmedCount: result.dbConfirmedCount,
        coveragePercent: result.coveragePercent,
        note: result.note,
      }),
      { status: result.success ? 200 : 500, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } },
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({ success: false, status: "ERROR", error: err?.message || "Failed to execute NECC rate cron" }),
      { status: 500, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } },
    );
  }
}
