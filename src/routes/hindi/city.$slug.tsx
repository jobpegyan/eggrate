import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section, SectionHeading } from "@/components/common/section";
import { PageSkeleton } from "@/components/common/skeletons";
import { Newsletter } from "@/components/home/newsletter";
import { Card, CardContent } from "@/components/ui/card";
import { hindiCityName } from "@/lib/hindi-city-names";
import { cityPageQuery } from "@/services/public-queries";
import { breadcrumbSchema, buildSeo } from "@/utils/seo";
import { formatDateLong, formatDateTime, formatDelta, formatPercent, formatPrice } from "@/utils/format";

export const Route = createFileRoute("/hindi/city/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(cityPageQuery(params.slug));
    if (!data) throw notFound();
    return data;
  },
  pendingComponent: PageSkeleton,
  notFoundComponent: () => (
    <Container className="py-16 text-center">
      <h1 className="font-display text-3xl font-semibold">शहर नहीं मिला</h1>
      <p className="mt-3 text-muted-foreground">इस शहर का रेट अभी उपलब्ध नहीं है।</p>
    </Container>
  ),
  head: ({ params, loaderData }) => {
    const name = loaderData ? hindiCityName(params.slug, loaderData.city.name) : params.slug;
    const summary = loaderData?.summary;
    return buildSeo({
      title: `आज ${name} में अंडे का भाव${summary ? ` — ${formatPrice(summary.perEgg)} प्रति अंडा` : ""}`,
      description: summary
        ? `आज ${name} में अंडे का भाव ${formatPrice(summary.perEgg)} प्रति अंडा, दर्जन ${formatPrice(summary.perDozen)}, ट्रे (30) ${formatPrice(summary.perTray)}, पेटी (210) ${formatPrice(summary.perPeti)}। NECC रेट, रोज़ अपडेट।`
        : `${name} में आज का अंडा भाव — दर्जन, ट्रे और पेटी का दाम, NECC रेट के अनुसार रोज़ अपडेट।`,
      path: `/hindi/city/${params.slug}`,
      schema: breadcrumbSchema([
        { name: "हिंदी", href: "/hindi" },
        { name: `${name} में अंडे का भाव`, href: `/hindi/city/${params.slug}` },
      ]),
    });
  },
  component: HindiCityPage,
});

function HindiCityPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(cityPageQuery(slug));
  if (!data) return null;
  const { city, summary, analytics, nearbyCities } = data;
  const name = hindiCityName(city.slug, city.name);

  return (
    <>
      <Section>
        <Container>
          <Breadcrumbs
            items={[
              { name: "हिंदी", href: "/hindi" },
              { name: `${name} में अंडे का भाव`, href: `/hindi/city/${city.slug}` },
            ]}
          />
          <SectionHeading
            className="mt-5"
            as="h1"
            eyebrow={`${city.stateName} · हिंदी`}
            title={`आज ${name} में अंडे का भाव`}
            description={
              summary
                ? `आज (${formatDateLong(summary.effectiveDate)}) ${name} में अंडे का भाव ${formatPrice(summary.perEgg)} प्रति अंडा है। कल के मुकाबले भाव ${summary.change > 0 ? "बढ़ा है" : summary.change < 0 ? "घटा है" : "बराबर है"} (${formatDelta(summary.change)}, ${formatPercent(summary.changePercent)})। अंतिम अपडेट: ${formatDateTime(summary.lastUpdated)} · स्रोत: NECC सुझाया गया रेट।`
                : `${name} का आज का रेट अभी घोषित नहीं हुआ है।`
            }
          />

          {summary ? (
            <Card className="mt-8 border-border/70">
              <CardContent className="p-5 sm:p-6">
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {[
                    { label: "प्रति अंडा", value: summary.perEgg },
                    { label: "दर्जन (12 अंडे)", value: summary.perDozen },
                    { label: "ट्रे (30 अंडे)", value: summary.perTray },
                    { label: "100 अंडे", value: summary.perHundred },
                    { label: "पेटी (210 अंडे)", value: summary.perPeti },
                    { label: "खुदरा भाव (प्रति अंडा)", value: summary.retail },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-muted/50 p-3">
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-foreground">
                        {formatPrice(item.value)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 space-y-2 border-t border-border/60 pt-4 text-sm text-muted-foreground">
                  <p>
                    पिछले 7 दिनों का औसत भाव {formatPrice(analytics.weeklyAverage)} और 30 दिनों
                    का औसत {formatPrice(analytics.monthlyAverage)} रहा है।
                  </p>
                  <p>
                    थोक भाव {formatPrice(summary.wholesale)} प्रति अंडा है। दुकान पर खुदरा भाव
                    थोड़ा अलग हो सकता है।
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : null}

          {nearbyCities.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                आस-पास के शहरों का भाव
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {nearbyCities.slice(0, 9).map((nearby) => (
                  <li key={nearby.slug}>
                    <Link
                      to="/hindi/city/$slug"
                      params={{ slug: nearby.slug }}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card p-4 shadow-sm transition-all hover:border-primary/40"
                    >
                      <span className="font-medium">
                        {hindiCityName(nearby.slug, nearby.name)}
                      </span>
                      <span className="tabular-nums text-muted-foreground">
                        {formatPrice(nearby.perEgg)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="mt-8 text-sm text-muted-foreground">
            English version:{" "}
            <Link
              to="/city/$slug"
              params={{ slug: city.slug }}
              className="font-medium text-primary hover:underline"
            >
              Egg rate today in {city.name}
            </Link>{" "}
            ·{" "}
            <Link to="/hindi" className="font-medium text-primary hover:underline">
              सभी शहरों का भाव हिंदी में
            </Link>
          </p>
        </Container>
      </Section>
      <Newsletter citySlug={city.slug} cityName={city.name} />
    </>
  );
}
