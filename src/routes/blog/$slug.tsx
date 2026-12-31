import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section } from "@/components/common/section";
import { PageSkeleton } from "@/components/common/skeletons";
import { AdSlot } from "@/components/ads/ad-slot";
import { articleQuery } from "@/services/public-queries";
import { formatDate } from "@/utils/format";
import { breadcrumbSchema, buildSeo, canonicalUrl } from "@/utils/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ context, params }) => {
    const article = await context.queryClient.ensureQueryData(articleQuery(params.slug));
    if (!article) throw notFound();
    return article;
  },
  pendingComponent: PageSkeleton,
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-muted-foreground">
      That article does not exist.
    </div>
  ),
  errorComponent: ({ error }) => (
    <div role="alert" className="mx-auto max-w-6xl px-4 py-20 text-sm">
      {error.message}
    </div>
  ),
  head: ({ params, loaderData }) =>
    buildSeo({
      title: loaderData?.metaTitle ?? loaderData?.title ?? "Article",
      description: loaderData?.metaDescription ?? loaderData?.excerpt ?? "",
      path: `/blog/${params.slug}`,
      type: "article",
      publishedAt: loaderData?.publishedAt ?? "",
      schema: [
        breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: loaderData?.title ?? "Article", href: `/blog/${params.slug}` },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: loaderData?.title,
          description: loaderData?.excerpt,
          datePublished: loaderData?.publishedAt,
          dateModified: loaderData?.updatedAt ?? loaderData?.publishedAt,
          author: { "@type": "Person", name: loaderData?.authorName ?? "EggRateToday" },
          mainEntityOfPage: canonicalUrl(`/blog/${params.slug}`),
        },
      ],
    }),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(articleQuery(slug));
  if (!data) return null;

  return (
    <Section>
      <Container className="max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog" },
            { name: data.title, href: `/blog/${data.slug}` },
          ]}
        />
        <article className="mt-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {data.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            <time dateTime={data.publishedAt}>{formatDate(data.publishedAt)}</time>
            {data.updatedAt && data.updatedAt !== data.publishedAt ? (
              <span> · Updated {formatDate(data.updatedAt)}</span>
            ) : null}
            {data.authorName ? <span> · {data.authorName}</span> : null}
            <span> · {data.readMinutes} min read</span>
          </p>
          <AdSlot position="in_content" className="my-8 px-0" minHeight={250} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            {renderContent(data.content ?? data.excerpt ?? "")}
          </div>
        </article>
      </Container>
    </Section>
  );
}

/** Minimal markdown-lite: ## / ### headings, - bullets, **bold**, [text](/path). */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link key={key} to={href as never} className="font-medium text-primary underline-offset-4 hover:underline">
            {label}
          </Link>
        );
      }
      return (
        <a key={key} href={href} className="font-medium text-primary underline-offset-4 hover:underline">
          {label}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

function renderContent(content: string): ReactNode[] {
  // DB posts may contain literal \n sequences; normalise them.
  const blocks = content.replace(/\\n/g, "\n").split(/\n{2,}/).filter((b) => b.trim());
  return blocks.map((block, index) => {
    const text = block.trim();
    if (text.startsWith("### ")) {
      return (
        <h3 key={index} className="pt-2 text-lg font-semibold text-foreground">
          {renderInline(text.slice(4), `h3-${index}`)}
        </h3>
      );
    }
    if (text.startsWith("## ")) {
      return (
        <h2 key={index} className="pt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {renderInline(text.slice(3), `h2-${index}`)}
        </h2>
      );
    }
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={index} className="list-disc space-y-2 pl-6">
          {lines.map((line, i) => (
            <li key={i}>{renderInline(line.slice(2), `li-${index}-${i}`)}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{renderInline(lines.join(" "), `p-${index}`)}</p>;
  });
}
