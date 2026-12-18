import { createFileRoute, Link } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section } from "@/components/common/section";
import { breadcrumbSchema, buildSeo, organizationSchema } from "@/utils/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildSeo({
      title: "About EggRateToday — Daily NECC Egg Rates for 295 Indian Cities",
      description:
        "EggRateToday publishes the daily NECC suggested egg rate for 295 cities across India — per egg, dozen, tray and peti — updated automatically every morning with full price history.",
      path: "/about",
      schema: [
        organizationSchema(),
        breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About EggRateToday", href: "/about" },
        ]),
      ],
    }),
  component: AboutPage,
});

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "What EggRateToday does",
    body: [
      "EggRateToday answers one question quickly and accurately: what does an egg cost today in your city? We publish the daily egg rate for 295 cities across every Indian state and union territory — per egg, per dozen, per tray (30 eggs), per 100 eggs and per peti (210 eggs) — with wholesale and estimated retail figures, the change since yesterday, and day-by-day price history.",
      "Traders, retailers, bakeries, hotels and households all check the same numbers here, in English and in Hindi.",
    ],
  },
  {
    heading: "Where the rates come from",
    body: [
      "Our primary source is NECC, the National Egg Co-ordination Committee, which declares a daily suggested egg rate for centres across India. Every morning our system automatically fetches the latest NECC declaration, matches each centre to its city, and publishes the updated rates — no manual copying, and yesterday's rate is never relabelled as today's.",
      "Cities without their own NECC centre take their rate from their hub city or state rate. Those figures are clearly marked as estimated/unverified until a fresh declared rate covers them, and every page shows when it was last updated and where the rate came from.",
    ],
  },
  {
    heading: "How prices are calculated",
    body: [
      "Rates are declared per egg. Unit prices are simple multiples: dozen = rate × 12, tray = rate × 30, 100 eggs = rate × 100, peti = rate × 210 (7 trays). The retail figure adds a typical local margin to the wholesale rate; your neighbourhood shop may differ slightly.",
      "You can do the same maths for any quantity with our egg price calculator, using today's live rate for your city.",
    ],
  },
  {
    heading: "Please note",
    body: [
      "NECC rates are suggestive and for reference only — NECC itself states they are not mandatory. Actual transaction prices vary by market, stock, transport cost and negotiation. EggRateToday rates are indicative and should be confirmed with your local market before a large trade.",
    ],
  },
];

function AboutPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ name: "About EggRateToday", href: "/about" }]} />
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          About EggRateToday
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The fastest, clearest place to check what an egg costs today, wherever you are in India.
        </p>

        {SECTIONS.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              {section.heading}
            </h2>
            {section.body.map((paragraph, i) => (
              <p key={i} className="mt-3 text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-10 rounded-2xl border border-border/70 bg-muted/40 p-5 text-sm">
          <p className="font-medium text-foreground">Explore EggRateToday</p>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            <Link to="/" className="font-medium text-primary hover:underline">
              Today's egg rate in India
            </Link>{" "}
            ·{" "}
            <Link to="/egg-price-calculator" className="font-medium text-primary hover:underline">
              Egg price calculator
            </Link>{" "}
            ·{" "}
            <Link to="/guides" className="font-medium text-primary hover:underline">
              Egg price guides
            </Link>{" "}
            ·{" "}
            <Link to="/hindi" className="font-medium text-primary hover:underline">
              हिंदी में अंडे का भाव
            </Link>{" "}
            ·{" "}
            <Link to="/egg-rate-history" className="font-medium text-primary hover:underline">
              Price history
            </Link>{" "}
            ·{" "}
            <Link to="/contact" className="font-medium text-primary hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </Container>
    </Section>
  );
}
