import { createFileRoute, Link } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section } from "@/components/common/section";
import { breadcrumbSchema, buildSeo, organizationSchema } from "@/utils/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildSeo({
      title: "About EggRateToday — Our Story | Daily NECC Egg Rates for 295 Indian Cities",
      description:
        "The story behind EggRateToday: one free, simple place to check today's egg rate in 295 Indian cities — per egg, dozen, tray and peti — updated daily from NECC, in English and Hindi.",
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

const SECTIONS: { heading: string; body: string[]; list?: string[] }[] = [
  {
    heading: "Welcome to EggRateToday",
    body: [
      "Hello, and welcome! EggRateToday is a small, free website with one simple job: to tell you what an egg costs today in your city. No confusion, no phone calls to three different shops, no guessing. Just open the site, find your city, and see today's rate — per egg, per dozen, per tray and per peti.",
      "This page is our story: why this site exists, how it works, and the promise we make to everyone who uses it.",
    ],
  },
  {
    heading: "Our Story",
    body: [
      "It started with a very ordinary problem. Egg prices in India change almost every day — up in winter, down in summer, sometimes different from one week to the next. But if you simply wanted to know today's correct rate, there was no easy answer. The shopkeeper said one price, the mandi said another, and a neighbour would swear he bought eggs cheaper yesterday. Everyone had a number, and nobody knew which one was right.",
      "The official rate does exist. NECC, the National Egg Co-ordination Committee, declares a suggested egg rate every day for centres across India. But finding it was hard work: the information was scattered, difficult to read on a phone, and written for traders, not for a family buying a dozen eggs or a small shop owner buying a tray. And even when you found the per-egg rate, the real questions were still unanswered — what should a dozen cost? A tray of 30? A full peti of 210? The maths confused almost everyone, and in that confusion, people quietly lost money: families overpaid at the counter, small sellers priced too low or too high, and farmers had no simple way to check what their eggs should fetch.",
      "So we searched for one clean, simple place that showed today's rate, city by city, in plain language. We could not find it. The pages we found were outdated, copied from each other, full of old rates, or so cluttered that the actual price was the hardest thing to see. That is when we decided: if this simple thing does not exist, we will build it ourselves — free for everyone, and easy enough for anyone to use.",
      "It was not quick, and it was not easy. We learned slowly, piece by piece, mostly in the evenings and at night after the day's other work was done. How NECC declares its rates. How a centre's rate connects to nearby cities. How to update hundreds of cities automatically every morning so yesterday's rate is never shown as today's. Many small things broke along the way, and each one taught us something. But slowly, the site became what we had imagined at the start.",
      "Today, EggRateToday shows the daily egg rate for 295 cities across every Indian state and union territory, updated automatically every morning from the NECC declaration, with dozen, tray and peti prices calculated for you, full price history, and pages in Hindi as well as English. The best part is not the technology. It is the simple moment when someone checks the rate before buying, knows the fair price, and does not get overcharged. That one small moment is why this site exists.",
    ],
  },
  {
    heading: "What We Do",
    body: ["Using EggRateToday takes less than a minute:"],
    list: [
      "Open the site and find your city — 295 cities across India, or browse by state.",
      "See today's rate per egg, with the change since yesterday, so you know if prices are rising or falling.",
      "Check the ready-made prices for a dozen, a tray (30 eggs), 100 eggs and a peti (210 eggs) — no maths needed.",
      "Look at the last 7 and 30 days to understand the trend before you buy in bulk or fix a selling price.",
      "Read everything in English or in Hindi, whichever is easier for you.",
    ],
  },
  {
    heading: "Why People Use Us",
    body: [],
    list: [
      "100% free to check rates — no payment, ever, for seeing today's price.",
      "No login needed. Open the page, see the rate, done.",
      "Updated daily, automatically, from the NECC declaration — yesterday's rate is never relabelled as today's.",
      "Hindi and English both, because a rate is only useful if you can read it comfortably.",
      "Fast and simple on any phone, even on a slow connection.",
      "Honest labels: every page shows when it was last updated and where the rate came from, and estimated figures are clearly marked.",
    ],
  },
  {
    heading: "More Than Just Rates",
    body: [
      "A daily rate is the heart of the site, but over time we added the tools people kept asking for. The egg price calculator works out the cost of any quantity at today's rate in your city. Price history pages show how rates moved over weeks and months, with monthly averages. Our guides explain things like what the NECC rate really means and how tray and peti pricing works, and the blog answers everyday questions — why egg prices rise in winter, how to store eggs at home, desi egg versus farm egg, and more. You can also sign up for a free email price alert for your city, so the rate comes to you instead of you coming to it.",
    ],
  },
  {
    heading: "Our Promise to You",
    body: [
      "Checking today's egg rate on EggRateToday will always be free. We will always show our source clearly — the NECC suggested rate — and we will always be honest about what it means: NECC rates are suggestive, not mandatory, so the price in your local market or neighbourhood shop may differ a little depending on stock, transport and margin. We would rather tell you that clearly than pretend one number fits every shop in India.",
      "And we will keep the site simple. No clutter standing between you and the rate. That was the whole idea on the first day, and it is still the idea today.",
    ],
  },
  {
    heading: "Thank You",
    body: [
      "Thank you for visiting, and for trusting us with something as everyday — and as important — as the price of an egg. Whether you are a family buying a dozen, a shopkeeper fixing tomorrow's price, a farmer checking the market, or a trader buying petis, this site was built for you.",
      "If you spot a wrong rate, want your city added, or have an idea to make the site better, write to us at support@egg-rate.today. We read every message, and many of the best improvements on this site began as a suggestion from a visitor like you.",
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
            {section.list && (
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
            )}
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
            <Link to="/blog" className="font-medium text-primary hover:underline">
              Blog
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
