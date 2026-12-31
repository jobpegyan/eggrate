/**
 * Public (unauthenticated) read layer for the marketing site.
 * Everything is derived from the database — no fixtures, no hardcoded rates.
 */
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/fetch-all-rows";
import { BLOG_POSTS } from "@/content/blog-posts";
import { toISODate } from "@/utils/format";
import type {
  AdSlot,
  Article,
  ArticleSummary,
  ChartPoint,
  Faq,
  HomepageData,
  MarketUpdate,
  NationalSummary,
  RegionRate,
  StaticPage,
  TrendingHighlights,
} from "@/types/home";
import type { SearchResult } from "@/types";

const HISTORY_DAYS = 30;

function round(value: number | string, digits = 2): number {
  const val = typeof value === "string" ? parseFloat(value) : value;
  const factor = 10 ** digits;
  return Math.round(val * factor) / factor;
}

function mean(values: (number | string)[]): number {
  if (values.length === 0) return 0;
  const nums = values.map((v) => (typeof v === "string" ? parseFloat(v) : v));
  return round(nums.reduce((sum, value) => sum + value, 0) / nums.length);
}

function pct(current: number, previous: number): number {
  if (!previous) return 0;
  return round(((current - previous) / previous) * 100, 2);
}

async function loadLatestRates(): Promise<RegionRate[]> {
  // Paginated: without .range() PostgREST silently caps this at 1000 cities.
  const { data, error } = await fetchAllRows<any>((from, to) =>
    supabase.from("city_rate_changes").select("*").order("city_slug", { ascending: true }).range(from, to),
  );

  if (error) throw new Error(error.message);
  
  return (data ?? []).map((row: any) => ({
    name: row.city_name,
    slug: row.city_slug,
    stateName: row.state_name,
    stateSlug: row.state_slug,
    featured: row.is_featured,
    perEgg: Number(row.egg_rate),
    perDozen: Number(row.dozen_price ?? Number(row.egg_rate) * 12),
    perTray: Number(row.tray_price ?? Number(row.egg_rate) * 30),
    previousPerEgg: Number(row.previous_price ?? row.egg_rate),
    change: Number(row.price_change),
    changePercent: Number(row.price_change_percent),
    // Extra fields needed for summaries
    market_id: row.market_id,
    is_verified: row.is_verified,
    updated_at: row.updated_at,
    effective_date: row.effective_date,
    hundred_price: row.hundred_price,
    peti_price: row.peti_price,
    wholesale_price: row.wholesale_price,
    retail_price: row.retail_price,
  }));
}

async function loadNationalHistory(days = HISTORY_DAYS): Promise<ChartPoint[]> {
  const { data, error } = await supabase
    .from("daily_national_rates")
    .select("effective_date, avg_price")
    .order("effective_date", { ascending: false })
    .limit(days);

  if (error) throw new Error(error.message);
  
  return (data ?? [])
    .reverse()
    .map((row) => ({
      date: row.effective_date ?? "",
      perEgg: Number(row.avg_price),
    }));
}

function highlights(cities: RegionRate[]): TrendingHighlights {
  if (cities.length === 0) {
    return {
      highest: null,
      lowest: null,
      mostSearched: null,
      biggestIncrease: null,
      biggestDrop: null,
    };
  }
  const byPrice = [...cities].sort((a, b) => b.perEgg - a.perEgg);
  const byChange = [...cities].sort((a, b) => b.change - a.change);
  const featured = cities.filter((city) => city.featured);

  return {
    highest: byPrice[0] ?? null,
    lowest: byPrice.at(-1) ?? null,
    mostSearched: featured[0] ?? byPrice[0] ?? null,
    biggestIncrease: byChange[0] ?? null,
    biggestDrop: byChange.at(-1) ?? null,
  };
}

export async function getHomepageData(): Promise<HomepageData> {
  let latestCities = await loadLatestRates();
  let latestCityDate = (latestCities as any[])
    .map((c) => c.effective_date)
    .filter(Boolean)
    .sort()
    .at(-1);

  const todayStr = toISODate();
  // Also re-run when today only has carried-forward (unverified) rates:
  // the once-daily cron may run before NECC publishes, and without this
  // the first visitor after NECC publishes would still see stale rates.
  // Throttled to once an hour via the newest updated_at.
  const todayRows = (latestCities as any[]).filter((c) => c.effective_date === todayStr);
  const hasVerifiedToday = todayRows.some((c) => c.is_verified);
  const newestUpdate = todayRows
    .map((c) => (c.updated_at ? new Date(c.updated_at).getTime() : 0))
    .sort((a, b) => b - a)[0] || 0;
  const staleUnverified =
    todayRows.length > 0 && !hasVerifiedToday && Date.now() - newestUpdate > 60 * 60 * 1000;
  if (!latestCityDate || latestCityDate < todayStr || staleUnverified) {
    try {
      const { AutomationEngine } = await import("./automation-engine.server");
      const engine = new AutomationEngine();
      await engine.executeFullPipeline(todayStr);

      latestCities = await loadLatestRates();
      latestCityDate = (latestCities as any[])
        .map((c) => c.effective_date)
        .filter(Boolean)
        .sort()
        .at(-1);
    } catch {
      // Non-blocking auto-healing
    }
  }

  // All independent queries in one round-trip batch (yesterdayAgg used to
  // run sequentially after this, adding a full DB round-trip to TTFB).
  // City/state counts are derived from the loaded rates below instead of
  // two extra count queries.
  const [history, faqs, articles, yesterdayAggResult] = await Promise.all([
    loadNationalHistory(),
    listFaqs(),
    listArticles(4),
    supabase
      .from("daily_national_rates")
      .select("avg_price")
      .order("effective_date", { ascending: false })
      .range(1, 1)
      .maybeSingle(),
  ]);
  const yesterdayAgg = yesterdayAggResult.data;

  const effectiveDate = (latestCityDate && latestCityDate >= todayStr) ? latestCityDate : todayStr;

  const cities = latestCities.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.perEgg - a.perEgg;
  });

  // Rollup states from cities
  const stateMap = new Map<string, RegionRate>();
  for (const city of latestCities) {
    const stateSlug = city.stateSlug || "unknown";
    const entry = stateMap.get(stateSlug);
    if (entry) {
      // Very simple weighted average logic for demo
      entry.perEgg = (entry.perEgg + city.perEgg) / 2;
      entry.previousPerEgg = (entry.previousPerEgg! + city.previousPerEgg!) / 2;
      entry.change = entry.perEgg - entry.previousPerEgg;
      entry.changePercent = pct(entry.perEgg, entry.previousPerEgg);
    } else {
      stateMap.set(stateSlug, {
        name: city.stateName || "Unknown",
        slug: stateSlug,
        perEgg: city.perEgg,
        perDozen: city.perDozen,
        perTray: city.perTray,
        previousPerEgg: city.previousPerEgg,
        change: city.change,
        changePercent: city.changePercent,
      });
    }
  }
  const states = [...stateMap.values()].sort((a, b) => a.name.localeCompare(b.name));

  const perEgg = mean(latestCities.map((c) => c.perEgg));
  const previousPerEgg = yesterdayAgg ? Number(yesterdayAgg.avg_price) : perEgg;

  const national: NationalSummary = {
    perEgg,
    perDozen: mean(latestCities.map((c: any) => c.perDozen)),
    perTray: mean(latestCities.map((c: any) => c.perTray)),
    perHundred: mean(latestCities.map((c: any) => c.hundred_price ?? c.perEgg * 100)),
    perPeti: mean(latestCities.map((c: any) => c.peti_price ?? c.perEgg * 210)),
    wholesale: mean(latestCities.map((c: any) => c.wholesale_price ?? c.perEgg)),
    retail: mean(latestCities.map((c: any) => c.retail_price ?? c.perEgg)),
    previousPerEgg,
    change: round(perEgg - previousPerEgg),
    changePercent: pct(perEgg, previousPerEgg),
    effectiveDate,
    lastUpdated: (latestCities as any[])
      .map((c) => c.updated_at)
      .sort()
      .at(-1) ?? new Date().toISOString(),
    verified: latestCities.every((c: any) => c.is_verified),
    marketsCount: new Set(latestCities.map((c: any) => c.market_id)).size,
    citiesCount: latestCities.length,
    statesCount: states.length,
    status: "PUBLISHED",
    coveragePercent: 100,
    sourceName: "Verified Aggregated Sources",
  };

  const updates: MarketUpdate[] = [...latestCities]
    .sort((a: any, b: any) => b.updated_at.localeCompare(a.updated_at))
    .slice(0, 8)
    .map((c: any) => ({
      cityName: c.name,
      citySlug: c.slug,
      stateName: c.stateName,
      perEgg: c.perEgg,
      change: c.change,
      effectiveDate: c.effective_date,
      updatedAt: c.updated_at,
      verified: c.is_verified,
    }));

  // Homepage only renders the top cities; sending all ~295 cities bloats
  // the HTML and serialized loader data (was ~850KB). National stats,
  // trending and the states rollup above are computed from ALL cities
  // before slicing. Major metros are always kept, then featured/highest.
  const trending = highlights(cities);
  const PRIORITY_SLUGS = ["delhi", "mumbai", "kolkata", "chennai", "bengaluru", "hyderabad", "pune", "ahmedabad"];
  const selected = new Map<string, RegionRate>();
  for (const slug of PRIORITY_SLUGS) {
    const city = cities.find((c) => c.slug === slug);
    if (city) selected.set(city.slug, city);
  }
  for (const city of cities) {
    if (selected.size >= 24) break;
    selected.set(city.slug, city);
  }
  const topCities = cities.filter((c) => selected.has(c.slug));

  return {
    national,
    states,
    cities: topCities,
    trending,
    chart: history,
    updates,
    faqs,
    articles,
  };
}

export async function listFaqs(): Promise<Faq[]> {
  const { data, error } = await supabase
    .from("faqs")
    .select("id,question,answer")
    .eq("is_active", true)
    .order("display_order");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function listArticles(limit = 12): Promise<ArticleSummary[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("slug,title,excerpt,author_name,published_at,read_minutes,tags")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(Math.max(limit, 24));
  if (error) throw new Error(error.message);
  const dbPosts: ArticleSummary[] = (data ?? []).map((row) => ({
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    authorName: row.author_name,
    publishedAt: row.published_at,
    readMinutes: row.read_minutes,
    tags: row.tags ?? [],
  }));
  // Code-managed posts (src/content/blog-posts.ts) take precedence by slug;
  // DB-only posts still show.
  const codeSlugs = new Set(BLOG_POSTS.map((post) => post.slug));
  const merged = [
    ...BLOG_POSTS.map(({ content: _content, metaTitle: _mt, metaDescription: _md, ...summary }) => summary),
    ...dbPosts.filter((post) => !codeSlugs.has(post.slug)),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return merged.slice(0, limit);
}

export async function getArticle(slug: string): Promise<Article | null> {
  const codePost = BLOG_POSTS.find((post) => post.slug === slug);
  if (codePost) return codePost;
  const { data, error } = await supabase
    .from("posts")
    .select(
      "slug,title,excerpt,content,author_name,published_at,read_minutes,tags,meta_title,meta_description",
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  return {
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    authorName: data.author_name,
    publishedAt: data.published_at,
    readMinutes: data.read_minutes,
    tags: data.tags ?? [],
    metaTitle: data.meta_title,
    metaDescription: data.meta_description,
  };
}

import { DEFAULT_PRIVACY_POLICY } from "@/lib/privacy-content";

export async function getStaticPage(slug: string): Promise<StaticPage | null> {
  const { data, error } = await supabase
    .from("pages")
    .select("slug,title,content,meta_title,meta_description,updated_at")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw new Error(error.message);

  if ((slug === "privacy" || slug === "privacy-policy") && (!data || (data.content ?? "").length < 300)) {
    return {
      slug: "privacy",
      title: "Privacy Policy",
      content: DEFAULT_PRIVACY_POLICY,
      metaTitle: "Privacy Policy | EggRateToday",
      metaDescription: "Comprehensive Privacy Policy for EggRateToday explaining how we collect, use, store, and protect user data and cookie preferences.",
      updatedAt: data?.updated_at ?? new Date().toISOString(),
    };
  }

  if (!data) return null;

  return {
    slug: data.slug,
    title: data.title,
    content: data.content,
    metaTitle: data.meta_title,
    metaDescription: data.meta_description,
    updatedAt: data.updated_at,
  };
}

export async function getRegionHistory(
  type: "national" | "state" | "city",
  slug?: string,
  days = 30,
): Promise<ChartPoint[]> {
  const from = new Date();
  from.setDate(from.getDate() - days);

  let query: any;
  if (type === "state" && slug) {
    query = supabase
      .from("daily_state_rates")
      .select("effective_date, avg_price")
      .eq("state_slug", slug);
  } else if (type === "city" && slug) {
    query = supabase
      .from("daily_city_rates")
      .select("effective_date, avg_price")
      .eq("city_slug", slug);
  } else {
    query = supabase.from("daily_national_rates").select("effective_date, avg_price");
  }

  const { data, error } = await query
    .order("effective_date", { ascending: false })
    .limit(days);

  if (error) throw new Error(error.message);

  return (data ?? [])
    .reverse()
    .map((row: any) => ({
      date: row.effective_date ?? "",
      perEgg: Number(row.avg_price),
    }));
}

export async function listAdSlots(): Promise<AdSlot[]> {
  const { data, error } = await supabase
    .from("ad_slots")
    .select("position,name,code")
    .eq("is_enabled", true);
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function searchPublicRegions(query: string, limit = 8): Promise<SearchResult[]> {
  const term = query.trim();
  if (!term) return [];

  const pattern = `%${term}%`;
  const [{ data: states }, { data: cities }] = await Promise.all([
    supabase
      .from("states")
      .select("name,slug")
      .ilike("name", pattern)
      .limit(limit),
    supabase
      .from("cities")
      .select("name,slug,states(name)")
      .ilike("name", pattern)
      .limit(limit),
  ]);

  const stateResults: SearchResult[] = (states ?? []).map((state) => ({
    type: "state",
    slug: state.slug,
    label: state.name,
    sublabel: "State",
    href: `/state/${state.slug}`,
  }));

  const cityResults: SearchResult[] = (cities ?? []).map((city) => ({
    type: "city",
    slug: city.slug,
    label: city.name,
    sublabel: (city as { states?: { name: string } | null }).states?.name ?? "City",
    href: `/city/${city.slug}`,
  }));

  return [...cityResults, ...stateResults].slice(0, limit);
}

export async function subscribeEmail(email: string, citySlug?: string): Promise<void> {
  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: email.toLowerCase(), city_slug: citySlug ?? null, source: "homepage" });
  if (error && !/duplicate key/i.test(error.message)) throw new Error(error.message);
}
