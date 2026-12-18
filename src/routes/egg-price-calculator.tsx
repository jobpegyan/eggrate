import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Calculator } from "lucide-react";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section, SectionHeading } from "@/components/common/section";
import { PageSkeleton } from "@/components/common/skeletons";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cityPageQuery, citySlugsQuery } from "@/services/public-queries";
import { breadcrumbSchema, buildSeo, faqSchema } from "@/utils/seo";
import { formatDateLong, formatDateTime, formatNumber, formatPrice } from "@/utils/format";

const UNITS = [
  { value: "eggs", label: "Eggs (pieces)", eggsPerUnit: 1 },
  { value: "dozen", label: "Dozen (12 eggs)", eggsPerUnit: 12 },
  { value: "tray", label: "Tray (30 eggs)", eggsPerUnit: 30 },
  { value: "hundred", label: "100 eggs", eggsPerUnit: 100 },
  { value: "peti", label: "Peti (210 eggs)", eggsPerUnit: 210 },
] as const;

type Unit = (typeof UNITS)[number]["value"];

const FAQS = [
  {
    id: "calc-how",
    question: "How does the egg price calculator work?",
    answer:
      "Pick your city, enter a quantity and choose the unit — eggs, dozen, tray (30), 100 eggs or peti (210). The total uses today's declared per-egg rate for that city, so it updates every morning with the NECC rate.",
  },
  {
    id: "calc-tray",
    question: "How many eggs are in one tray and one peti?",
    answer:
      "One tray holds 30 eggs and one peti holds 210 eggs (7 trays). A dozen is 12 eggs. The calculator converts every unit back to eggs before applying today's per-egg rate.",
  },
  {
    id: "calc-retail",
    question: "Is the calculator price wholesale or retail?",
    answer:
      "It shows both: the total at today's wholesale (NECC suggested) rate and the estimated retail total, so households and bulk buyers can compare.",
  },
];

export const Route = createFileRoute("/egg-price-calculator")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(citySlugsQuery()),
      context.queryClient.ensureQueryData(cityPageQuery("delhi")),
    ]);
  },
  pendingComponent: PageSkeleton,
  head: () =>
    buildSeo({
      title: "Egg Price Calculator — Tray, Dozen & Peti Cost by City",
      description:
        "Calculate the cost of eggs by dozen, tray (30), 100 eggs or peti (210) using today's live egg rate in your city. Wholesale and retail totals, updated daily from NECC rates.",
      path: "/egg-price-calculator",
      schema: [
        breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Egg Price Calculator", href: "/egg-price-calculator" },
        ]),
        faqSchema(FAQS),
      ],
    }),
  component: CalculatorPage,
});

function CalculatorPage() {
  const { data: cities } = useSuspenseQuery(citySlugsQuery());
  const [citySlug, setCitySlug] = React.useState("delhi");
  const [quantity, setQuantity] = React.useState("1");
  const [unit, setUnit] = React.useState<Unit>("tray");

  const { data: cityData, isLoading } = useQuery(cityPageQuery(citySlug));
  const summary = cityData?.summary ?? null;
  const qty = Math.max(0, Number(quantity) || 0);
  const eggsPerUnit = UNITS.find((u) => u.value === unit)?.eggsPerUnit ?? 1;
  const totalEggs = qty * eggsPerUnit;

  return (
    <Section>
      <Container>
        <Breadcrumbs items={[{ name: "Egg Price Calculator", href: "/egg-price-calculator" }]} />
        <SectionHeading
          className="mt-5"
          as="h1"
          eyebrow="Calculator"
          title="Egg price calculator"
          description="Work out what a dozen, tray, 100 eggs or a full peti costs today in your city, using the live declared rate."
        />

        <Card className="mt-8 border-border/70">
          <CardContent className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="calc-city">City</Label>
                <Select value={citySlug} onValueChange={setCitySlug}>
                  <SelectTrigger id="calc-city" className="h-12 w-full">
                    <SelectValue placeholder="Select a city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.slug} value={city.slug}>
                        {city.name}
                        {city.stateName ? `, ${city.stateName}` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="calc-qty">Quantity</Label>
                  <Input
                    id="calc-qty"
                    type="number"
                    min="0"
                    inputMode="decimal"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="h-12 text-base"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="calc-unit">Unit</Label>
                  <Select value={unit} onValueChange={(v) => setUnit(v as Unit)}>
                    <SelectTrigger id="calc-unit" className="h-12 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UNITS.map((u) => (
                        <SelectItem key={u.value} value={u.value}>
                          {u.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {formatNumber(totalEggs)} eggs in total.
                {cityData ? (
                  <>
                    {" "}
                    See the full{" "}
                    <Link
                      to="/city/$slug"
                      params={{ slug: citySlug }}
                      className="font-medium text-primary hover:underline"
                    >
                      {cityData.city.name} egg rate page
                    </Link>
                    .
                  </>
                ) : null}
              </p>
            </div>

            <div className="rounded-2xl bg-muted/50 p-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <Calculator className="size-4" aria-hidden />
                {cityData ? `${cityData.city.name} today` : "Today's rate"}
              </p>
              {isLoading && !summary ? (
                <p className="mt-4 text-sm text-muted-foreground">Loading today's rate…</p>
              ) : summary ? (
                <>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-muted-foreground">Rate per egg</dt>
                      <dd className="font-display text-xl font-semibold tabular-nums">
                        {formatPrice(summary.perEgg)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-border/60 pt-3">
                      <dt className="text-muted-foreground">
                        Total (wholesale, {formatNumber(totalEggs)} eggs)
                      </dt>
                      <dd className="font-display text-3xl font-semibold tabular-nums text-foreground">
                        {formatPrice(summary.perEgg * totalEggs)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-muted-foreground">Estimated retail total</dt>
                      <dd className="font-display text-xl font-semibold tabular-nums">
                        {formatPrice(summary.retail * totalEggs)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-muted-foreground">Per dozen / tray / peti</dt>
                      <dd className="tabular-nums">
                        {formatPrice(summary.perDozen)} / {formatPrice(summary.perTray)} /{" "}
                        {formatPrice(summary.perPeti)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                    Rate declared for {formatDateLong(summary.effectiveDate)} · Last updated{" "}
                    {formatDateTime(summary.lastUpdated)} · Source: NECC suggested rate. Retail is
                    an estimate; local shop prices vary.
                  </p>
                </>
              ) : (
                <p className="mt-4 text-sm text-muted-foreground">
                  No rate declared for this city today yet. Try another city.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="mt-10 max-w-3xl space-y-6">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            How tray and peti pricing works
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Egg rates in India are declared per egg, but trade happens in trays of 30 and petis of
            210 (7 trays). Multiply the per-egg rate by 30 for a tray, by 100 for a hundred eggs
            and by 210 for a peti. Households usually buy by the dozen (12), where the retail rate
            applies. This calculator does that maths with today's live rate for the city you pick,
            so the total moves with the market every morning.
          </p>
          {FAQS.map((faq) => (
            <div key={faq.id}>
              <h3 className="font-display text-lg font-semibold">{faq.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
