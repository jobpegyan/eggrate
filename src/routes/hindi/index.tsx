import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Container, Section, SectionHeading } from "@/components/common/section";
import { PageSkeleton } from "@/components/common/skeletons";
import { hindiCityName } from "@/lib/hindi-city-names";
import { citySlugsQuery, homepageQuery } from "@/services/public-queries";
import { breadcrumbSchema, buildSeo } from "@/utils/seo";
import { formatDateLong, formatPrice } from "@/utils/format";

export const Route = createFileRoute("/hindi/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(citySlugsQuery()),
      context.queryClient.ensureQueryData(homepageQuery()),
    ]);
  },
  pendingComponent: PageSkeleton,
  head: () =>
    buildSeo({
      title: "आज अंडे का भाव — सभी शहरों में ताज़ा NECC रेट",
      description:
        "आज भारत में अंडे का भाव: दिल्ली, मुंबई, कोलकाता समेत सभी शहरों का ताज़ा NECC रेट, दर्जन, ट्रे (30) और पेटी (210) का दाम, रोज़ सुबह अपडेट।",
      path: "/hindi",
      schema: breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "हिंदी", href: "/hindi" },
      ]),
    }),
  component: HindiIndexPage,
});

function HindiIndexPage() {
  const { data: cities } = useSuspenseQuery(citySlugsQuery());
  const { data: home } = useSuspenseQuery(homepageQuery());
  const national = home.national;

  return (
    <Section>
      <Container>
        <Breadcrumbs items={[{ name: "हिंदी", href: "/hindi" }]} />
        <SectionHeading
          className="mt-5"
          as="h1"
          eyebrow="हिंदी"
          title="आज अंडे का भाव"
          description={
            national
              ? `आज (${formatDateLong(national.effectiveDate)}) भारत में अंडे का औसत भाव ${formatPrice(national.perEgg)} प्रति अंडा है — दर्जन ${formatPrice(national.perDozen)}, ट्रे (30 अंडे) ${formatPrice(national.perTray)}, पेटी (210 अंडे) ${formatPrice(national.perPeti)}। स्रोत: NECC सुझाया गया रेट। अपने शहर का भाव नीचे देखें।`
              : "अपने शहर का आज का अंडा भाव नीचे चुनें। रेट रोज़ सुबह NECC के अनुसार अपडेट होता है।"
          }
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                to="/hindi/city/$slug"
                params={{ slug: city.slug }}
                className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                  {hindiCityName(city.slug, city.name)} में अंडे का भाव
                </span>
                <ChevronRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          English version:{" "}
          <Link to="/cities" className="font-medium text-primary hover:underline">
            Egg rate by city
          </Link>
        </p>
      </Container>
    </Section>
  );
}
