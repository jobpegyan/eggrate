import { supabaseAdmin as supabase } from "@/integrations/supabase/client.server";
import { 
  NormalizedRate, 
  AutomationSettings, 
  AnomalyRule,
  SyncSystemStatus
} from "@/lib/automation-schemas";
import { getCurrentDate, getYesterdayDate, getCurrentDateTime } from "@/lib/date-system";
import { fetchAllRows } from "@/lib/fetch-all-rows";

/**
 * Core Automation Engine logic (Phase 7 & Phase 8).
 * Server-only execution for data pipeline, source fetch, normalization, validation, and auto-publishing.
 */

export class AutomationEngine {
  private settings: AutomationSettings | null = null;
  private mappings: Record<string, string> = {};
  private rules: AnomalyRule[] = [];

  async init() {
    // 1. Load settings
    const { data: settingsData } = await supabase.from('automation_settings').select('*');
    const settingsObj: any = {};
    settingsData?.forEach(item => {
      settingsObj[item.key] = item.value;
    });
    this.settings = settingsObj as AutomationSettings;

    // 2. Load mappings
    const { data: mappingsData } = await supabase.from('normalization_mappings').select('*').eq('is_active', true);
    mappingsData?.forEach(m => {
      this.mappings[`${m.mapping_type}:${m.source_name.toLowerCase()}`] = m.target_name;
    });

    // 3. Load anomaly rules
    const { data: rulesData } = await supabase.from('anomaly_rules').select('*').eq('is_active', true);
    this.rules = (rulesData || []) as any[];
  }

  /**
   * Normalizes a location name (city/state)
   */
  normalizeLocation(name: string, type: 'city' | 'state'): string {
    const key = `${type}:${name.toLowerCase().trim()}`;
    return this.mappings[key] || name.trim();
  }

  /**
   * Look up city and state IDs by name
   */
  async lookupLocationIds(cityName: string, stateName: string): Promise<{ cityId: string; stateId: string } | null> {
    const { data: city } = await supabase
      .from('cities')
      .select('id, state_id')
      .ilike('name', cityName)
      .limit(1)
      .maybeSingle();

    if (city) {
      return { cityId: city.id, stateId: city.state_id };
    }

    // If city not found, try to find state at least
    const { data: state } = await supabase
      .from('states')
      .select('id')
      .ilike('name', stateName)
      .limit(1)
      .maybeSingle();
      
    if (state) {
      return { cityId: '', stateId: state.id };
    }

    return null;
  }

  /**
   * Calculates the price per egg based on market-specific peti size
   */
  async calculatePricePerEgg(inputPrice: number, unit: string, cityName: string, marketName?: string): Promise<number> {
    let petiSize = this.settings?.petiSizeDefault || 210;
    
    if (marketName) {
      const { data: market } = await supabase
        .from('markets')
        .select('peti_size')
        .ilike('name', marketName)
        .limit(1)
        .maybeSingle();
      if (market?.peti_size) petiSize = market.peti_size;
    }

    switch (unit.toLowerCase()) {
      case 'dozen': return inputPrice / 12;
      case 'tray': return inputPrice / 30;
      case '100': return inputPrice / 100;
      case 'peti': return inputPrice / petiSize;
      case 'piece':
      case 'egg':
      default: return inputPrice;
    }
  }

  /**
   * Validates and detects anomalies in a rate
   */
  async detectAnomalies(rate: NormalizedRate, cityId: string): Promise<{ isAnomaly: boolean; reason?: string }> {
    if (rate.eggRate <= 0 || rate.eggRate > 50) {
      return { isAnomaly: true, reason: "Impossible price value" };
    }

    if (!cityId) return { isAnomaly: false };

    const { data: history } = await supabase
      .from('egg_rates')
      .select('egg_rate')
      .eq('city_id', cityId)
      .lt('effective_date', rate.effectiveDate)
      .order('effective_date', { ascending: false })
      .limit(7);

    if (history && history.length > 0) {
      const avg = history.reduce((sum, h) => sum + (h.egg_rate as unknown as number), 0) / history.length;
      const percentChange = Math.abs((rate.eggRate - avg) / avg) * 100;
      
      const threshold = this.settings?.anomalyThresholdPercent || 15;
      if (percentChange > threshold) {
        return { 
          isAnomaly: true, 
          reason: `Price deviation of ${percentChange.toFixed(1)}% exceeds threshold of ${threshold}%` 
        };
      }
    }

    return { isAnomaly: false };
  }

  /**
   * Checks for conflicts between sources
   */
  async checkConflicts(rate: NormalizedRate, cityId: string): Promise<boolean> {
    if (!cityId) return false;

    const { data: existing } = await supabase
      .from('egg_rates')
      .select('id, egg_rate, source_id')
      .eq('city_id', cityId)
      .eq('effective_date', rate.effectiveDate)
      .neq('source_id', rate.sourceId)
      .limit(1)
      .maybeSingle();

    if (existing && Math.abs((existing.egg_rate as unknown as number) - rate.eggRate) > 0.01) {
      await supabase.from('data_conflicts').upsert({
        city_id: cityId,
        date: rate.effectiveDate,
        source_a: existing.source_id,
        rate_a: existing.egg_rate as unknown as number,
        source_b: rate.sourceId,
        rate_b: rate.eggRate,
        resolved: false
      }, { onConflict: 'city_id,date,source_a,source_b' } as any);
      
      return true;
    }

    return false;
  }

  /**
   * Processes a single rate through the normalization and validation pipeline
   */
  async processRate(item: any, sourceId: string, rawDataId: string): Promise<NormalizedRate | null> {
    try {
      const stateName = this.normalizeLocation(item.state || '', 'state');
      const cityName = this.normalizeLocation(item.city || item.location || '', 'city');
      
      const location = await this.lookupLocationIds(cityName, stateName);
      if (!location) {
        await supabase.from('automation_audit_logs').insert({
          action: 'rate_processing',
          status: 'failed',
          details: { raw_data_id: rawDataId, error: `Location not found: ${cityName}, ${stateName}` }
        });
        return null;
      }

      const eggRate = await this.calculatePricePerEgg(
        parseFloat(item.price || item.rate),
        item.unit || 'piece',
        cityName,
        item.market
      );

      const normalized: NormalizedRate = {
        stateName,
        cityName,
        marketName: item.market,
        eggRate,
        effectiveDate: item.date || getCurrentDate(),
        sourceId,
        unit: 'piece',
        currency: 'INR'
      };

      const { isAnomaly, reason } = await this.detectAnomalies(normalized, location.cityId);
      const hasConflict = await this.checkConflicts(normalized, location.cityId);

      await supabase.from('automation_audit_logs').insert({
        action: 'rate_processing',
        status: isAnomaly || hasConflict ? 'warning' : 'success',
        details: { 
          raw_data_id: rawDataId, 
          city: cityName, 
          city_id: location.cityId,
          anomaly: isAnomaly, 
          conflict: hasConflict,
          reason 
        }
      });

      if (isAnomaly || hasConflict) {
        if (!this.settings?.autoPublishBelowThreshold) return null;
      }

      return normalized;
    } catch (err) {
      console.error("Error processing rate:", err);
      return null;
    }
  }

  /**
   * Daily synchronization pipeline.
   * Order matters: fetch real NECC rates FIRST on every run, then fill any
   * remaining cities. The old version returned early at >=95% coverage and
   * copy-forwarded yesterday's rates as "verified today", so a run before
   * NECC published locked in stale rates for the whole day.
   */
  async executeFullPipeline(targetDateStr: string = getCurrentDate()): Promise<{
    status: SyncSystemStatus;
    recordsProcessed: number;
    recordsPublished: number;
    coveragePercent: number;
    error?: string;
  }> {
    const startTime = getCurrentDateTime();
    await this.init();

    try {
      const { count: totalActiveCities } = await supabase
        .from("cities")
        .select("id", { count: "exact", head: true })
        .eq("status", "active");
      const totalCities = totalActiveCities || 1;

      // Stage 1: Always try the live NECC fetch (it backfills the whole month).
      let neccNote = "";
      let neccTodayPublished = false;
      try {
        const { NECCConnectorEngine } = await import("./necc-connector.server");
        const neccEngine = new NECCConnectorEngine();
        const neccRes = await neccEngine.fetchCurrentNECCRates();
        neccNote = neccRes.note || "";
        neccTodayPublished = neccRes.dbConfirmedCount > 0;
        console.log("[Pipeline] Live NECC fetch result:", neccNote);
      } catch (neccErr: any) {
        neccNote = neccErr?.message || "NECC fetch failed";
        console.warn("[Pipeline] Live NECC fetch notice:", neccNote);
      }

      // Stage 2: Optional RPC auto-update, if present in the DB.
      try {
        const { error: rpcErr } = await supabase.rpc("auto_update_egg_rates");
        if (rpcErr) console.warn("auto_update_egg_rates RPC notice:", rpcErr.message);
      } catch {
        // Non-blocking RPC notice
      }

      // Stage 3: How many cities have a rate for the target date now?
      const loadTargetRates = async () =>
        fetchAllRows<any>((from, to) =>
          supabase
            .from("egg_rates")
            .select("city_id")
            .eq("effective_date", targetDateStr)
            .eq("is_published", true)
            .range(from, to),
        );
      let { data: targetRates } = await loadTargetRates();
      let coveredCityIds = new Set((targetRates || []).map((r) => r.city_id));

      // Stage 4: Fill ONLY the cities still missing, carrying their latest
      // known rate forward clearly marked unverified. Fresh NECC/sub-city
      // rows are never overwritten (ignoreDuplicates), and a later run the
      // same day replaces carried rows via the NECC/sub-city upserts.
      if (coveredCityIds.size < totalCities) {
        // Carry each missing city's OWN latest known rate (up to 60 days
        // back). The old version only copied from the single latest date,
        // so cities missing that day stayed missing every day after.
        const sinceDate = new Date(`${targetDateStr}T00:00:00Z`);
        sinceDate.setUTCDate(sinceDate.getUTCDate() - 60);
        const sinceStr = sinceDate.toISOString().slice(0, 10);
        const { data: recentRates } = await fetchAllRows<any>((from, to) =>
          supabase
            .from("egg_rates")
            .select("city_id, state_id, market_id, category_id, egg_rate, dozen_price, tray_price, hundred_price, peti_price, wholesale_price, retail_price, currency, source_id, effective_date")
            .lt("effective_date", targetDateStr)
            .gte("effective_date", sinceStr)
            .eq("is_published", true)
            .order("effective_date", { ascending: false })
            .range(from, to),
        );

        const { data: activeCities } = await fetchAllRows<any>((from, to) =>
          supabase.from("cities").select("id, state_id").eq("status", "active").range(from, to),
        );
        const { data: activeMarkets } = await fetchAllRows<any>((from, to) =>
          supabase.from("markets").select("id, city_id").eq("status", "active").range(from, to),
        );
        const marketByCityId = new Map<string, string>();
        for (const m of activeMarkets || []) {
          if (!marketByCityId.has(m.city_id)) marketByCityId.set(m.city_id, m.id);
        }

        const latestByCity = new Map<string, any>();
        for (const row of recentRates || []) {
          if (!latestByCity.has(row.city_id)) latestByCity.set(row.city_id, row);
        }

        // Cities with no rate in the last 60 days fall back to their
        // state's rate today, then the national average today, so every
        // active city shows a (clearly unverified) rate instead of a gap.
        const { data: todayRateRows } = await fetchAllRows<any>((from, to) =>
          supabase
            .from("egg_rates")
            .select("city_id, state_id, egg_rate")
            .eq("effective_date", targetDateStr)
            .eq("is_published", true)
            .range(from, to),
        );
        const stateRateToday = new Map<string, number>();
        let rateSum = 0;
        for (const r of todayRateRows || []) {
          const v = Number(r.egg_rate);
          if (!v) continue;
          rateSum += v;
          if (r.state_id && !stateRateToday.has(r.state_id)) stateRateToday.set(r.state_id, v);
        }
        const nationalAvg = todayRateRows?.length ? rateSum / todayRateRows.length : 0;

        const carryRows: any[] = [];
        for (const city of activeCities || []) {
          if (coveredCityIds.has(city.id)) continue;
          const marketId = marketByCityId.get(city.id);
          if (!marketId) continue;
          const own = latestByCity.get(city.id);
          const fallbackRate = stateRateToday.get(city.state_id) || nationalAvg;
          const base = own || (fallbackRate
            ? {
                city_id: city.id,
                state_id: city.state_id,
                market_id: marketId,
                category_id: null,
                egg_rate: Number(fallbackRate.toFixed(2)),
                dozen_price: Number((fallbackRate * 12).toFixed(2)),
                tray_price: Number((fallbackRate * 30).toFixed(2)),
                hundred_price: Number((fallbackRate * 100).toFixed(2)),
                peti_price: Number((fallbackRate * 210).toFixed(2)),
                wholesale_price: Number(fallbackRate.toFixed(2)),
                retail_price: Number((fallbackRate * 1.06).toFixed(2)),
                currency: "INR",
                source_id: null,
                effective_date: targetDateStr,
              }
            : null);
          if (!base) continue;
          const { effective_date: baseDate, ...rest } = base;
          carryRows.push({
            ...rest,
            state_id: base.state_id || city.state_id,
            market_id: base.market_id || marketId,
            effective_date: targetDateStr,
            is_verified: false,
            is_published: true,
            published_at: startTime,
            updated_at: startTime,
            notes: own ? `Carried forward from ${baseDate}; awaiting fresh NECC rate` : "Estimated from state/national rate today; awaiting fresh NECC rate",
          });
        }
        for (let i = 0; i < carryRows.length; i += 500) {
          const { error: carryErr } = await supabase.from("egg_rates").upsert(carryRows.slice(i, i + 500), {
            onConflict: "city_id,market_id,effective_date",
            ignoreDuplicates: true,
          } as any);
          if (carryErr) console.warn("[Pipeline] Carry-forward notice:", carryErr.message);
        }
        if (carryRows.length > 0) {
          ({ data: targetRates } = await loadTargetRates());
          coveredCityIds = new Set((targetRates || []).map((r) => r.city_id));
        }
      }

      const finalCityCount = coveredCityIds.size;
      const coveragePercent = Math.min(100, Math.round((finalCityCount / totalCities) * 100));
      const syncStatus: SyncSystemStatus =
        coveragePercent >= 80 ? "PUBLISHED" : coveragePercent > 0 ? "PARTIAL" : "WAITING_FOR_TODAY";

      await supabase.from("automation_audit_logs").insert({
        action: "pipeline_run",
        status: syncStatus === "PUBLISHED" ? "success" : "warning",
        details: {
          target_date: targetDateStr,
          coverage_percent: coveragePercent,
          status: syncStatus,
          necc_today_published: neccTodayPublished,
          necc_note: neccNote,
          timestamp: startTime,
        },
      });

      try {
        await supabase.from("system_logs").insert({
          level: syncStatus === "PUBLISHED" ? "info" : "warning",
          source: "automation-pipeline",
          message: `Pipeline run for ${targetDateStr}: ${syncStatus}, ${finalCityCount}/${totalCities} cities covered (${coveragePercent}%).`,
          context: {
            target_date: targetDateStr,
            status: syncStatus,
            coverage_percent: coveragePercent,
            cities_covered: finalCityCount,
            total_cities: totalCities,
            necc_today_published: neccTodayPublished,
            necc_note: neccNote,
          } as never,
        });
      } catch {
        // Logging must never break the pipeline.
      }

      try {
        await (supabase as any).from("egg_market_analysis").upsert({
          analysis_date: targetDateStr,
          market_trend: coveragePercent >= 80 ? "stable" : "neutral",
          summary: `Market rates synchronized for ${targetDateStr} with ${coveragePercent}% city coverage.`,
          key_factors: ["Centralized rate sync", "Daily national aggregation", "Verified source integrity"],
          created_at: startTime,
        }, { onConflict: "analysis_date" } as any);
      } catch (aiErr) {
        console.warn("Non-blocking AI analysis skipped:", aiErr);
      }

      return {
        status: syncStatus,
        recordsProcessed: finalCityCount,
        recordsPublished: finalCityCount,
        coveragePercent,
        error: neccTodayPublished ? undefined : neccNote || undefined,
      };
    } catch (err: any) {
      console.error("Full pipeline execution error:", err);
      return {
        status: "FAILED",
        recordsProcessed: 0,
        recordsPublished: 0,
        coveragePercent: 0,
        error: err.message || "Pipeline execution failed",
      };
    }
  }
}
