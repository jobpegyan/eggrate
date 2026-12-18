import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { MonthlyAveragesCard } from "@/components/common/monthly-averages";
import { Container, Section, SectionHeading } from "@/components/common/section";
import { PageSkeleton } from "@/components/common/skeletons";
import { CityChart } from "@/components/city/city-chart";
import { CityHistory } from "@/components/city/city-history";
import { Card, CardContent } from "@/components/ui/card";
import { cityPageQuery } from "@/services/public-queries";
import { breadcrumbSchema, buildSeo } from "@/utils/seo";
import { formatDateLong, formatDateTime, formatPrice } from "@/utils/format";

export const Route = createFileRoute("/city/$slug/egg-rate-history")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(cityPageQuery(params.slug));
    if (!data) throw notFound();
    return data;
  },
  pendingComponent: PageSkeleton,
  notFoundComponent: () => (
    <Container className="py-16 text-center">
      <h1 className="font-display text-3xl font-semibold">City not found</h1>
      <p className="mt-3 text-muted-foreground">We don't track egg rates for that city yet.</p>
    </Container>
  ),
  head: ({ params, loaderData }) => {
    const cityName = loaderData?.city.name ?? params.slug;
    return buildSeo({
      title: `${cityName} Egg Rate History — Last 30 Days & Monthly Averages`,
      description: `Day-by-day egg price history for ${cityName}: last 30 days table, monthly averages, highs and lows, updated daily from NECC suggested rates.`,
      path: `/city/${params.slug}/egg-rate-history`,
      schema: breadcrumbSchema([
        { name: "States", href: "/states" },
        { name: cityName, href: `/city/${params.slug}` },
        { name: "Price history", href: `/city/${params.slug}/egg-rate-history` },
      ]),
    });
  },
  component: CityHistoryPage,
});

function CityHistoryPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(cityPageQuery(slug));
  if (!data) return null;
  const { city, summary, analytics, history, series } = data;
  const last30 = history.slice(0, 30);

  return (
    <Section>
      <Container>
        <Breadcrumbs
          items={[
            { name: city.stateName, href: `/state/${city.stateSlug}` },
            { name: city.name, href: `/city/${city.slug}` },
            { name: "Price history", href: `/city/${city.slug}/egg-rate-history` },
          ]}
        />
        <SectionHeading
          className="mt-5"
          as="h1"
          eyebrow="Price history"
          title={`${city.name} egg rate history`}
          description={
            summary
              ? `Today's rate is ${formatPrice(summary.perEgg)} per egg (${formatDateLong(summary.effectiveDate)}). Last updated ${formatDateTime(summary.lastUpdated)} · Source: NECC suggested rate.`
              : `Historical declared egg rates for ${city.name}, ${city.stateName}.`
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "7-day average", value: formatPrice(analytics.weeklyAverage) },
            { label: "30-day average", value: formatPrice(analytics.monthlyAverage) },
            {
              label: "Highest (tracked)",
              value: `${formatPrice(analytics.highest)}${analytics.highestDate ? ` · ${formatDateLong(analytics.highestDate)}` : ""}`,
            },
            {
              label: "Lowest (tracked)",
              value: `${formatPrice(analytics.lowest)}${analytics.lowestDate ? ` · ${formatDateLong(analytics.lowestDate)}` : ""}`,
            },
          ].map((stat) => (
            <Card key={stat.label} className="border-border/70">
              <CardContent className="p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-xl font-semibold tabular-nums">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <CityChart series={series} cityName={city.name} />

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Last 30 days in {city.name}
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border/70 bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 text-right font-semibold">Per egg</th>
                      <th className="px-4 py-3 text-right font-semibold">Per dozen</th>
                      <th className="px-4 py-3 text-right font-semibold">Per tray (30)</th>
                      <th className="px-4 py-3 text-right font-semibold">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {last30.map((row) => (
                      <tr key={row.date} className="border-b last:border-0">
                        <td className="px-4 py-3 font-medium">{formatDateLong(row.date)}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatPrice(row.perEgg)}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatPrice(row.perEgg * 12)}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatPrice(row.perEgg * 30)}</td>
                        <td className="px-4 py-3 text-right tabular-nums">
                          {row.difference === 0
                            ? "—"
                            : `${row.difference > 0 ? "+" : "−"}₹${Math.abs(row.difference).toFixed(2)}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MonthlyAveragesCard
            points={series.d365}
            title={`Monthly average egg rate in ${city.name}`}
          />
        </div>

        <CityHistory history={history} cityName={city.name} />

        <p className="mt-6 text-sm text-muted-foreground">
          Back to{" "}
          <Link to="/city/$slug" params={{ slug: city.slug }} className="font-medium text-primary hover:underline">
            today's {city.name} egg rate
          </Link>{" "}
          or compare with the{" "}
          <Link to="/egg-rate-history" className="font-medium text-primary hover:underline">
            national price history
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
