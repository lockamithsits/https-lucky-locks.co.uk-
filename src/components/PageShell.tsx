import Link from "next/link";
import type { PageData } from "@/lib/page-data";
import { SITE, MAP_EMBED_SRC } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";
import { faqNode, breadcrumbNode, serviceNode, locksmithNode, webPageNode } from "@/lib/schema";

function JsonLd({ value }: { value: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(value) }}
    />
  );
}

const TRUST_CHIPS = [
  "Open 24 hours",
  "Mobile locksmith — we come to you",
  "Peckham, Southwark, London SE15",
  "Call 07984 547185",
  "Locksmith since 2020",
  "5.0★ / 24 Google reviews",
];

export function PageShell({ page }: { page: PageData }) {
  const isHome = page.kind === "home";
  const showTrust = isHome || page.kind === "service";
  const heroBody = (
    <>
      <h1>{page.h1}</h1>
      {page.intro.map((p, i) => (
        <p key={i} className={i === 0 ? "lead" : undefined}>
          {p}
        </p>
      ))}
      {showTrust && (
        <ul className="trust-strip" aria-label="Key facts">
          {TRUST_CHIPS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
    </>
  );
  return (
    <article className="prose-article">
      {!isHome && page.crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <ol className="flex flex-wrap gap-1">
            <li>
              <Link href="/">Home</Link>
            </li>
            {page.crumbs.map((c) => (
              <li key={c.href}>
                <span aria-hidden="true"> › </span>
                <Link href={c.href}>{c.anchor}</Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {isHome ? (
        <section className="hero -mx-4 sm:-mx-6" aria-label="Introduction">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">{heroBody}</div>
        </section>
      ) : (
        heroBody
      )}
      {page.image && (
        <figure className="page-image">
          <img
            src={page.image.src}
            alt={page.image.alt}
            width={page.image.width}
            height={page.image.height}
            loading="lazy"
            decoding="async"
          />
        </figure>
      )}
      {page.sections.map((s) => (
        <section key={s.h}>
          <h2 id={s.id}>{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
          {s.links && s.links.length > 0 && (
            <p>
              {s.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " · " : ""}
                  <Link href={l.href}>{l.anchor}</Link>
                </span>
              ))}
            </p>
          )}
        </section>
      ))}
      {page.linkGrid && page.linkGrid.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {page.linkGrid.map((l) => (
            <li key={l.href} className="rounded-lg border border-slate-200 bg-white">
              <Link href={l.href} className="block min-h-[44px] px-4 py-3 font-semibold text-[#0b2138]">
                {l.anchor}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {page.reviewTeaser && page.reviewTeaser.length > 0 && (
        <div>
          {page.reviewTeaser.map((idx) => {
            const r = REVIEWS[idx];
            return (
              <blockquote key={idx} className="review">
                <p>
                  <strong>★ ★ ★ ★ ★</strong>
                </p>
                <p>“{r.text}”</p>
                <p>
                  — {r.name}, {r.when}
                </p>
              </blockquote>
            );
          })}
        </div>
      )}
      {page.kind === "reviews" && (
        <div>
          {REVIEWS.map((r, i) => (
            <blockquote key={i} className="review">
              <p>
                <strong>★ ★ ★ ★ ★</strong>
              </p>
              <p>“{r.text}”</p>
              <p>
                — {r.name}, {r.when}
              </p>
              {r.reply && <p>Lucky Locks replied: “{r.reply}”</p>}
            </blockquote>
          ))}
        </div>
      )}
      {page.map && (
        <div>
          <p className="mt-4 font-semibold text-[#0b2138]">Service area: Peckham, South East London</p>
          <div className="map-frame">
            <iframe
              src={MAP_EMBED_SRC}
              title="Map of Peckham, South East London"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p>
            Lucky Locks — mobile locksmith in Peckham, South East London — phone{" "}
            <a href={SITE.phoneHref}>07984 547185</a>, open 24 hours.
          </p>
        </div>
      )}
      {page.faqs.length > 0 && (
        <section>
          <h2>Frequently asked questions</h2>
          {page.faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      )}
      {page.related.length > 0 && (
        <section>
          <h2>Related pages</h2>
          <p>
            {page.related.map((l, i) => (
              <span key={l.href}>
                {i > 0 ? " · " : ""}
                <Link href={l.href}>{l.anchor}</Link>
              </span>
            ))}
          </p>
        </section>
      )}
      <div className="cta-row">
        <a href={SITE.phoneHref} data-cta-location="final-call" className="cta-call">
          Call Lucky Locks on 07984 547185 — open 24 hours
        </a>
      </div>
      {/* JSON-LD */}
      {isHome && <JsonLd value={locksmithNode()} />}
      {isHome && <JsonLd value={webPageNode(page, "WebSite")} />}
      {page.kind === "service" || page.kind === "area" ? <JsonLd value={serviceNode(page)} /> : null}
      {page.kind === "hub" ? <JsonLd value={webPageNode(page, "CollectionPage")} /> : null}
      {page.kind === "about" ? <JsonLd value={webPageNode(page, "AboutPage")} /> : null}
      {page.kind === "contact" ? <JsonLd value={webPageNode(page, "ContactPage")} /> : null}
      {page.kind === "prices" ? <JsonLd value={webPageNode(page, "WebPage")} /> : null}
      {page.kind === "reviews" ? (
        <JsonLd
          value={webPageNode(page, "WebPage", {
            aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "24" },
          })}
        />
      ) : null}
      {page.kind === "legal" ? <JsonLd value={webPageNode(page, "WebPage")} /> : null}
      {page.kind === "guide" ? <JsonLd value={webPageNode(page, "Article")} /> : null}
      {page.kind === "faq" ? null : null}
      {!isHome && <JsonLd value={breadcrumbNode(page)} />}
      {page.faqs.length > 0 && <JsonLd value={faqNode(page)} />}
    </article>
  );
}
