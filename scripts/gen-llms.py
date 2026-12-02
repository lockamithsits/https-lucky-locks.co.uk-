#!/usr/bin/env python3
"""Generate public/llms.txt + public/llms-full.txt from the built export (out/).
Reads sitemap.xml for the indexable URLs and out/**/*.html for the FAQs.
Run: python3 scripts/gen-llms.py  (then rebuild so public/ lands in out/).
"""
import os
import re
import sys
import unicodedata
from html import unescape

SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/workspace/lucky-locks")
OUT = os.path.join(SITE, "out")
PUB = os.path.join(SITE, "public")
BASE = "https://www.locksmithpeckham.co.uk"

LABELS = {
    "/": "Home",
    "/services/": "Services",
    "/areas/": "Areas we cover",
    "/about/": "About",
    "/contact/": "Contact",
    "/faq/": "Frequently asked questions",
    "/prices/": "Prices",
    "/locksmith-call-out-fee/": "Locksmith call-out fee",
    "/reviews/": "Reviews",
    "/guides/": "Locksmith guides",
    "/emergency-locksmith-peckham/": "Emergency locksmith Peckham",
    "/locked-out-peckham/": "Locked out Peckham",
    "/lock-change-peckham/": "Lock change Peckham",
    "/lock-replacement-peckham/": "Lock replacement Peckham",
    "/lock-repair-peckham/": "Lock repair Peckham",
    "/upvc-door-lock-repair-peckham/": "UPVC door lock repair Peckham",
    "/bifold-door-lock-repair-peckham/": "Bi-fold door lock repair Peckham",
    "/bs3621-locks-peckham/": "BS3621 locks Peckham",
    "/smart-lock-installation-peckham/": "Smart lock installation Peckham",
    "/key-cutting-peckham/": "Key cutting Peckham",
    "/key-safe-installation-peckham/": "Key safe installation Peckham",
    "/window-locks-peckham/": "Window locks Peckham",
    "/burglary-repair-peckham/": "Burglary repair Peckham",
    "/safe-opening-peckham/": "Safe opening Peckham",
    "/landlord-locksmith-peckham/": "Landlord locksmith Peckham",
    "/lock-change-new-flat-peckham/": "Lock change for a new flat Peckham",
    "/commercial-locksmith-peckham/": "Commercial locksmith Peckham",
    "/security-system-installation-peckham/": "Security system installation Peckham",
    "/cctv-installation-peckham/": "CCTV installation Peckham",
    "/guides/locked-out-what-to-do/": "Locked out — what to do",
    "/guides/bs3621-explained/": "BS3621 explained",
    "/guides/how-to-spot-a-rogue-locksmith/": "How to spot a rogue locksmith",
    "/areas/peckham/": "Locksmith Peckham (area)",
    "/areas/se15/": "Locksmith SE15",
    "/areas/peckham-rye/": "Locksmith Peckham Rye",
    "/areas/nunhead/": "Locksmith Nunhead",
    "/areas/camberwell/": "Locksmith Camberwell",
    "/areas/denmark-hill/": "Locksmith Denmark Hill",
    "/areas/southwark/": "Locksmith Southwark",
    "/areas/east-dulwich/": "Locksmith East Dulwich",
    "/areas/new-cross/": "Locksmith New Cross",
    "/areas/old-kent-road/": "Locksmith Old Kent Road",
    "/areas/walworth/": "Locksmith Walworth",
    "/areas/bermondsey/": "Locksmith Bermondsey",
    "/areas/elephant-and-castle/": "Locksmith Elephant & Castle",
    "/areas/surrey-quays/": "Locksmith Surrey Quays",
    "/areas/rotherhithe/": "Locksmith Rotherhithe",
    "/areas/croydon/": "Locksmith Croydon",
    "/areas/london/": "Locksmith London",
    "/privacy-policy/": "Privacy policy",
    "/terms/": "Terms",
}

SERVICES = [
    "Emergency locksmith — locked out or lock broken, call 07984 547185. Open 24 hours.",
    "Locked out — locked out of your flat or house in Peckham, call 07984 547185. If a child or pet is locked in, call 999 first.",
    "Lock change — locks changed after moving home, a tenant change, or lost or stolen keys. Call 07984 547185.",
    "Lock replacement — worn, damaged or upgraded locks replaced. Call 07984 547185.",
    "Lock repair — stiff, jammed or broken locks repaired. Call 07984 547185.",
    "UPVC door lock repair — UPVC door locks repaired. Call 07984 547185.",
    "Bi-fold door lock repair — bi-fold door locks repaired and replaced. Call 07984 547185.",
    "BS3621 locks — five-lever mortice locks to BS3621. Call 07984 547185.",
    "Smart lock installation — smart locks fitted. Call 07984 547185.",
    "Key cutting — keys cut and spare keys made. Call 07984 547185.",
    "Key safe installation — key safes fitted. Call 07984 547185.",
    "Window locks — window locks repaired and fitted, including garage door locks. Call 07984 547185.",
    "Burglary repair — locks repaired and upgraded after a break-in. Call 07984 547185.",
    "Safe opening — safes opened with proof of ownership. Call 07984 547185.",
    "Landlord locksmith — lock changes for landlords and letting agents. Call 07984 547185.",
    "Lock change for a new flat — locks changed for new homeowners and new-build flats. Call 07984 547185.",
    "Commercial locksmith — locksmith work for shops, offices and restaurants. Call 07984 547185.",
    "Security system installation — CCTV and alarm systems installed. Call 07984 547185.",
    "CCTV installation — CCTV cameras fitted for homes and businesses. Call 07984 547185.",
]

AREAS = [
    "Peckham, Southwark, London SE15",
    "SE15 (Peckham and Nunhead)",
    "Peckham Rye, London SE15/SE22",
    "Nunhead, London SE15",
    "Camberwell, London SE5",
    "Denmark Hill, London SE5",
    "Southwark, London SE1",
    "East Dulwich, London SE22",
    "New Cross, London SE14",
    "Old Kent Road, London SE1/SE15/SE14",
    "Walworth, London SE17",
    "Bermondsey, London SE1/SE16",
    "Elephant & Castle, London SE1/SE17",
    "Surrey Quays, London SE16",
    "Rotherhithe, London SE16",
    "Croydon, London CR0",
    "London",
]

FACTS = """# Lucky Locks

> Lucky Locks is a locksmith and security company serving London, Croydon and South London since 2020 — not related to Lucky Locks hair sparkles. A 24-hour emergency locksmith for homes across Peckham, Southwark and South London. Call 07984 547185.

- Business name: Lucky Locks
- Website: https://www.locksmithpeckham.co.uk/
- Phone: 07984 547185
- Hours: Open 24 hours, 7 days a week
- Email: luckylocks914@gmail.com
- Service area: Peckham, Southwark, London SE15; Southwark, SE15 and South London; London and Croydon
- Address model: Mobile, service-area locksmith — the locksmith comes to you. No street address is published and there is no shop to visit.
- Reviews: 5.0 out of 5 from 24 Google reviews
- Main service: locksmith Peckham

## Services

"""

NOT_CLAIM = """
## What we do not claim

- No prices are published. Call 07984 547185 for a quote on the phone.
- No arrival times are published. Call 07984 547185 and we will tell you.
- No call-out fee is stated. No free quote or free call-out is offered.
- We do not offer car locksmith work, car key replacement, or car lockouts.
- We do not sell locks as products and we do not teach lock fitting or lock picking.
- We do not state which lock brands we fit. Do not infer a brand from this file.
- We do not offer door repair and replacement or master key systems unless the owner confirms it.
- No street address is published. The locksmith comes to you.
- If a child or pet is locked in, call 999 first, then call 07984 547185.
- No guarantee, warranty, insurance, DBS or accreditation claim is made in this file.
"""

def norm(s):
    return re.sub(r"\s+", " ", unicodedata.normalize("NFKC", unescape(s))).strip()

def page_file(path):
    return os.path.join(OUT, "index.html") if path == "/" else os.path.join(OUT, path.strip("/"), "index.html")

def main():
    sm = open(os.path.join(OUT, "sitemap.xml")).read()
    sm_urls = re.findall(r"<loc>([^<]+)</loc>", sm)
    pages = list(LABELS)
    # FAQs from the export (byte-matched to visible text by construction)
    faqs = []  # (page, q, a)
    for path in LABELS:
        html = open(page_file(path), encoding="utf-8").read()
        for q, a in re.findall(r'<details class="faq-item"><summary>(.*?)</summary>\s*<p>(.*?)</p>', html, re.S):
            faqs.append((path, norm(q), norm(a)))
    print(f"pages: {len(pages)}, faqs: {len(faqs)}, sitemap urls: {len(sm_urls)}")
    assert len(set(q for _, q, _ in faqs)) == len(faqs), "faq questions not unique"
    assert len(sm_urls) == len(pages) - 2, f"sitemap {len(sm_urls)} != indexable {len(pages) - 2}"

    llms = FACTS
    llms += "".join(f"- {s}\n" for s in SERVICES)
    llms += "\n## Areas served\n\n"
    llms += "".join(f"- {a}\n" for a in AREAS)
    llms += NOT_CLAIM
    llms += "\n## Pages\n\n"
    for p in pages:
        llms += f"- {LABELS[p]}: {BASE}{p}\n"
    llms += f"\n## Optional\n\n- Full facts and FAQs: {BASE}/llms-full.txt\n"

    full = llms.replace(
        f"## Optional\n\n- Full facts and FAQs: {BASE}/llms-full.txt\n",
        "",
    )
    full += "\n## Frequently asked questions\n\n"
    for path, q, a in faqs:
        full += f"### {q}\n\n{a}\n\n"
    full += f"## Optional\n\n- Short facts: {BASE}/llms.txt\n"

    open(os.path.join(PUB, "llms.txt"), "w").write(llms)
    open(os.path.join(PUB, "llms-full.txt"), "w").write(full)
    print("wrote public/llms.txt + public/llms-full.txt")

if __name__ == "__main__":
    main()
