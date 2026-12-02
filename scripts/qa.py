#!/usr/bin/env python3
"""QA for Lucky Locks rebuild (www.locksmithpeckham.co.uk).
Data-driven: derives the page set from out/ + sitemap.xml, then checks
titles 50-60 / metas 140-155 (decoded), uniqueness, canonicals, FAQ
byte-match, placeholders, claim sweep, tel/wa.me/forms, shingles (20-word),
sitemap/llms counts, CSS utilities, reviews verbatim.
Usage: python3 scripts/qa.py [project-dir]
Exit 0 = all pass, 1 = failures.
"""
import json
import os
import re
import sys
import unicodedata
from html import unescape
from html.parser import HTMLParser

PROJ = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/workspace/lucky-locks")
OUT = os.path.join(PROJ, "out")
WS = os.path.expanduser("~/workspace")
DOMAIN = "https://www.locksmithpeckham.co.uk"
PHONE = "07984 547185"
TEL = "+447984547185"

fails, passes = [], []

def check(name, ok, detail=""):
    (passes if ok else fails).append(f"{name}" + (f" — {detail}" if detail and not ok else ""))

def norm_text(s):
    s = unescape(s)
    s = unicodedata.normalize("NFKC", s)
    return re.sub(r"\s+", " ", s).strip()

def visible_text(html):
    html = re.sub(r"<script[\s\S]*?</script>", " ", html)
    html = re.sub(r"<style[\s\S]*?</style>", " ", html)
    html = re.sub(r"<[^>]+>", " ", html)
    return norm_text(html)

def shingles(text, n=20):
    toks = re.findall(r"[a-z0-9'’]+", text.lower())
    return {" ".join(toks[i:i+n]) for i in range(len(toks)-n+1)}

def page_paths():
    """All built pages: every index.html under out/, as URL paths."""
    paths = []
    for root, _, files in os.walk(OUT):
        if "index.html" in files:
            rel = os.path.relpath(root, OUT)
            p = "/" if rel == "." else f"/{rel}/"
            if p in ("/404/", "/_not-found/"):
                continue  # Next internal 404 pages, not site pages
            paths.append(p)
    return sorted(paths)

def main():
    paths = page_paths()
    pages = {}
    for p in paths:
        fp = os.path.join(OUT, p.strip("/"), "index.html") if p != "/" else os.path.join(OUT, "index.html")
        with open(fp, encoding="utf-8") as f:
            pages[p] = f.read()
    check("51 built pages", len(pages) == 51, f"got {len(pages)}: {paths}")
    legal = {"/privacy-policy/", "/terms/"}
    indexable = [p for p in paths if p not in legal]
    check("49 indexable pages", len(indexable) == 49, f"got {len(indexable)}")

    # --- titles / metas / H1 / canonicals ---
    titles, metas, h1s = {}, {}, {}
    bad_t = bad_m = bad_h = bad_c = 0
    for path, html in pages.items():
        m = re.search(r"<title>(.*?)</title>", html, re.S)
        t = norm_text(m.group(1)) if m else ""
        titles[path] = t
        if not (50 <= len(t) <= 60):
            bad_t += 1; fails.append(f"title length {path}: {len(t)} {t!r}")
        dm = re.search(r'<meta name="description" content="([^"]*)"', html)
        d = unescape(dm.group(1)) if dm else ""
        metas[path] = d
        if not (140 <= len(d) <= 155):
            bad_m += 1; fails.append(f"meta length {path}: {len(d)} {d!r}")
        hs = [norm_text(x) for x in re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S)]
        h1s[path] = hs
        if len(hs) != 1:
            bad_h += 1; fails.append(f"h1 count {path}: {len(hs)} {hs}")
        if hs and PHONE in hs[0]:
            bad_h += 1; fails.append(f"phone in h1 {path}")
        cm = re.search(r'<link rel="canonical" href="([^"]*)"', html)
        if not cm or cm.group(1) != f"{DOMAIN}{path}":
            bad_c += 1; fails.append(f"canonical {path}: {cm.group(1) if cm else None}")
    check("titles 50-60", bad_t == 0, f"{bad_t} bad")
    check("metas 140-155", bad_m == 0, f"{bad_m} bad")
    check("h1 exactly 1/page, no phone", bad_h == 0, f"{bad_h} bad")
    check("canonicals self-referencing", bad_c == 0, f"{bad_c} bad")
    check("unique titles", len(set(titles.values())) == len(titles), f"{len(set(titles.values()))} unique of {len(titles)}")
    check("unique metas", len(set(metas.values())) == len(metas))
    check("unique h1s", len({v[0] for v in h1s.values() if v}) == len(h1s))
    check("no h1==title", all(titles[p] != (h1s[p][0] if h1s[p] else "") for p in pages))
    check("no lucky-locks.co.uk refs (old domain)", "lucky-locks.co.uk" not in "".join(pages.values()))
    check("no apex locksmithpeckham.co.uk refs (www is canonical)", not re.search(r"(?<!www\.)locksmithpeckham\.co\.uk", "".join(pages.values())))
    check("GSC meta present (www.locksmithpeckham.co.uk)", all('content="QfUn6DjJ_V8JZUYGAPDHyTPyVvzmvs5zxBdFtVjAJqY"' in h for h in pages.values()))
    check("GTM-M5D3HD7X present on every page", all("googletagmanager.com/gtm.js?id=GTM-M5D3HD7X" in h for h in pages.values()))
    check("no old GTM-5K8MTG5X / GTM-K5K2DLQS", "GTM-5K8MTG5X" not in "".join(pages.values()) and "GTM-K5K2DLQS" not in "".join(pages.values()))
    check("GSC html file present", os.path.exists(os.path.join(OUT, "googleb7d79ba7b0fa42b4.html")) and open(os.path.join(OUT, "googleb7d79ba7b0fa42b4.html")).read().strip() == "google-site-verification: googleb7d79ba7b0fa42b4.html")

    # --- FAQ byte-match ---
    total_faq = 0
    all_qs = []
    faq_bad = 0
    zero_faq = {"/services/", "/areas/", "/about/", "/contact/", "/reviews/",
                "/privacy-policy/", "/terms/"}
    for path, html in pages.items():
        vis = [(norm_text(q), norm_text(a)) for q, a in
               re.findall(r'<details class="faq-item"><summary>(.*?)</summary>\s*<p>(.*?)</p>', html, re.S)]
        ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        faq_ld = None
        for blob in ld:
            try:
                obj = json.loads(blob)
            except Exception:
                continue
            if isinstance(obj, dict) and obj.get("@type") == "FAQPage":
                faq_ld = [(norm_text(e["name"]), norm_text(e["acceptedAnswer"]["text"])) for e in obj["mainEntity"]]
        if path in zero_faq:
            if vis or faq_ld is not None:
                faq_bad += 1; fails.append(f"zero-faq page carries faq {path}")
            continue
        total_faq += len(vis)
        if faq_ld is None:
            faq_bad += 1; fails.append(f"no FAQPage JSON-LD {path}")
        elif faq_ld != vis:
            faq_bad += 1; fails.append(f"faq byte-match fail {path}")
        for q, a in vis:
            all_qs.append(q)
            w = len(a.split())
            if not (30 <= w <= 70):
                faq_bad += 1; fails.append(f"faq answer length {path} ({w}w): {q[:60]}")
    check("faq byte-match/counts/word-length", faq_bad == 0, f"{faq_bad} issues")
    check("faq questions unique", len(set(all_qs)) == len(all_qs), f"{len(set(all_qs))} unique of {len(all_qs)}")
    print(f"INFO: total FAQs {total_faq}")

    # --- links / orphans ---
    live = {p.strip("/") for p in paths}
    def href_to_path(h):
        if h.startswith(DOMAIN + "/"):
            h = h[len(DOMAIN):]
        if not h.startswith("/"):
            return None
        return h.split("#")[0].split("?")[0].strip("/")
    inlinks = {p: 0 for p in live}
    broken = []
    for path, html in pages.items():
        for href in re.findall(r'href="([^"]+)"', html):
            if href.startswith("/_next/") or re.search(r"\.(png|ico|svg|css|js|webmanifest|txt|xml)$", href.split("#")[0].split("?")[0]):
                fp = os.path.join(OUT, href.split("#")[0].split("?")[0].lstrip("/"))
                if not os.path.exists(fp):
                    broken.append(f"{path} -> {href} (asset missing)")
                continue
            t = href_to_path(href)
            if t is None:
                continue
            if t in live:
                inlinks[t] += 1
            else:
                broken.append(f"{path} -> {href}")
    check("0 broken internal links", not broken, "; ".join(broken[:5]))
    orphans = [p for p, n in inlinks.items() if n < 2 and p != ""]
    check("0 orphans (>=2 inlinks)", not orphans, f"{orphans}")
    home_links = {href_to_path(h) for h in re.findall(r'href="([^"]+)"', pages["/"]) if href_to_path(h) is not None}
    check("homepage links all 49 indexable", len(home_links & {p.strip('/') for p in indexable if p != '/'}) >= 48,
          f"got {len(home_links & {p.strip('/') for p in indexable if p != '/'})} of 48")

    # --- sitemap / llms / robots ---
    sm = open(os.path.join(OUT, "sitemap.xml")).read()
    sm_urls = re.findall(r"<loc>([^<]+)</loc>", sm)
    check("sitemap 49 urls", len(sm_urls) == 49, f"got {len(sm_urls)}")
    check("sitemap == indexable canonicals", set(sm_urls) == {f"{DOMAIN}{p}" for p in indexable})
    for f in ["llms.txt", "llms-full.txt"]:
        fp = os.path.join(OUT, f)
        if os.path.exists(fp):
            urls = {u.rstrip("/") + "/" for u in re.findall(r"https://www\.locksmithpeckham\.co\.uk/[^\s\"')]*", open(fp).read())}
            urls = {u if u.endswith("//") is False else u for u in urls}
            page_urls = {u for u in urls if u == f"{DOMAIN}/" or u in {f"{DOMAIN}{p}" for p in paths}}
            check(f"{f} 51 urls", len(page_urls) == 51, f"got {len(page_urls)}")
        else:
            check(f"{f} exists", False, "missing — run gen-llms + rebuild")
    rb = open(os.path.join(OUT, "robots.txt")).read()
    check("robots sitemap ref", "sitemap.xml" in rb)
    check("no cookie-policy page", not os.path.exists(os.path.join(OUT, "cookie-policy")))
    check("no blog pages", not os.path.exists(os.path.join(OUT, "blog")))

    # --- favicon / css / og ---
    check("favicon link tags 51/51", sum(1 for h in pages.values() if 'rel="icon"' in h) == 51)
    css = ""
    for root, _, files in os.walk(os.path.join(OUT, "_next", "static")):
        for f in files:
            if f.endswith(".css"):
                css += open(os.path.join(root, f), errors="ignore").read()
    check("built css has tailwind utilities", ".bg-" in css and ".flex" in css and len(css) > 5000, f"css {len(css)} chars")
    check("og image exists", os.path.exists(os.path.join(OUT, "og-image.png")))
    check("og meta 51/51", sum(1 for h in pages.values() if 'property="og:image"' in h and "/og-image.png" in h) == 51)
    check("hero image exists", os.path.exists(os.path.join(OUT, "hero-locksmith.webp")))
    check("hero on home only", sum(1 for h in pages.values() if 'class="hero' in h) == 1 and 'class="hero' in pages.get("/", ""))

    # --- tel / wa.me / forms ---
    all_html = "".join(pages.values())
    tel_links = re.findall(r'href="tel:([^"]+)"', all_html)
    check("tel: all +447984547185", tel_links and all(t == TEL for t in tel_links), f"{len(tel_links)} tel links, bad: {sorted(set(t for t in tel_links if t != TEL))[:3]}")
    check("no wa.me links", "wa.me" not in all_html)
    # --- images: every <img> has alt text and the file exists ---
    img_bad = []
    for path, html in pages.items():
        for m in re.finditer(r'<img[^>]*>', html):
            tag = m.group(0)
            am = re.search(r'alt="([^"]*)"', tag)
            sm = re.search(r'src="([^"]+)"', tag)
            if not am or not am.group(1).strip():
                img_bad.append(f"{path}: img without alt")
            if sm and sm.group(1).startswith("/") and not os.path.exists(os.path.join(OUT, sm.group(1).lstrip("/"))):
                img_bad.append(f"{path}: missing file {sm.group(1)}")
    check("all imgs have alt + file exists", not img_bad, "; ".join(img_bad[:3]))
    check("no <form>", "<form" not in all_html.lower())
    check("no whatsapp", "whatsapp" not in visible_text(all_html).lower())

    # --- claim + placeholder sweep (visible text; review blockquotes stripped
    # for £/time words — customer words, never site claims) ---
    def no_reviews_visible(h):
        h = re.sub(r'<blockquote class="review">[\s\S]*?</blockquote>', " ", h)
        return visible_text(h)
    all_vis = " ".join(visible_text(h) for h in pages.values())
    no_rev_vis = " ".join(no_reviews_visible(h) for h in pages.values())
    bans = [
        ("£ figures", r"£", no_rev_vis),
        ("placeholder brackets", r"\[(CONFIRM|INSERT|ADD|TODO|PLACEHOLDER|VERIFY)[^\]]*\]", all_html),
        ("TODO/PLACEHOLDER words", r"\bTODO\b|\bPLACEHOLDER\b", all_html),
        ("dbs", r"\bdbs\b", all_vis.lower()),
        ("fully insured / insurance", r"fully insured|\binsured\b", all_vis.lower()),
        ("ukla / mla / accreditation", r"\bukla\b|\bmla\b|accredit", all_vis.lower()),
        ("guarantee(d)", r"guarante", all_vis.lower()),
        ("65 glengall rd / se15 6ru", r"glengall|se15 6ru", all_vis.lower()),
        ("car locksmith / car key / key fob / automotive", r"\bcar (locksmith|key|lockout)\b|key fob|automotive", all_vis.lower()),
        ("cheapest / fastest / guaranteed", r"cheapest|fastest|guaranteed", all_vis.lower()),
        ("response times", r"within (the hour|\d+ ?min)|arrives in|same[- ]day|response time", no_rev_vis.lower()),
        ("quickly / quick (excl. reviews)", r"\bquickly\b|\bquick\b", no_rev_vis.lower()),
        ("how long does", r"how long does", all_vis.lower()),
        ("free quote / free call-out / no hidden fees", r"free quote|free call-out|no hidden fees|no call-out fee", all_vis.lower()),
        ("door repair (gated)", r"door repair", all_vis.lower()),
        ("sibling brands", r"brixton locksmith|locksmith brixton|lockstar", all_vis.lower()),
        ("luckylocks.co.uk (hair brand domain)", r"luckylocks\.co\.uk", all_html.lower()),
        ("facebook", r"facebook", all_vis.lower()),
        ("undefined metadata", r"verification[^<]{0,40}undefined", all_html),
        ("lucky-locks.co.uk (old domain)", r"lucky-locks\.co\.uk", all_html),
    ]
    for name, pat, hay in bans:
        n = len(re.findall(pat, hay))
        check(f"banned: {name} = 0", n == 0, f"got {n}")
    # gate: no pages for conditional areas (hub may mention them as "call and ask" only)
    check("no lewisham/se9/beckton pages", not ({"/areas/lewisham/", "/areas/beckton/", "/areas/se9/"} & set(pages)))

    # --- reviews verbatim ---
    rev_src = open(os.path.join(WS, "locksmith-peckham", "reviews-real.md")).read()
    rev_texts = re.findall(r'^"([^"]+)"', rev_src, re.M)
    rev_vis = visible_text(pages["/reviews/"])
    missing = [t for t in rev_texts if norm_text(t) not in rev_vis]
    check("24 reviews verbatim on /reviews/", len(rev_texts) == 24 and not missing, f"missing {len(missing)}")
    check("aggregateRating 5.0/24 home+reviews", '"ratingValue":"5.0"' in pages["/"] and '"ratingValue":"5.0"' in pages["/reviews/"])
    check("no geo in schema", '"geo"' not in all_html)
    check("no hasMap", "hasMap" not in all_html)
    check("no priceRange", "priceRange" not in all_html)
    check("no AutomotiveBusiness", "AutomotiveBusiness" not in all_html)
    check("no HowTo", "HowTo" not in all_html)
    check("disambiguation line present (home/about/footer)", all_vis.lower().count("not related to lucky locks hair sparkles") >= 3)

    # --- shingles: within-site, article body only ---
    def page_body(h):
        m = re.search(r"<article[\s\S]*?</article>", h)
        h = m.group(0) if m else h
        h = re.sub(r'<ul class="trust-strip"[^>]*>[\s\S]*?</ul>', " ", h)
        h = re.sub(r'<ul class="mt-4 grid[^>]*>[\s\S]*?</ul>', " ", h)
        h = re.sub(r'<section>\s*<h2>Related pages</h2>[\s\S]*?</section>', " ", h)
        h = re.sub(r'<blockquote class="review">[\s\S]*?</blockquote>', " ", h)
        h = re.sub(r'<div class="cta-row">[\s\S]*?</div>', " ", h)
        def repl_p(m):
            inner = m.group(1)
            no_links = re.sub(r"<a[^>]*>.*?</a>", "", inner, flags=re.S)
            if re.sub(r"[·\s]", "", re.sub(r"<[^>]+>", "", no_links)) == "":
                return " "
            return m.group(0)
        h = re.sub(r"<p>(.*?)</p>", repl_p, h, flags=re.S)
        return visible_text(h)
    own = {p: shingles(page_body(h)) for p, h in pages.items()}
    shared = []
    plist = list(own)
    for i in range(len(plist)):
        for j in range(i+1, len(plist)):
            inter = own[plist[i]] & own[plist[j]]
            inter = {s for s in inter if "call 999 first" not in s and "07984 547185" not in s}
            if inter:
                shared.append((plist[i], plist[j], sorted(inter)[:2]))
    check("shingles within-site 0 (20-word)", not shared, f"{shared[:3]}")

    print(f"\nPASS {len(passes)}  FAIL {len(fails)}")
    for f in fails:
        print("FAIL:", f)
    return 1 if fails else 0

if __name__ == "__main__":
    sys.exit(main())
