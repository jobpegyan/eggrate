import { getCurrentDate, getCurrentDateTime, getYesterdayDate } from "@/lib/date-system";
import { validatePublicUrl } from "@/lib/security.server";
import { fetchAllRows } from "@/lib/fetch-all-rows";

export interface NECCRecord {
  centre: string;
  mappedCity?: string;
  day: number;
  rate_date: string;
  raw_rate: number;
  egg_rate: number;
  tray_price: number;
  hundred_price: number;
  peti_price: number;
  unit: string;
  mapping_status: "MAPPED" | "UNMAPPED";
}

export interface NECCFetchResult {
  success: boolean;
  year: number;
  month: number;
  fetchedCount: number;
  validCount: number;
  unmappedCount: number;
  coveragePercent: number;
  parsedRecords: NECCRecord[];
  unmappedCentres: string[];
  validationErrors: string[];
  note?: string;
}

export const NECC_CENTRE_ALIASES: Record<string, string> = {
  "ahmedabad": "ahmedabad",
  "ajmer": "ajmer",
  "barwala": "barwala",
  "bengaluru (cc)": "bengaluru",
  "bangalore": "bengaluru",
  "brahmapur (od)": "berhampur",
  "berhampur": "berhampur",
  "chennai (cc)": "chennai",
  "chennai": "chennai",
  "chittoor": "chittoor",
  "delhi (cc)": "delhi",
  "delhi": "delhi",
  "new delhi": "delhi",
  "e.godavari": "east-godavari",
  "east godavari": "east-godavari",
  "hospet": "hospet",
  "hyderabad": "hyderabad",
  "jabalpur": "jabalpur",
  "kolkata (wb)": "kolkata",
  "kolkata": "kolkata",
  "ludhiana": "ludhiana",
  "mumbai (cc)": "mumbai",
  "mumbai": "mumbai",
  "mysuru": "mysuru",
  "mysore": "mysuru",
  "namakkal": "namakkal",
  "pune": "pune",
  "raipur": "raipur",
  "surat": "surat",
  "vijayawada": "vijayawada",
  "vizag": "visakhapatnam",
  "visakhapatnam": "visakhapatnam",
  "w.godavari": "west-godavari",
  "west godavari": "west-godavari",
  "warangal": "warangal",
  "allahabad (cc)": "prayagraj",
  "prayagraj": "prayagraj",
  "bhopal": "bhopal",
  "indore (cc)": "indore",
  "indore": "indore",
  "kanpur (cc)": "kanpur",
  "kanpur": "kanpur",
  "luknow (cc)": "lucknow",
  "lucknow": "lucknow",
  "muzaffurpur (cc)": "muzaffarpur",
  "muzaffarpur": "muzaffarpur",
  "nagpur": "nagpur",
  "patna": "patna",
  "ranchi  (cc)": "ranchi",
  "ranchi (cc)": "ranchi",
  "ranchi": "ranchi",
  "varanasi (cc)": "varanasi",
  "varanasi": "varanasi",
  // Additional NECC centres
  "jaipur": "jaipur",
  "jodhpur": "jodhpur",
  "kota": "kota",
  "coimbatore": "coimbatore",
  "madurai": "madurai",
  "salem": "salem",
  "erode": "erode",
  "guwahati": "guwahati",
  "siliguri": "siliguri",
  "durgapur": "durgapur",
  "bhubaneswar": "bhubaneswar",
  "cuttack": "cuttack",
  "dhanbad": "dhanbad",
  "jamshedpur": "jamshedpur",
  "bokaro": "bokaro",
  "gaya": "gaya",
  "bhagalpur": "bhagalpur",
  "gorakhpur": "gorakhpur",
  "agra": "agra",
  "meerut": "meerut",
  "vadodara": "vadodara",
  "rajkot": "rajkot",
  "nashik": "nashik",
  "aurangabad": "aurangabad",
  "solapur": "solapur",
  "thiruvananthapuram": "thiruvananthapuram",
  "kochi": "kochi",
  "kozhikode": "kozhikode",
  "gurugram": "gurugram",
  "faridabad": "faridabad",
  "panipat": "panipat",
  "ambala": "ambala",
  "dehradun": "dehradun",
  "haridwar": "haridwar",
};

export class NECCConnectorEngine {
  private readonly baseUrl = "https://www.e2necc.com/home/eggprice";

  /**
   * Fetches the official NECC monthly daily rate sheet for given year and month.
   */
  async fetchNECCMonth(year: number, month: number): Promise<NECCFetchResult> {
    const urlCheck = validatePublicUrl(this.baseUrl);
    if (!urlCheck.isValid) {
      return {
        success: false,
        year,
        month,
        fetchedCount: 0,
        validCount: 0,
        unmappedCount: 0,
        coveragePercent: 0,
        parsedRecords: [],
        unmappedCentres: [],
        validationErrors: [`SSRF Validation Failed: ${urlCheck.error}`],
      };
    }

    const monthStr = String(month).padStart(2, "0");
    const yearStr = String(year);

    const params = new URLSearchParams();
    params.append("ddlMonth", monthStr);
    params.append("ddlYear", yearStr);
    params.append("rblReportType", "DailyReport");
    params.append("btnReport", "Get Sheet");

    try {
      let res: Response | null = null;
      let lastFetchError: any = null;
      for (let attempt = 0; attempt < 2 && !res; attempt++) {
        try {
          res = await fetch(this.baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Origin": "https://www.e2necc.com",
          "Referer": "https://www.e2necc.com/home/eggprice",
        },
            body: params,
            signal: AbortSignal.timeout(30000),
          });
        } catch (fetchErr: any) {
          lastFetchError = fetchErr;
          res = null;
        }
      }
      if (!res) throw lastFetchError || new Error("NECC portal unreachable");

      if (!res.ok) {
        return {
          success: false,
          year,
          month,
          fetchedCount: 0,
          validCount: 0,
          unmappedCount: 0,
          coveragePercent: 0,
          parsedRecords: [],
          unmappedCentres: [],
          validationErrors: [`NECC Official Portal returned HTTP ${res.status}`],
        };
      }

      const html = await res.text();
      const tables = html.match(/<table[\s\S]*?<\/table>/gi) || [];
      const table2 =
        tables.find((t) => /Name Of Zone/i.test(t)) || tables[2];

      if (!table2) {
        return {
          success: false,
          year,
          month,
          fetchedCount: 0,
          validCount: 0,
          unmappedCount: 0,
          coveragePercent: 0,
          parsedRecords: [],
          unmappedCentres: [],
          validationErrors: ["NECC rate sheet table structure not found (PARSER_WARNING)"],
        };
      }

      const trs = table2.match(/<tr[\s\S]*?<\/tr>/gi) || [];
      const parsedRecords: NECCRecord[] = [];
      const unmappedCentresSet = new Set<string>();

      const daysInMonth = new Date(year, month, 0).getDate();

      for (let i = 0; i < trs.length; i++) {
        const tr = trs[i];
        const tds = tr.match(/<td[^>]*>(.*?)<\/td>/gi) || [];

        if (tds.length >= 28) {
          const rawCentre = tds[0].replace(/<[^>]+>/g, "").trim();
          if (!rawCentre || rawCentre.includes("NECC SUGGESTED") || rawCentre.includes("PREVAILING")) continue;

          const cleanLower = rawCentre.toLowerCase().replace(/\s+/g, " ");
          const mappedCity = NECC_CENTRE_ALIASES[cleanLower];

          if (!mappedCity) {
            unmappedCentresSet.add(rawCentre);
          }

          for (let day = 1; day <= daysInMonth; day++) {
            if (tds[day]) {
              const valStr = tds[day].replace(/<[^>]+>/g, "").trim();
              if (valStr && valStr !== "-" && valStr !== "0" && valStr !== "") {
                const rawVal = parseFloat(valStr);
                if (!isNaN(rawVal) && rawVal > 0) {
                  const dayStr = String(day).padStart(2, "0");
                  const rateDate = `${yearStr}-${monthStr}-${dayStr}`;
                  const normalizedRate = Number((rawVal / 100).toFixed(2));

                  parsedRecords.push({
                    centre: rawCentre,
                    mappedCity: mappedCity || rawCentre,
                    day,
                    rate_date: rateDate,
                    raw_rate: rawVal,
                    egg_rate: normalizedRate,
                    tray_price: Number((normalizedRate * 30).toFixed(2)),
                    hundred_price: rawVal,
                    peti_price: Number((normalizedRate * 210).toFixed(2)),
                    unit: "100 eggs",
                    mapping_status: mappedCity ? "MAPPED" : "UNMAPPED",
                  });
                }
              }
            }
          }
        }
      }

      const totalExpectedCentres = 34;
      const centresFoundCount = new Set(parsedRecords.map((r) => r.centre)).size;
      const coveragePercent = Math.min(100, Math.round((centresFoundCount / totalExpectedCentres) * 100));

      return {
        success: parsedRecords.length > 0,
        year,
        month,
        fetchedCount: parsedRecords.length,
        validCount: parsedRecords.length,
        unmappedCount: unmappedCentresSet.size,
        coveragePercent,
        parsedRecords,
        unmappedCentres: Array.from(unmappedCentresSet),
        validationErrors: [],
        note: `Successfully parsed ${parsedRecords.length} daily rate record(s) across ${centresFoundCount} NECC centres (${coveragePercent}% coverage).`,
      };
    } catch (err: any) {
      return {
        success: false,
        year,
        month,
        fetchedCount: 0,
        validCount: 0,
        unmappedCount: 0,
        coveragePercent: 0,
        parsedRecords: [],
        unmappedCentres: [],
        validationErrors: [err.message || "Failed to reach NECC Official portal"],
      };
    }
  }

  /**
   * Executes automatic daily synchronization of official NECC rates into Supabase DB.
   * Imports EVERY day of the current month up to today (not just today), so days
   * missed while cron was down are backfilled automatically on the next run.
   * Early in a month it also re-imports the previous month.
   */
  async fetchCurrentNECCRates(): Promise<{
    success: boolean;
    date: string;
    importedCount: number;
    dbConfirmedCount: number;
    coveragePercent: number;
    note: string;
  }> {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const todayStr = getCurrentDate();
    const [yearStr, monthStr, dayStr] = todayStr.split("-");
    const year = parseInt(yearStr!, 10);
    const month = parseInt(monthStr!, 10);
    const day = parseInt(dayStr!, 10);

    const monthsToFetch = [{ year, month }];
    if (day <= 7) {
      monthsToFetch.push(month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 });
    }

    const allRecords: NECCRecord[] = [];
    let coveragePercent = 0;
    let fetchError = "";
    for (const m of monthsToFetch) {
      const monthResult = await this.fetchNECCMonth(m.year, m.month);
      if (!monthResult.success) {
        fetchError = monthResult.validationErrors[0] || "Unknown NECC fetch error";
        continue;
      }
      coveragePercent = Math.max(coveragePercent, monthResult.coveragePercent);
      // Backfill: every published day up to today, never future dates.
      allRecords.push(...monthResult.parsedRecords.filter((r) => r.rate_date <= todayStr));
    }

    if (allRecords.length === 0) {
      return {
        success: false,
        date: todayStr,
        importedCount: 0,
        dbConfirmedCount: 0,
        coveragePercent: 0,
        note: `NECC Fetch Failed: ${fetchError || "no records parsed"}`,
      };
    }

    const todayCount = allRecords.filter((r) => r.rate_date === todayStr).length;

    // Load DB cities and markets (paginated: PostgREST caps each request at 1000 rows)
    const { data: dbCities } = await fetchAllRows<any>((from, to) =>
      supabaseAdmin.from("cities").select("id, name, slug, state_id").range(from, to),
    );
    const { data: dbMarkets } = await fetchAllRows<any>((from, to) =>
      supabaseAdmin.from("markets").select("id, name, slug, city_id").range(from, to),
    );

    const cityByKey = new Map<string, any>();
    for (const c of dbCities) {
      cityByKey.set(c.name.toLowerCase(), c);
      cityByKey.set(c.slug.toLowerCase(), c);
    }
    const marketByCityId = new Map<string, any>();
    for (const m of dbMarkets) {
      if (!marketByCityId.has(m.city_id)) marketByCityId.set(m.city_id, m);
    }

    // A null market_id never conflicts in Postgres, so upserts would duplicate
    // rows instead of updating. Ensure every matched city has a market.
    const matchedCities = new Map<string, any>();
    for (const rec of allRecords) {
      const key = (rec.mappedCity || rec.centre).toLowerCase();
      const city = cityByKey.get(key);
      if (city) matchedCities.set(city.id, city);
    }
    const citiesMissingMarket = [...matchedCities.values()].filter((c) => !marketByCityId.has(c.id));
    if (citiesMissingMarket.length > 0) {
      const { data: createdMarkets } = await supabaseAdmin
        .from("markets")
        .upsert(
          citiesMissingMarket.map((c) => ({
            city_id: c.id,
            state_id: c.state_id,
            name: `${c.name} Main Market`,
            slug: `${c.slug}-main-market`,
            market_type: "both" as const,
            supports_wholesale: true,
            supports_retail: true,
            status: "active" as const,
          })),
          { onConflict: "slug" },
        )
        .select("id, city_id");
      for (const m of createdMarkets || []) marketByCityId.set(m.city_id, m);
    }

    const startTime = getCurrentDateTime();
    const rowByKey = new Map<string, any>();
    for (const rec of allRecords) {
      const key = (rec.mappedCity || rec.centre).toLowerCase();
      const foundCity = cityByKey.get(key);
      if (!foundCity) continue;
      const marketId = marketByCityId.get(foundCity.id)?.id || null;
      if (!marketId) continue;
      rowByKey.set(`${foundCity.id}|${marketId}|${rec.rate_date}`, {
        city_id: foundCity.id,
        state_id: foundCity.state_id,
        market_id: marketId,
        egg_rate: rec.egg_rate,
        dozen_price: Number((rec.egg_rate * 12).toFixed(2)),
        tray_price: rec.tray_price,
        hundred_price: rec.hundred_price,
        peti_price: rec.peti_price,
        wholesale_price: rec.egg_rate,
        retail_price: Number((rec.egg_rate * 1.06).toFixed(2)),
        currency: "INR",
        effective_date: rec.rate_date,
        is_verified: true,
        is_published: true,
        published_at: startTime,
        updated_at: startTime,
        notes: `Official NECC Suggested Rate (${rec.centre})`,
      });
    }
    const dbRows = [...rowByKey.values()];

    let importedCount = 0;
    let upsertErrorMsg = "";
    for (let i = 0; i < dbRows.length; i += 500) {
      const batch = dbRows.slice(i, i + 500);
      const { error: upsertErr } = await supabaseAdmin.from("egg_rates").upsert(batch, {
        onConflict: "city_id,market_id,effective_date",
        ignoreDuplicates: false,
      } as any);
      if (upsertErr) {
        upsertErrorMsg = upsertErr.message;
        console.error("[NECC] Upsert error:", upsertErr.message);
        break;
      }
      importedCount += batch.length;
    }

    if (importedCount > 0) {
      // Propagate main-city rates to sub-cities for today and yesterday,
      // so "yesterday / change" values are real, not leftovers from a gap.
      try {
        const { syncSubCityRatesFromMainCities } = await import("./subcity-sync.server");
        await syncSubCityRatesFromMainCities(todayStr);
        await syncSubCityRatesFromMainCities(getYesterdayDate(todayStr));
      } catch (subErr: any) {
        console.warn("[NECC] Sub-city sync warning:", subErr?.message);
      }
    }

    const { count: dbConfirmedCount } = await supabaseAdmin
      .from("egg_rates")
      .select("id", { count: "exact", head: true })
      .eq("effective_date", todayStr)
      .eq("is_published", true);

    const isSuccess = importedCount > 0 && !upsertErrorMsg;
    const note = isSuccess
      ? `Imported ${importedCount} NECC rate record(s) up to ${todayStr} (today: ${todayCount} centre(s)${todayCount === 0 ? ", today not published by NECC yet" : ""}). DB confirmed today: ${dbConfirmedCount || 0}.`
      : `Failed to insert NECC rates. dbRows=${dbRows.length} upsertError=${upsertErrorMsg || "none"}`;

    try {
      await supabaseAdmin.from("automation_audit_logs").insert({
        job_id: `necc-${Date.now()}`,
        action: "necc_rate_update",
        status: isSuccess ? "success" : "failed",
        details: {
          target_date: todayStr,
          fetched: allRecords.length,
          today_centres: todayCount,
          db_rows_prepared: dbRows.length,
          imported: importedCount,
          db_confirmed: dbConfirmedCount || 0,
          upsert_error: upsertErrorMsg || null,
          coverage_percent: coveragePercent,
          timestamp: startTime,
        },
      });
    } catch (auditErr: any) {
      console.warn("[NECC] Audit log failed:", auditErr.message);
    }

    try {
      await supabaseAdmin.from("system_logs").insert({
        level: isSuccess ? "info" : "error",
        source: "necc-import",
        message: note,
        context: {
          target_date: todayStr,
          imported: importedCount,
          db_confirmed_today: dbConfirmedCount || 0,
          today_centres: todayCount,
        } as never,
      });
    } catch {
      // Logging must never break the import.
    }

    return {
      success: isSuccess,
      date: todayStr,
      importedCount,
      dbConfirmedCount: dbConfirmedCount || 0,
      coveragePercent,
      note,
    };
  }
}
