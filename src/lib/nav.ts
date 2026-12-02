import type { LinkItem } from "./page-data";

export type ServiceEntry = {
  slug: string;
  name: string;
  menu: string;
  footer: string;
  home: string;
  hub: string;
};

export const SERVICES: ServiceEntry[] = [
  { slug: "emergency-locksmith-peckham", name: "Emergency Locksmith", menu: "Emergency Locksmith", footer: "Emergency locksmith", home: "Emergency locksmith in Peckham", hub: "Emergency locksmith" },
  { slug: "locked-out-peckham", name: "Locked Out", menu: "Locked Out", footer: "Locked out help", home: "Locked out in Peckham", hub: "Locked out" },
  { slug: "lock-change-peckham", name: "Lock Change", menu: "Lock Change", footer: "Lock change", home: "Lock change in Peckham", hub: "Lock change" },
  { slug: "lock-replacement-peckham", name: "Lock Replacement", menu: "Lock Replacement", footer: "Lock replacement", home: "Lock replacement in Peckham", hub: "Lock replacement" },
  { slug: "lock-repair-peckham", name: "Lock Repair", menu: "Lock Repair", footer: "Lock repair", home: "Lock repair in Peckham", hub: "Lock repair" },
  { slug: "upvc-door-lock-repair-peckham", name: "UPVC Door Lock Repair", menu: "UPVC Door Lock Repair", footer: "UPVC door lock repair", home: "UPVC door lock repair", hub: "UPVC door lock repair" },
  { slug: "bs3621-locks-peckham", name: "BS3621 Locks", menu: "BS3621 Locks", footer: "BS3621 lock upgrade", home: "BS3621 lock upgrade", hub: "BS3621 locks" },
  { slug: "smart-lock-installation-peckham", name: "Smart Lock Installation", menu: "Smart Lock Installation", footer: "Smart lock fitting", home: "Smart lock installation", hub: "Smart lock installation" },
  { slug: "key-cutting-peckham", name: "Key Cutting", menu: "Key Cutting", footer: "Key cutting", home: "Key cutting in Peckham", hub: "Key cutting" },
  { slug: "key-safe-installation-peckham", name: "Key Safe Installation", menu: "Key Safe Installation", footer: "Key safe fitting", home: "Key safe installation", hub: "Key safe installation" },
  { slug: "window-locks-peckham", name: "Window Locks", menu: "Window Locks", footer: "Window locks", home: "Window locks in Peckham", hub: "Window locks" },
  { slug: "burglary-repair-peckham", name: "Burglary Repair", menu: "Burglary Repair", footer: "Burglary repair", home: "Burglary repair", hub: "Burglary repair" },
  { slug: "safe-opening-peckham", name: "Safe Opening", menu: "Safe Opening", footer: "Safe opening", home: "Safe opening", hub: "Safe opening" },
  { slug: "landlord-locksmith-peckham", name: "Landlord Locksmith", menu: "Landlord Locksmith", footer: "Landlord locksmith", home: "Landlord locksmith", hub: "Landlord locksmith" },
  { slug: "commercial-locksmith-peckham", name: "Commercial Locksmith", menu: "Commercial Locksmith", footer: "Commercial locksmith", home: "Commercial locksmith", hub: "Commercial locksmith" },
  { slug: "security-system-installation-peckham", name: "Security System Installation", menu: "Security System Installation", footer: "Security systems", home: "Security system installation", hub: "Security system installation" },
];

export type AreaEntry = {
  slug: string;
  name: string;
  district: string;
  districts: string;
};

export const AREAS: AreaEntry[] = [
  { slug: "peckham", name: "Peckham", district: "SE15", districts: "SE15" },
  { slug: "peckham-rye", name: "Peckham Rye", district: "SE15", districts: "SE15, SE22" },
  { slug: "nunhead", name: "Nunhead", district: "SE15", districts: "SE15" },
  { slug: "camberwell", name: "Camberwell", district: "SE5", districts: "SE5" },
  { slug: "east-dulwich", name: "East Dulwich", district: "SE22", districts: "SE22" },
  { slug: "new-cross", name: "New Cross", district: "SE14", districts: "SE14" },
  { slug: "old-kent-road", name: "Old Kent Road", district: "SE15", districts: "SE1, SE15, SE14" },
  { slug: "walworth", name: "Walworth", district: "SE17", districts: "SE17" },
  { slug: "bermondsey", name: "Bermondsey", district: "SE16", districts: "SE1, SE16" },
  { slug: "elephant-and-castle", name: "Elephant & Castle", district: "SE1", districts: "SE1, SE17" },
];

export const serviceHref = (slug: string) => `/${slug}/`;
export const areaHref = (slug: string) => `/areas/${slug}/`;

export const MENU_SERVICES: LinkItem[] = SERVICES.map((s) => ({
  href: serviceHref(s.slug),
  anchor: s.menu,
}));
export const FOOTER_SERVICES: LinkItem[] = SERVICES.map((s) => ({
  href: serviceHref(s.slug),
  anchor: s.footer,
}));
export const HOME_SERVICES: LinkItem[] = SERVICES.map((s) => ({
  href: serviceHref(s.slug),
  anchor: s.home,
}));
export const HUB_SERVICES: LinkItem[] = SERVICES.map((s) => ({
  href: serviceHref(s.slug),
  anchor: s.hub,
}));
export const MENU_AREAS: LinkItem[] = AREAS.map((a) => ({
  href: areaHref(a.slug),
  anchor: a.name,
}));
export const FOOTER_AREAS: LinkItem[] = AREAS.map((a) => ({
  href: areaHref(a.slug),
  anchor: `Locksmith in ${a.name}`,
}));
export const HOME_AREAS: LinkItem[] = AREAS.map((a) => ({
  href: areaHref(a.slug),
  anchor: `Locksmith in ${a.name}`,
}));
export const HUB_AREAS: LinkItem[] = AREAS.map((a) => ({
  href: areaHref(a.slug),
  anchor: `${a.name} locksmith`,
}));

/** Tier-2 areas — hub plain text only, never links. */
export const TIER2_AREAS = [
  "Brixton",
  "Herne Hill",
  "Dulwich",
  "Honor Oak",
  "Forest Hill",
  "Brockley",
  "Deptford",
  "Lewisham",
  "Catford",
  "Surrey Quays",
  "Rotherhithe",
  "Loughborough Junction",
  "Denmark Hill",
  "Goose Green",
];
