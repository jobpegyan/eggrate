import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Calculator, Languages } from "lucide-react";

import { Container, Section, SectionHeading } from "@/components/common/section";
import { Card, CardContent } from "@/components/ui/card";
import type { ChartPoint } from "@/types/home";
import type { CityPageData } from "@/types/city";
import { formatDateLong, formatDateTime, formatDelta, formatPercent, formatPrice } from "@/utils/format";

function stats(points: ChartPoint[]) {
  const values = points.map((p) => p.perEgg).filter((v) => v > 0);
  if (values.length === 0) return null;
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const first = values[0]!;
  const last = values[values.length - 1]!;
  const change = last - first;
  return {
    avg,
    min: Math.min(...values),
    max: Math.max(...values),
    change,
    changePercent: first ? (change / first) * 100 : 0,
    days: values.length,
  };
}

function TrendRow({ label, points }: { label: string; points: ChartPoint[] }) {
  const s = stats(points);
  if (!s) return null;
  const Icon = s.change > 0 ? ArrowUpRight : s.change < 0 ? ArrowDownRight : ArrowRight;
  const direction = s.change > 0 ? "rising" : s.change < 0 ? "falling" : "flat";
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 py-3 last:border-0">
      <span className="text-sm font-medium text-foreground">
        {label} <span className="text-muted-foreground">({s.days} days, {direction})</span>
      </span>
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums text-muted-foreground">
        <span>Avg {formatPrice(s.avg)}</span>
        <span>Low {formatPrice(s.min)}</span>
        <span>High {formatPrice(s.max)}</span>
        <span className="inline-flex items-center gap-1 font-medium text-foreground">
          <Icon className="size-4" aria-hidden />
          {formatDelta(s.change)} ({formatPercent(s.changePercent)})
        </span>
      </span>
    </div>
  );
}

/**
 * Daily auto-summary: one block that answers "what is today's rate and
 * which way is it moving" from the city's own live figures.
 */
export function CityDailySummary({ data }: { data: CityPageData }) {
  const { city, summary, series } = data;
  if (!summary) return null;

  const moved =
    summary.change > 0
      ? `Egg prices in ${city.name} rose by ${formatPrice(Math.abs(summary.change))} per egg today (${formatPercent(summary.changePercent)}), so a tray of 30 now costs ${formatPrice(summary.perTray)}.`
      : summary.change < 0
        ? `Egg prices in ${city.name} fell by ${formatPrice(Math.abs(summary.change))} per egg today (${formatPercent(summary.changePercent)}), so a tray of 30 now costs ${formatPrice(summary.perTray)}.`
        : `Egg prices in ${city.name} are unchanged today at ${formatPrice(summary.perEgg)} per egg, with a tray of 30 at ${formatPrice(summary.perTray)}.`;

  return (
    <Section className="py-8 sm:py-10">
      <Container>
        <SectionHeading
          eyebrow="Daily summary"
          title={`Today's egg rate in ${city.name} at a glance`}
          description={`Declared for ${formatDateLong(summary.effectiveDate)}. Last updated ${formatDateTime(summary.lastUpdated)} · Source: NECC suggested rate and tracked local markets.`}
        />
        <Card className="mt-6 border-border/70">
          <CardContent className="p-5 sm:p-6">
            <p className="text-base leading-relaxed text-foreground">{moved}</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Per egg", value: summary.perEgg },
                { label: "Change vs yesterday", value: null },
                { label: "Per dozen (12)", value: summary.perDozen },
                { label: "Per tray (30)", value: summary.perTray },
                { label: "Per 100", value: summary.perHundred },
                { label: "Per peti (210)", value: summary.perPeti },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-muted/50 p-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-foreground">
                    {item.value === null
                      ? `${formatDelta(summary.change)} (${formatPercent(summary.changePercent)})`
                      : formatPrice(item.value)}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4">
              <TrendRow label="Last 7 days" points={series.d7} />
              <TrendRow label="Last 30 days" points={series.d30} />
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link
                to="/egg-price-calculator"
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                <Calculator className="size-4" aria-hidden />
                Calculate tray / peti cost
              </Link>
              <Link
                to="/hindi/city/$slug"
                params={{ slug: city.slug }}
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                <Languages className="size-4" aria-hidden />
                हिंदी में भाव देखें
              </Link>
              <Link
                to="/city/$slug/egg-rate-history"
                params={{ slug: city.slug }}
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                <ArrowRight className="size-4" aria-hidden />
                30-day price history
              </Link>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
