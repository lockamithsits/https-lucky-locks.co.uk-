export const SITE = {
  name: "Lucky Locks",
  domain: "https://www.locksmithpeckham.co.uk",
  phoneDisplay: "07984 547185",
  phoneHref: "tel:+447984547185",
  phoneIntl: "+447984547185",
  email: "luckylocks914@gmail.com",
  // No street address is published: Lucky Locks is a mobile, service-area
  // locksmith. The Yell listing's 65 Glengall Rd address is UNCONFIRMED.
  hours: "Open 24 hours",
  tagline:
    "Your trusted local locksmith in Southwark, SE15 and South London. Locksmith since 2020, serving residential homeowners.",
  summary:
    "Lucky Locks is a locksmith and security company serving London, Croydon and South London since 2020 — not related to Lucky Locks hair sparkles. A 24-hour emergency locksmith for homes across Peckham, Southwark and South London. Call 07984 547185.",
  areaLong: "Peckham, Southwark, London SE15",
} as const;

// NOTE: canonical domain moved 2026-12-02 from lucky-locks.co.uk to
// www.locksmithpeckham.co.uk on the owner's word. The live GSC verification
// meta (QfUn6DjJ_V8JZUYGAPDHyTPyVvzmvs5zxBdFtVjAJqY, verification file
// googleb7d79ba7b0fa42b4.html) and GTM container (GTM-M5D3HD7X) are the
// Peckham property's values (owner-supplied, previously v1's) and live in
// src/app/layout.tsx. The retired lucky-locks.co.uk values (GSC meta
// k-FtyncRN_VwdCH8duXek_qIbDl-gwnFfnoO3e-I_68, GTM-5K8MTG5X,
// GTM-K5K2DLQS) must NOT be reintroduced. These constants are unused; do not
// reintroduce values here.
export const GSC_META: string | null = null;
export const GTM_ID: string | null = null;

export const GBP_SHARE_URL = "https://share.google/nJyhxhXTWh4zHPGd0";
export const INSTAGRAM_URL = "https://www.instagram.com/luckylock5/";
export const YELL_URL = "https://www.yell.com/biz/lucky-locks-london-9918397/";
export const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9940.179520516998!2d-0.07829347622299597!3d51.475690498895084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487603a73f4ac34d%3A0x6521ffcc0ddf0328!2sPeckham%2C%20London%2C%20UK!5e0!3m2!1sen!2s!4v1794210311048!5m2!1sen!2s";
