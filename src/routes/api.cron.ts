import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/api/cron")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        return handleCron(request);
      },
      POST: async ({ request }) => {
        return handleCron(request);
      },
    },
  },
});

async function handleCron(request: Request) {
  const { isCronAuthorized, cronUnauthorizedResponse } = await import("@/lib/cron-auth.server");
  if (!isCronAuthorized(request)) return cronUnauthorizedResponse();

  try {
    const { AutomationEngine } = await import("@/services/automation-engine.server");
    const engine = new AutomationEngine();
    const pipelineResult = await engine.executeFullPipeline();

    const { data: sources } = await supabase
      .from("data_sources")
      .select("id, name")
      .eq("status", "active");

    const jobId = `cron-${Date.now()}`;

    await supabase.from("automation_audit_logs").insert({
      job_id: jobId,
      action: "cron_trigger",
      status: pipelineResult.status === "FAILED" ? "failed" : "success",
      details: {
        sourcesCount: sources?.length || 0,
        coveragePercent: pipelineResult.coveragePercent,
        status: pipelineResult.status,
        triggeredAt: new Date().toISOString(),
      },
    });

    const isSuccess = pipelineResult.status === "PUBLISHED" || pipelineResult.status === "PARTIAL";
    return new Response(
      JSON.stringify({
        success: isSuccess,
        status: pipelineResult.status,
        message: isSuccess ? "Cron job executed successfully & rates refreshed" : "Cron job failed to refresh rates",
        jobId,
        activeSources: sources?.length || 0,
        timestamp: new Date().toISOString(),
      }),
      {
        status: isSuccess ? 200 : 500,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || "Failed to run cron job",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
