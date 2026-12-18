import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section } from "@/components/common/section";
import { Card, CardContent } from "@/components/ui/card";
import { breadcrumbSchema, buildSeo } from "@/utils/seo";

const CONTACT_EMAIL = "support@egg-rate.today";

const TOPICS = [
  {
    title: "Rate correction",
    body: "Spotted a wrong rate for your city or market? Tell us the city, the rate you saw, the correct local rate and the date — corrections from people on the ground keep the data honest.",
    subject: "Rate correction — [city name]",
  },
  {
    title: "Add a city or market",
    body: "If your city or mandi is not covered yet, send its name, state and the local wholesale rate. We add new markets regularly and will reply once yours is live.",
    subject: "Add my city/market — [city name]",
  },
  {
    title: "Business & partnerships",
    body: "Advertising, data/API access, bulk rate feeds for your app or publication, and other partnership enquiries are welcome.",
    subject: "Business enquiry",
  },
  {
    title: "Anything else",
    body: "Feedback, a broken page, or a suggestion for a new feature — write to us and we will take a look.",
    subject: "Feedback",
  },
];

export const Route = createFileRoute("/contact")({
  head: () =>
    buildSeo({
      title: "Contact EggRateToday — Rate Corrections, City Additions & Business",
      description:
        "Contact EggRateToday for egg rate corrections, adding your city or market, advertising and data partnerships. Email support@egg-rate.today — we reply within 24–48 hours on business days.",
      path: "/contact",
      schema: breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "Contact EggRateToday", href: "/contact" },
      ]),
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ name: "Contact EggRateToday", href: "/contact" }]} />
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Contact EggRateToday
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The fastest way to reach us is email. We read every message and aim to reply within
          24–48 hours on business days.
        </p>

        <Card className="mt-8 border-border/70">
          <CardContent className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Mail className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Email us at</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all font-display text-xl font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOPICS.map((topic) => (
            <Card key={topic.title} className="border-border/70">
              <CardContent className="p-5">
                <h2 className="font-display text-lg font-semibold">{topic.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.body}</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                  className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
                >
                  Email about this →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          Looking for today's rate instead?{" "}
          <Link to="/" className="font-medium text-primary hover:underline">
            Check today's egg rate
          </Link>
          , browse{" "}
          <Link to="/cities" className="font-medium text-primary hover:underline">
            all cities
          </Link>{" "}
          or read our{" "}
          <Link to="/guides" className="font-medium text-primary hover:underline">
            egg price guides
          </Link>
          . Rates are sourced from NECC suggested rates and updated daily — see{" "}
          <Link to="/about" className="font-medium text-primary hover:underline">
            how EggRateToday works
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
