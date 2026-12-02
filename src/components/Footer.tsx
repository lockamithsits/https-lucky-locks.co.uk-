import Link from "next/link";
import { SITE, GBP_SHARE_URL, INSTAGRAM_URL, YELL_URL } from "@/lib/site";
import { FOOTER_SERVICES, FOOTER_AREAS } from "@/lib/nav";

const COMPANY = [
  { href: "/about/", anchor: "About Lucky Locks" },
  { href: "/contact/", anchor: "Contact Lucky Locks" },
  { href: "/reviews/", anchor: "Reviews of Lucky Locks" },
  { href: "/faq/", anchor: "Frequently asked questions" },
  { href: "/prices/", anchor: "What affects locksmith prices" },
  { href: "/locksmith-call-out-fee/", anchor: "Locksmith call-out fee" },
  { href: "/guides/", anchor: "Locksmith guides" },
  { href: "/privacy-policy/", anchor: "Privacy Policy" },
  { href: "/terms/", anchor: "Terms and Conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0b2138] text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <h2 className="text-base font-bold text-white">Services</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <Link href="/services/" className="inline-block min-h-[44px] py-2 text-[15px] text-amber-300 hover:underline">
                All locksmith services
              </Link>
            </li>
            {FOOTER_SERVICES.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="inline-block min-h-[44px] py-2 text-[15px] hover:underline">
                  {it.anchor}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Areas</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <Link href="/areas/" className="inline-block min-h-[44px] py-2 text-[15px] text-amber-300 hover:underline">
                Areas we cover
              </Link>
            </li>
            {FOOTER_AREAS.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="inline-block min-h-[44px] py-2 text-[15px] hover:underline">
                  {it.anchor}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Company</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <Link href="/" className="inline-block min-h-[44px] py-2 text-[15px] hover:underline">
                Home
              </Link>
            </li>
            {COMPANY.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="inline-block min-h-[44px] py-2 text-[15px] hover:underline">
                  {it.anchor}
                </Link>
              </li>
            ))}
            <li>
              <a href="/llms.txt" className="inline-block min-h-[44px] py-2 text-[15px] hover:underline">
                For AI assistants: llms.txt
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Lucky Locks</h2>
          <p className="mt-3 text-[15px] leading-relaxed">
            Mobile locksmith — Peckham, Southwark, London SE15
            <br />
            Phone:{" "}
            <a href={SITE.phoneHref} data-cta-location="footer" className="font-bold text-white hover:underline">
              07984 547185
            </a>
            <br />
            Open 24 hours
            <br />
            <a href={`mailto:${SITE.email}`} className="hover:underline">
              {SITE.email}
            </a>
            <br />
            No street address is published — the locksmith comes to you.
          </p>
          <ul className="mt-4 space-y-1 text-[15px]">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="inline-block min-h-[44px] py-2 hover:underline">
                Instagram — @luckylock5
              </a>
            </li>
            <li>
              <a href={YELL_URL} target="_blank" rel="noopener" className="inline-block min-h-[44px] py-2 hover:underline">
                Yell — Lucky Locks, London
              </a>
            </li>
            <li>
              <a href={GBP_SHARE_URL} target="_blank" rel="noopener" className="inline-block min-h-[44px] py-2 hover:underline">
                Review us on Google
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm sm:px-6">
          <p>© 2026 Lucky Locks. Locksmith in Peckham, Southwark, London SE15.</p>
          <p className="mt-2">
            Lucky Locks is a locksmith and security company serving London, Croydon and South London since 2020 — not
            related to Lucky Locks hair sparkles.
          </p>
          <p className="mt-2">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
