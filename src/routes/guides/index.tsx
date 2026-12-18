import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section, SectionHeading } from "@/components/common/section";
import { Card, CardContent } from "@/components/ui/card";
import { GUIDES } from "@/lib/guides";
import { breadcrumbSchema, buildSeo } from "@/utils/seo";

export const Route = createFileRoute("/guides/")({
  head: () =>
    buildSeo({
      title: "Egg Price Guides — NECC Rate, Tray & Peti, Wholesale vs Retail",
      description:
        "Plain-English guides to India's egg market: what the NECC rate means, how tray and peti prices are calculated, and why retail prices differ from wholesale.",
      path: "/guides",
      schema: breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "Guides", href: "/guides" },
      ]),
    }),
  component: GuidesIndexPage,
});

function GuidesIndexPage() {
  return (
    <Section>
      <Container>
        <Breadcrumbs items={[{ name: "Guides", href: "/guides" }]} />
        <SectionHeading
          className="mt-5"
          as="h1"
          eyebrow="Guides"
          title="Understand the egg rate"
          description="Short, practical explainers on how egg prices in India are declared, packed and sold."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Card key={guide.slug} className="border-border/70">
              <CardContent className="flex h-full flex-col p-5">
                <h2 className="font-display text-lg font-semibold leading-snug">
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="hover:text-primary"
                  >
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </p>
                <p className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{guide.readMinutes} min read</span>
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    Read guide <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Ready to do the maths?{" "}
          <Link to="/egg-price-calculator" className="font-medium text-primary hover:underline">
            Open the egg price calculator
          </Link>{" "}
          or check{" "}
          <Link to="/" className="font-medium text-primary hover:underline">
            today's rate
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
