import type { PageData } from "./page-data";
import { SITE, GBP_SHARE_URL, INSTAGRAM_URL, YELL_URL } from "./site";
import { SERVICES } from "./nav";

const LOCKSMITH_ID = `${SITE.domain}/#locksmith`;

export function locksmithNode() {
  return {
    "@context": "https://schema.org",
    "@type": "Locksmith",
    "@id": LOCKSMITH_ID,
    name: "Lucky Locks",
    url: `${SITE.domain}/`,
    logo: `${SITE.domain}/logo.png`,
    image: `${SITE.domain}/logo.png`,
    telephone: SITE.phoneIntl,
    email: SITE.email,
    description: SITE.summary,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "City", name: "London" },
      { "@type": "City", name: "Croydon" },
      { "@type": "Place", name: "Peckham" },
      { "@type": "Place", name: "SE15" },
      { "@type": "Place", name: "Nunhead" },
      { "@type": "Place", name: "Camberwell" },
      { "@type": "Place", name: "Denmark Hill" },
      { "@type": "Place", name: "Southwark" },
      { "@type": "Place", name: "Bermondsey" },
      { "@type": "Place", name: "Walworth" },
      { "@type": "Place", name: "Elephant & Castle" },
      { "@type": "Place", name: "Surrey Quays" },
      { "@type": "Place", name: "Rotherhithe" },
      { "@type": "AdministrativeArea", name: "London Borough of Southwark" },
    ],
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "24" },
    sameAs: [INSTAGRAM_URL, YELL_URL, GBP_SHARE_URL],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Locksmith services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${s.name} Peckham` },
      })),
    },
  };
}

export function faqNode(page: PageData) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbNode(page: PageData) {
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` },
    ...page.crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: c.anchor,
      item: `${SITE.domain}${c.href}`,
    })),
  ];
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items };
}

export function serviceNode(page: PageData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.serviceName ?? page.areaName ?? page.h1,
    description: page.intro[0],
    areaServed: {
      "@type": "City",
      name: page.areaName
        ? `${page.areaName}, Peckham, Southwark, London`
        : "Peckham, Southwark, London SE15",
    },
    provider: { "@id": LOCKSMITH_ID },
  };
}

export function webPageNode(page: PageData, type: string, extra?: Record<string, unknown>) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: page.h1,
    url: `${SITE.domain}${page.path}`,
    description: page.meta,
    ...(extra ?? {}),
  };
}
