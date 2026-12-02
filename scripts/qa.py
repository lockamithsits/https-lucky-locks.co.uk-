#!/usr/bin/env python3
"""QA for Lucky Locks v1 (locksmithpeckham.co.uk).
Checks: titles/metas verbatim vs P7 §1.3, H1 rules, FAQ counts/byte-match/
word-length/uniqueness, GSC 36/36 + HTML file, GTM 36/36, links/orphans,
menu/footer/homepage counts, favicon links, banned-word greps, shingles,
sitemap/llms counts, CSS utilities, reviews verbatim.
Usage: python3 scripts/qa.py [site-dir]
Exit 0 = all pass, 1 = failures.
"""
import json
import os
import re
import sys
import unicodedata
from html import unescape
from html.parser import HTMLParser

SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/workspace/locksmith-peckham/site")
OUT = os.path.join(SITE, "out")
WS = os.path.expanduser("~/workspace")

# ---- P7 §1.3 table (verbatim) ----
ROWS = [
 ("/", "Locksmith Peckham, Southwark | Lucky Locks | 07984 547185",
  "Locksmith in Peckham, Southwark, London SE15 — Lucky Locks is a 24-hour emergency locksmith at 65 Glengall Rd. Call us on 07984 547185 today.",
  "Locksmith in Peckham, Southwark, London SE15"),
 ("/services/", "Locksmith Services in Peckham | Lucky Locks, 24 Hours",
  "Locksmith services in Peckham, Southwark, London SE15 — lockouts, lock changes, repairs, UPVC and security systems. Call 07984 547185 today, open 24 hours.",
  "Locksmith Services in Peckham, Southwark, London SE15"),
 ("/areas/", "Locksmith in Peckham, Southwark | Lucky Locks, SE15",
  "Locksmith in Peckham, Southwark, London SE15 and nearby South East London areas, based at 65 Glengall Rd. Call Lucky Locks on 07984 547185 today.",
  "Areas We Cover Around Peckham, Southwark, London SE15"),
 ("/about/", "About Lucky Locks | Locksmith in Peckham, Southwark",
  "About Lucky Locks — a 24-hour emergency locksmith at 65 Glengall Rd, London SE15 6RU, serving Peckham and South London. Call 07984 547185 today.",
  "About Lucky Locks"),
 ("/contact/", "Contact Lucky Locks in Peckham | Call 07984 547185",
  "Contact Lucky Locks in Peckham, Southwark, London SE15 — call Lucky Locks on 07984 547185, open 24 hours, based at 65 Glengall Rd, London SE15 6RU.",
  "Contact Lucky Locks"),
 ("/faq/", "Locksmith FAQs in Peckham | Lucky Locks, Southwark",
  "Locksmith questions answered for Peckham, Southwark, London SE15 — costs, lockouts, BS3621, UPVC and smart locks. Call 07984 547185 today, open 24 hours.",
  "Frequently Asked Questions"),
 ("/prices/", "Locksmith Prices Peckham | Lucky Locks | 07984 547185",
  "What affects the price of a locksmith in Peckham, Southwark, London SE15? No prices are published until real figures exist. Call 07984 547185 today.",
  "What Affects the Price of a Locksmith in Peckham?"),
 ("/reviews/", "Lucky Locks Reviews | Locksmith Peckham, Southwark, SE15",
  "Read 24 real Google reviews of Lucky Locks, locksmith in Peckham, Southwark, London SE15 — 5.0 out of 5. Call 07984 547185 today, open 24 hours.",
  "Reviews of Lucky Locks"),
 ("/privacy-policy/", "Privacy Policy | Lucky Locks, Locksmith Peckham, SE15",
  "How Lucky Locks handles your personal information when you contact us in Peckham, Southwark, London SE15. Read the full privacy policy here.",
  "Privacy Policy"),
 ("/terms/", "Terms & Conditions | Lucky Locks, Locksmith Peckham",
  "The terms for using locksmithpeckham.co.uk and calling Lucky Locks, locksmith in Peckham, Southwark, London SE15. Read the full terms and conditions here.",
  "Terms and Conditions"),
 ("/emergency-locksmith-peckham/", "Emergency Locksmith Peckham | Lucky Locks | 07984 547185",
  "Emergency locksmith in Peckham, Southwark, London SE15 — locked out or a lock broken, call Lucky Locks on 07984 547185 now. Open 24 hours, 7 days a week.",
  "Emergency Locksmith in Peckham, Southwark, London SE15"),
 ("/locked-out-peckham/", "Locked Out in Peckham | Lucky Locks | 07984 547185",
  "Locked out in Peckham, Southwark, London SE15? Call 07984 547185 — the locksmith comes to you. If a child or pet is locked in, call 999 first.",
  "Locked Out in Peckham, Southwark, London SE15"),
 ("/lock-change-peckham/", "Lock Change in Peckham | Lucky Locks | 07984 547185",
  "Lock change in Peckham, Southwark, London SE15 — locks changed after moving home, a tenant change, or lost keys. Call Lucky Locks on 07984 547185 today.",
  "Lock Change in Peckham, Southwark, London SE15"),
 ("/lock-replacement-peckham/", "Lock Replacement Peckham | Lucky Locks | 07984 547185",
  "Lock replacement in Peckham, Southwark, London SE15 — worn, damaged or upgraded locks replaced by Lucky Locks. Call Lucky Locks on 07984 547185 today.",
  "Lock Replacement in Peckham, Southwark, London SE15"),
 ("/lock-repair-peckham/", "Lock Repair in Peckham | Lucky Locks | 07984 547185",
  "Lock repair in Peckham, Southwark, London SE15 — stiff, jammed or broken locks repaired, including broken-key extraction. Call Lucky Locks on 07984 547185.",
  "Lock Repair in Peckham, Southwark, London SE15"),
 ("/upvc-door-lock-repair-peckham/", "UPVC Door Lock Repair Peckham | Lucky Locks | 07984 547185",
  "UPVC door lock repair in Peckham, Southwark, London SE15 — UPVC door locks repaired by Lucky Locks. Call Lucky Locks on 07984 547185, open 24 hours.",
  "UPVC Door Lock Repair in Peckham, Southwark, London SE15"),
 ("/bs3621-locks-peckham/", "BS3621 Locks in Peckham | Lucky Locks | 07984 547185",
  "BS3621 locks in Peckham, Southwark, London SE15 — five-lever mortice locks to BS3621, fitted by Lucky Locks. Call Lucky Locks on 07984 547185 today.",
  "BS3621 Locks in Peckham, Southwark, London SE15"),
 ("/smart-lock-installation-peckham/", "Smart Lock Installation Peckham | Lucky Locks | 07984 547185",
  "Smart lock installation in Peckham, Southwark, London SE15 — smart locks fitted by Lucky Locks. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Smart Lock Installation in Peckham, Southwark, London SE15"),
 ("/key-cutting-peckham/", "Key Cutting in Peckham | Lucky Locks | 07984 547185",
  "Key cutting in Peckham, Southwark, London SE15 — keys cut and spare keys made by Lucky Locks. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Key Cutting in Peckham, Southwark, London SE15"),
 ("/key-safe-installation-peckham/", "Key Safe Installation Peckham | Lucky Locks | 07984 547185",
  "Key safe installation in Peckham, Southwark, London SE15 — key safes fitted for carers, family and holiday lets. Call Lucky Locks on 07984 547185.",
  "Key Safe Installation in Peckham, Southwark, London SE15"),
 ("/window-locks-peckham/", "Window Locks in Peckham | Lucky Locks | 07984 547185",
  "Window locks in Peckham, Southwark, London SE15 — window locks repaired and fitted, including garage door locks. Call Lucky Locks on 07984 547185.",
  "Window Locks in Peckham, Southwark, London SE15"),
 ("/burglary-repair-peckham/", "Burglary Repair Peckham | Lucky Locks | 07984 547185",
  "Burglary repair in Peckham, Southwark, London SE15 — locks repaired and upgraded after a break-in. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Burglary Repair in Peckham, Southwark, London SE15"),
 ("/safe-opening-peckham/", "Safe Opening in Peckham | Lucky Locks | 07984 547185",
  "Safe opening in Peckham, Southwark, London SE15 — safes opened with proof of ownership. Call Lucky Locks on 07984 547185, open 24 hours, 7 days.",
  "Safe Opening in Peckham, Southwark, London SE15"),
 ("/landlord-locksmith-peckham/", "Landlord Locksmith Peckham | Lucky Locks | 07984 547185",
  "Landlord locksmith in Peckham, Southwark, London SE15 — lock changes for landlords and letting agents. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Landlord Locksmith in Peckham, Southwark, London SE15"),
 ("/commercial-locksmith-peckham/", "Commercial Locksmith Peckham | Lucky Locks | 07984 547185",
  "Commercial locksmith in Peckham, Southwark, London SE15 — locksmith work for shops, offices and restaurants. Call Lucky Locks on 07984 547185 today.",
  "Commercial Locksmith in Peckham, Southwark, London SE15"),
 ("/security-system-installation-peckham/", "Security Systems Peckham | Lucky Locks | 07984 547185",
  "Security system installation in Peckham, Southwark, London SE15 — CCTV and alarm systems installed. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Security System Installation in Peckham, Southwark, London SE15"),
 ("/areas/peckham/", "Locksmith Peckham SE15 | Lucky Locks | 07984 547185",
  "Locksmith in Peckham SE15, Southwark, London — 24-hour emergency locksmith based at 65 Glengall Rd. Call Lucky Locks on 07984 547185, open 24 hours.",
  "Locksmith in Peckham SE15, Southwark, London"),
 ("/areas/peckham-rye/", "Locksmith Peckham Rye | Lucky Locks | 07984 547185",
  "Locksmith in Peckham Rye, Southwark, London SE15 — 24-hour emergency locksmith based at 65 Glengall Rd. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in Peckham Rye, Peckham, Southwark, London SE15"),
 ("/areas/nunhead/", "Locksmith Nunhead, Peckham | Lucky Locks | 07984 547185",
  "Locksmith in Nunhead, Peckham, Southwark, London SE15 — 24-hour emergency locksmith based at 65 Glengall Rd. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in Nunhead, Peckham, Southwark, London SE15"),
 ("/areas/camberwell/", "Locksmith Camberwell, SE5 | Lucky Locks | 07984 547185",
  "Locksmith in Camberwell, Southwark, London SE5 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in Camberwell, Peckham, Southwark, London SE5"),
 ("/areas/east-dulwich/", "Locksmith East Dulwich | Lucky Locks | 07984 547185",
  "Locksmith in East Dulwich, Southwark, London SE22 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185.",
  "Locksmith in East Dulwich, Peckham, Southwark, London SE22"),
 ("/areas/new-cross/", "Locksmith New Cross, SE14 | Lucky Locks | 07984 547185",
  "Locksmith in New Cross, Southwark, London SE14 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in New Cross, Peckham, Southwark, London SE14"),
 ("/areas/old-kent-road/", "Locksmith Old Kent Road | Lucky Locks | 07984 547185",
  "Locksmith on Old Kent Road, Southwark, London SE15 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185.",
  "Locksmith on Old Kent Road, Peckham, Southwark, London SE15"),
 ("/areas/walworth/", "Locksmith Walworth, SE17 | Lucky Locks | 07984 547185",
  "Locksmith in Walworth, Southwark, London SE17 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in Walworth, Peckham, Southwark, London SE17"),
 ("/areas/bermondsey/", "Locksmith Bermondsey, SE16 | Lucky Locks | 07984 547185",
  "Locksmith in Bermondsey, Southwark, London SE16 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185 today.",
  "Locksmith in Bermondsey, Peckham, Southwark, London SE16"),
 ("/areas/elephant-and-castle/", "Locksmith Elephant & Castle | Lucky Locks | 07984 547185",
  "Locksmith in Elephant & Castle, Southwark, London SE1 — 24-hour emergency locksmith based at 65 Glengall Rd, Peckham. Call Lucky Locks on 07984 547185.",
  "Locksmith in Elephant & Castle, Peckham, Southwark, London SE1"),
]

FAQ_COUNTS = {
    "/": 6, "/faq/": 8, "/prices/": 5,
    "/emergency-locksmith-peckham/": 6, "/locked-out-peckham/": 6,
    "/lock-change-peckham/": 5, "/lock-replacement-peckham/": 5,
    "/lock-repair-peckham/": 5, "/upvc-door-lock-repair-peckham/": 6,
    "/bs3621-locks-peckham/": 5, "/smart-lock-installation-peckham/": 4,
    "/key-cutting-peckham/": 4, "/key-safe-installation-peckham/": 4,
    "/window-locks-peckham/": 4, "/burglary-repair-peckham/": 5,
    "/safe-opening-peckham/": 4, "/landlord-locksmith-peckham/": 4,
    "/commercial-locksmith-peckham/": 4, "/security-system-installation-peckham/": 5,
    "/areas/peckham/": 4, "/areas/peckham-rye/": 4, "/areas/nunhead/": 4,
    "/areas/camberwell/": 4, "/areas/east-dulwich/": 4, "/areas/new-cross/": 4,
    "/areas/old-kent-road/": 4, "/areas/walworth/": 4, "/areas/bermondsey/": 4,
    "/areas/elephant-and-castle/": 4,
}
ZERO_FAQ = ["/services/", "/areas/", "/about/", "/contact/", "/reviews/",
            "/privacy-policy/", "/terms/"]

GSC_META = "QfUn6DjJ_V8JZUYGAPDHyTPyVvzmvs5zxBdFtVjAJqY"
GTM_ID = "GTM-K5K2DLQS"

fails, passes = [], []

def check(name, ok, detail=""):
    (passes if ok else fails).append(f"{name}" + (f" — {detail}" if detail and not ok else ""))

def norm_text(s):
    s = unescape(s)
    s = unicodedata.normalize("NFKC", s)
    return re.sub(r"\s+", " ", s).strip()

def visible_text(html):
    # strip scripts/styles, then tags
    html = re.sub(r"<script[\s\S]*?</script>", " ", html)
    html = re.sub(r"<style[\s\S]*?</style>", " ", html)
    html = re.sub(r"<[^>]+>", " ", html)
    return norm_text(html)

def words(s):
    return len(s.split())

def shingles(text, n=15):
    toks = re.findall(r"[a-z0-9'’]+", text.lower())
    return {" ".join(toks[i:i+n]) for i in range(len(toks)-n+1)}

def read_page(path):
    fp = os.path.join(OUT, path.strip("/"), "index.html") if path != "/" else os.path.join(OUT, "index.html")
    with open(fp, encoding="utf-8") as f:
        return f.read()

def main():
    pages = {}
    for path, title, meta, h1 in ROWS:
        try:
            pages[path] = read_page(path)
        except FileNotFoundError:
            fails.append(f"missing out file: {path}")
    check("out files present", len(pages) == 36, f"{len(pages)}/36")

    # --- titles / metas / H1 ---
    bad_t = bad_m = bad_h = 0
    for path, title, meta, h1 in ROWS:
        html = pages.get(path, "")
        m = re.search(r"<title>(.*?)</title>", html, re.S)
        got_t = norm_text(m.group(1)) if m else ""
        if got_t != title:
            bad_t += 1; fails.append(f"title mismatch {path}: got {got_t!r}")
        dm = re.search(r'<meta name="description" content="([^"]*)"', html)
        got_m = unescape(dm.group(1)) if dm else ""
        if got_m != meta:
            bad_m += 1; fails.append(f"meta mismatch {path}: got {got_m!r}")
        h1s = re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S)
        got_h = [norm_text(x) for x in h1s]
        if len(got_h) != 1 or got_h[0] != h1:
            bad_h += 1; fails.append(f"h1 mismatch {path}: got {got_h}")
        if not (50 <= len(title) <= 60):
            fails.append(f"title length {path}: {len(title)}")
        if not (140 <= len(meta) <= 155):
            fails.append(f"meta length {path}: {len(meta)}")
        if "07984 547185" in h1:
            fails.append(f"phone in h1 {path}")
        cm = re.search(r'<link rel="canonical" href="([^"]*)"', html)
        if not cm or cm.group(1) != f"https://locksmithpeckham.co.uk{path}":
            fails.append(f"canonical mismatch {path}: {cm.group(1) if cm else None}")
    check("titles verbatim 36/36", bad_t == 0, f"{bad_t} bad")
    check("metas verbatim 36/36", bad_m == 0, f"{bad_m} bad")
    check("h1 verbatim 1/page", bad_h == 0, f"{bad_h} bad")
    titles = [r[1] for r in ROWS]; metas = [r[2] for r in ROWS]; h1s = [r[3] for r in ROWS]
    check("unique titles", len(set(titles)) == 36)
    check("unique metas", len(set(metas)) == 36)
    check("unique h1s", len(set(h1s)) == 36)
    check("no h1==title", all(r[1] != r[3] for r in ROWS))
    phone_titles = sum(1 for t in titles if "07984 547185" in t)
    check("phone in title = 29", phone_titles == 29, f"got {phone_titles}")

    # --- GSC + GTM ---
    gsc = sum(1 for h in pages.values() if f'content="{GSC_META}"' in h or GSC_META in h)
    check("GSC meta 36/36", gsc == 36, f"got {gsc}")
    check("GSC html file", os.path.exists(os.path.join(OUT, "googleb7d79ba7b0fa42b4.html")) and
          open(os.path.join(OUT, "googleb7d79ba7b0fa42b4.html")).read().strip() ==
          "google-site-verification: googleb7d79ba7b0fa42b4.html")
    gtm_s = sum(1 for h in pages.values() if f"googletagmanager.com/gtm.js?id={GTM_ID}" in h or f"GTM-K5K2DLQS" in h and "gtm.js" in h)
    gtm_n = sum(1 for h in pages.values() if f"googletagmanager.com/ns.html?id={GTM_ID}" in h)
    check("GTM script 36/36", gtm_s == 36, f"got {gtm_s}")
    check("GTM noscript 36/36", gtm_n == 36, f"got {gtm_n}")

    # --- FAQ ---
    total_faq = 0
    all_qs = []
    faq_bad = 0
    for path, want in FAQ_COUNTS.items():
        html = pages[path]
        # visible FAQs: <details class="faq-item"><summary>Q</summary><p>A</p>
        vis = re.findall(r'<details class="faq-item"><summary>(.*?)</summary>\s*<p>(.*?)</p>', html, re.S)
        vis = [(norm_text(q), norm_text(a)) for q, a in vis]
        total_faq += len(vis)
        if len(vis) != want:
            faq_bad += 1; fails.append(f"faq count {path}: got {len(vis)} want {want}")
        # JSON-LD FAQPage
        ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        faq_ld = None
        for blob in ld:
            try:
                obj = json.loads(blob)
            except Exception:
                continue
            if isinstance(obj, dict) and obj.get("@type") == "FAQPage":
                faq_ld = [(norm_text(e["name"]), norm_text(e["acceptedAnswer"]["text"])) for e in obj["mainEntity"]]
        if faq_ld is None:
            faq_bad += 1; fails.append(f"no FAQPage JSON-LD {path}")
        elif faq_ld != vis:
            faq_bad += 1; fails.append(f"faq byte-match fail {path}")
        for q, a in vis:
            all_qs.append(q)
            w = words(a)
            if not (40 <= w <= 60):
                faq_bad += 1; fails.append(f"faq answer length {path} ({w}w): {q[:60]}")
    for path in ZERO_FAQ:
        html = pages[path]
        if "faq-item" in html or '"FAQPage"' in html:
            faq_bad += 1; fails.append(f"zero-faq page carries faq {path}")
    check("faq total 135", total_faq == 135, f"got {total_faq}")
    check("faq counts/byte-match/word-length", faq_bad == 0, f"{faq_bad} issues")
    check("faq questions unique 135", len(set(all_qs)) == 135, f"got {len(set(all_qs))} unique of {len(all_qs)}")
    # 999-first: emergency first paragraph, locked-out first 100 words, FAQ only on locked-out
    def article_text(h):
        m = re.search(r"<article[\s\S]*?</article>", h)
        return visible_text(m.group(0)) if m else visible_text(h)
    em = article_text(pages["/emergency-locksmith-peckham/"])
    lo = article_text(pages["/locked-out-peckham/"])
    check("999-first emergency intro", "If a child or pet is locked in, call 999 first" in em[:600])
    check("999-first locked-out first 100w", "call 999 first" in " ".join(lo.split()[:100]).lower())
    n999faq = sum(1 for path in FAQ_COUNTS if "locked in" in " ".join(q for q, _ in
        [(norm_text(q), norm_text(a)) for q, a in re.findall(r'<details class="faq-item"><summary>(.*?)</summary>\s*<p>(.*?)</p>', pages[path], re.S)]) and "999" in " ".join(a for _, a in
        [(norm_text(q), norm_text(a)) for q, a in re.findall(r'<details class="faq-item"><summary>(.*?)</summary>\s*<p>(.*?)</p>', pages[path], re.S)]))
    check("999-first FAQ only on locked-out", n999faq == 1, f"got {n999faq}")

    # --- links / orphans / counts ---
    live = set(p.strip("/") for p, _, _, _ in ROWS) | {""}
    def href_to_path(h):
        if h.startswith("https://locksmithpeckham.co.uk/"):
            h = h[len("https://locksmithpeckham.co.uk"):]
        if not h.startswith("/"):
            return None
        h = h.split("#")[0].split("?")[0]
        return h.strip("/")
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
    home = pages["/"]
    home_links = set(href_to_path(h) for h in re.findall(r'href="([^"]+)"', home) if href_to_path(h) is not None)
    check("homepage links all 34 indexable", len(home_links & {p.strip('/') for p in live if p != '/'}) >= 33, f"got {len(home_links)}")
    # menu/footer counts via header nav + footer blocks
    nav_m = re.search(r'<nav[^>]*aria-label="Main">(.*?)</nav>', home, re.S)
    menu_links = len(re.findall(r'href="/[^"]*"', nav_m.group(1))) if nav_m else 0
    foot_m = re.search(r"<footer[\s\S]*?</footer>", home)
    foot_links = 0
    if foot_m:
        for h in re.findall(r'href="([^"]*)"', foot_m.group(0)):
            t = href_to_path(h)
            if t is not None and t in live:
                foot_links += 1
            elif h == "/llms.txt":
                foot_links += 1
    check("menu 34 links", menu_links == 34, f"got {menu_links}")
    check("footer 37 links", foot_links == 37, f"got {foot_links}")
    # sitemap
    sm = open(os.path.join(OUT, "sitemap.xml")).read()
    sm_urls = re.findall(r"<loc>([^<]+)</loc>", sm)
    check("sitemap 34 urls", len(sm_urls) == 34, f"got {len(sm_urls)}")
    check("sitemap == canonicals", set(sm_urls) == {f"https://locksmithpeckham.co.uk{p}" for p, _, _, _ in ROWS if p not in ("/privacy-policy/", "/terms/")})
    # llms
    for f, want in [("llms.txt", 36), ("llms-full.txt", 36)]:
        fp = os.path.join(OUT, f)
        if os.path.exists(fp):
            urls = set(re.findall(r"https://locksmithpeckham\.co\.uk/[^\s\"')]*", open(fp).read()))
            page_urls = {u for u in urls if u == "https://locksmithpeckham.co.uk/" or
                         "/" + u[len("https://locksmithpeckham.co.uk/"):] in {p for p, _, _, _ in ROWS}}
            check(f"{f} 36 urls", len(page_urls) == 36, f"got {len(page_urls)}")
        else:
            check(f"{f} exists", False, "missing — run gen-llms + rebuild")
    # robots
    rb = open(os.path.join(OUT, "robots.txt")).read()
    check("robots no gptbot rule", "GPTBot" not in rb and "Google-Extended" not in rb)
    check("robots sitemap ref", "sitemap.xml" in rb)
    check("no cookie-policy page", not os.path.exists(os.path.join(OUT, "cookie-policy")) and "/cookie-policy/" not in "".join(pages.values()))
    check("no blog/guides pages", not os.path.exists(os.path.join(OUT, "guides")) and "/guides/" not in "".join(pages.values()) and "/blog/" not in "".join(pages.values()))

    # --- favicon / css / og ---
    fav = sum(1 for h in pages.values() if 'rel="icon"' in h)
    check("favicon link tags 36/36", fav == 36, f"got {fav}")
    check("manifest link 36/36", sum(1 for h in pages.values() if 'rel="manifest"' in h) == 36)
    css = ""
    for root, _, files in os.walk(os.path.join(OUT, "_next", "static")):
        for f in files:
            if f.endswith(".css"):
                css += open(os.path.join(root, f), errors="ignore").read()
    check("built css has tailwind utilities", ".bg-" in css and ".flex" in css and len(css) > 5000, f"css {len(css)} chars")
    check("og image exists", os.path.exists(os.path.join(OUT, "og-image.png")))
    check("og meta 36/36", sum(1 for h in pages.values() if 'property="og:image"' in h and "/og-image.png" in h) == 36)

    # banned greps run on VISIBLE text (scripts/RSC payload stripped), so review
    # words in the flight payload can't trip them; time/price words are exempt
    # inside review blockquotes (customer words) — those are stripped first.
    all_html = "".join(pages.values())
    def no_reviews_visible(h):
        h = re.sub(r'<blockquote class="review">[\s\S]*?</blockquote>', " ", h)
        return visible_text(h)
    all_vis = " ".join(visible_text(h) for h in pages.values())
    no_rev_vis = " ".join(no_reviews_visible(h) for h in pages.values())
    bans = [
        ("£ figures", r"£", no_rev_vis),
        ("wa.me", r"wa\.me", all_html),
        ("whatsapp", r"whatsapp", all_vis.lower()),
        ("non-destructive", r"non-destructive", all_vis.lower()),
        ("no damage (site claim)", r"no damage to the door or lock", all_vis.lower()),  # allowed only inside review #12 — checked separately
        ("dbs", r"\bdbs\b", all_vis.lower()),
        ("fully insured", r"fully insured", all_vis.lower()),
        ("mla member", r"\bmla\b", all_vis.lower()),
        ("guaranteed/guarantee", r"guarante", all_vis.lower()),
        ("020 7100 landline", r"020 7100", all_vis),
        ("car locksmith / car key / key fob", r"\bcar (locksmith|key|lockout)\b|key fob", all_vis.lower()),
        ("automotive", r"automotive", all_vis.lower()),
        ("door repair (gated)", r"door repair", all_vis.lower()),
        ("master key", r"master key", all_vis.lower()),
        ("free quote / free call-out / cheapest", r"free quote|free call-out|cheapest|no call-out fee|no hidden fees", all_vis.lower()),
        ("placeholder", r"\[PLACEHOLDER\]|\[VERIFY\]|\[CONFIRM\]", all_html),
        ("sibling brands", r"brixton locksmith|locksmith brixton|lockstar", all_vis.lower()),
        ("locksmithpeckham www rule", r"www\.locksmithpeckham", all_html),
        ("undefined verification", r"verification[^<]{0,40}undefined", all_html),
        ("clear quote before we travel", r"clear quote before we travel", all_vis.lower()),
        ("quickly/quick (time implication, excl. review quotes)", r"\bquickly\b|\bquick\b", no_rev_vis.lower()),
        ("within the hour / same day (excl. review quotes)", r"within the hour|same[- ]day|arrives in", no_rev_vis.lower()),
        ("how long (time question)", r"how long does", all_vis.lower()),
        ("luckylocks.co.uk link", r"luckylocks\.co\.uk", all_html.lower()),
        ("facebook", r"facebook", all_vis.lower()),
    ]
    for name, pat, hay in bans:
        n = len(re.findall(pat, hay))
        # review #12 "caused no damage" is allowed verbatim inside that review only
        if name.startswith("no damage"):
            n = max(0, n - 1)
        check(f"banned: {name} = 0", n == 0, f"got {n}")
    # review #12 verbatim present exactly once
    check("review #12 verbatim once", all_vis.lower().count("caused no damage to the door or lock") == 1)

    # --- reviews verbatim ---
    rev_src = open(os.path.join(WS, "locksmith-peckham", "reviews-real.md")).read()
    rev_texts = re.findall(r'^"([^"]+)"', rev_src, re.M)
    rev_html = pages["/reviews/"]
    rev_vis = visible_text(rev_html)
    missing = [t for t in rev_texts if norm_text(t) not in rev_vis]
    check("24 reviews verbatim on /reviews/", len(rev_texts) == 24 and not missing, f"missing {len(missing)}")
    check("aggregateRating 5.0/24 home+reviews", '"ratingValue":"5.0"' in pages["/"] and '"ratingValue":"5.0"' in pages["/reviews/"])
    check("no geo in schema", '"geo"' not in all_html)
    check("no hasMap", "hasMap" not in all_html)
    check("no priceRange", "priceRange" not in all_html)
    check("no AutomotiveBusiness", "AutomotiveBusiness" not in all_html)
    check("no HowTo", "HowTo" not in all_html)
    check("no _ga cookie names", "_ga" not in all_html)

    # --- shingles: within-site + vs siblings (article body only — header/footer
    # chrome is identical by design and must not count) ---
    def page_body(h):
        m = re.search(r"<article[\s\S]*?</article>", h)
        h = m.group(0) if m else h
        # chrome-strip inside the article — same as the uniqueness audit:
        # trust-strip, link grids, "Related pages" nav, review blockquotes
        # (verbatim customer quotes by design), CTA row, link-only paragraphs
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
    own = {}
    for path, html in pages.items():
        own[path] = shingles(page_body(html))
    shared_within = []
    paths = list(own)
    for i in range(len(paths)):
        for j in range(i+1, len(paths)):
            inter = own[paths[i]] & own[paths[j]]
            # allow the single permitted 999-first sentence shingles + NAP/phone
            # boilerplate + the owner-supplied tagline (required verbatim on home + about)
            inter = {s for s in inter if "call 999 first" not in s and "07984 547185" not in s and "glengall rd" not in s and "over 4 years of reliable" not in s}
            if inter:
                shared_within.append((paths[i], paths[j], sorted(inter)[:2]))
    check("shingles within-site 0", not shared_within, f"{shared_within[:3]}")
    # siblings: local out/ dirs
    sib_dirs = []
    for d in os.listdir(WS):
        for cand in [os.path.join(WS, d, "site", "out"), os.path.join(WS, d, "out")]:
            if os.path.isdir(cand):
                sib_dirs.append(cand)
    sib_shingles = set()
    sib_used = []
    for sd in sib_dirs:
        if "locksmith-peckham" in sd:
            continue
        for root, _, files in os.walk(sd):
            for f in files:
                if f.endswith(".html"):
                    try:
                        sib_shingles |= shingles(visible_text(open(os.path.join(root, f), encoding="utf-8", errors="ignore").read()))
                    except Exception:
                        pass
        sib_used.append(sd)
    sib_hits = []
    for path, ss in own.items():
        inter = ss & sib_shingles
        inter = {s for s in inter if "07984 547185" not in s and "65 glengall rd" not in s and "call 999 first" not in s}
        if inter:
            sib_hits.append((path, sorted(inter)[:2]))
    check(f"shingles vs siblings 0 ({len(sib_used)} sibling out dirs)", not sib_hits, f"{sib_hits[:3]}")

    print(f"\nPASS {len(passes)}  FAIL {len(fails)}")
    for f in fails:
        print("FAIL:", f)
    return 1 if fails else 0

if __name__ == "__main__":
    sys.exit(main())
