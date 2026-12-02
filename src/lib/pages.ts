import type { PageData } from "./page-data";
import {
  homePage,
  servicesHub,
  areasHub,
  aboutPage,
  contactPage,
  faqPage,
  pricesPage,
  reviewsPage,
  privacyPage,
  termsPage,
} from "./content-core";
import { servicePages } from "./content-services";
import { areaPages } from "./content-areas";
import {
  newServicePages,
  newAreaPages,
  guidesHub,
  guidePages,
} from "./content-new";

export const allPages: PageData[] = [
  homePage,
  ...servicePages,
  ...newServicePages,
  servicesHub,
  areasHub,
  aboutPage,
  contactPage,
  faqPage,
  pricesPage,
  reviewsPage,
  guidesHub,
  ...guidePages,
  ...areaPages,
  ...newAreaPages,
  privacyPage,
  termsPage,
];

/** 49 indexable URLs (legal pages excluded from the sitemap). */
export const sitemapPages: PageData[] = allPages.filter((p) => p.kind !== "legal");

export const pageByPath = new Map<string, PageData>(allPages.map((p) => [p.path, p]));

export function slugToPath(slug: string[] | undefined): string {
  if (!slug || slug.length === 0) return "/";
  return `/${slug.join("/")}/`;
}
