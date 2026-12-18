import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section } from "@/components/common/section";
import { GUIDES, getGuide } from "@/lib/guides";
import { breadcrumbSchema, buildSeo, canonicalUrl, faqSchema } from "@/utils/seo";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  notFoundComponent: () => (
    <Container className="py-16 text-center">
      <h1 className="font-display text-3xl font-semibold">Guide not found</h1>
      <p className="mt-3 text-muted-foreground">
        <Link to="/guides" className="font-medium text-primary hover:underline">
          Browse all guides
        </Link>
      </p>
    </Container>
  ),
  head: ({ params, loaderData }) =>
    buildSeo({
      title: loaderData?.title ?? "Guide",
      description: loaderData?.description ?? "",
      path: `/guides/${params.slug}`,
      type: "article",
      schema: [
        breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: loaderData?.title ?? "Guide", href: `/guides/${params.slug}` },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: loaderData?.title,
          description: loaderData?.description,
          author: { "@type": "Organization", name: "EggRateToday" },
          mainEntityOfPage: canonicalUrl(`/guides/${params.slug}`),
        },
        ...(loaderData?.faqs.length ? [faqSchema(loaderData.faqs)] : []),
      ],
    }),
  component: GuidePage,
});

function GuidePage() {
  const guide = Route.useLoaderData();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <Section>
      <Container className="max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Guides", href: "/guides" },
            { name: guide.title, href: `/guides/${guide.slug}` },
          ]}
        />
        <article className="mt-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            EggRateToday guide · {guide.readMinutes} min read
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{guide.description}</p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-8">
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

          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Common questions</h2>
            {guide.faqs.map((faq) => (
              <div key={faq.id} className="mt-5">
                <h3 className="font-display text-lg font-semibold">{faq.question}</h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </section>

          <div className="mt-10 rounded-2xl border border-border/70 bg-muted/40 p-5 text-sm">
            <p className="font-medium text-foreground">Check today's numbers</p>
            <p className="mt-1 text-muted-foreground">
              <Link to="/" className="font-medium text-primary hover:underline">
                Today's egg rate in India
              </Link>{" "}
              ·{" "}
              <Link to="/egg-price-calculator" className="font-medium text-primary hover:underline">
                Egg price calculator
              </Link>{" "}
              ·{" "}
              <Link to="/hindi" className="font-medium text-primary hover:underline">
                हिंदी में अंडे का भाव
              </Link>
            </p>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold">More guides</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    to="/guides/$slug"
                    params={{ slug: other.slug }}
                    className="font-medium text-primary hover:underline"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Container>
    </Section>
  );
}
