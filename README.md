# Lucky Locks — lucky-locks.co.uk

Rebuild of the Lucky Locks locksmith website for https://lucky-locks.co.uk/ (apex canonical), following the owner's master topical-authority prompt. Based on the v1 project for locksmithpeckham.co.uk (same brand, same phone, same services), re-pointed to this domain with the PDF's P1 additions: 3 new service pages, a call-out fee page, 7 new area pages, and a guides hub + 3 guides. 51 pages total, 49 indexable.

## Stack

- Next.js 16.3.8 (pinned exactly), React 19, static export (`output: "export"`, `trailingSlash: true`, `cacheComponents: false`)
- Tailwind CSS v4 (needs the `@tailwindcss/turbopack` rule in `next.config.ts`)
- pnpm (v12; build approvals in `pnpm-workspace.yaml` under `allowBuilds:`)
- Data-driven pages: `PageData` objects in `src/lib/content-*.ts`, aggregated in `src/lib/pages.ts`; `content-new.ts` holds the 15 new pages

## Commands

```bash
pnpm install
pnpm build            # output: out/
python3 scripts/qa.py # acceptance gate — must be PASS all, FAIL 0
python3 scripts/gen-llms.py  # regenerate public/llms.txt + llms-full.txt from out/, then rebuild
```

## Cloudflare Pages settings

- Framework preset: Next.js (static export)
- Build command: `pnpm build`
- Build output directory: `out`
- Node version: 22 (`.nvmrc` in the repo; Pages reads it)
- Root directory: `/` (repo root)
- Git integration: connect this repo in the Pages dashboard (Workers & Pages → Create → Pages → Connect to Git → pick `lockamithsits/https-lucky-locks.co.uk-` → `master` branch → use the settings above → Save and Deploy). Every push to `master` then redeploys automatically.
- Drag-drop also works: deploy the clean zip (`~/workspace/lucky-locks-cloudflare-2026-12-02.zip`): HTML + `_next/static` + public assets only — never a raw copy of `out/` (it carries ~255 Next.js internal `.txt` files that break the Pages upload).
- Attach apex + www; redirect www→apex with Cloudflare **Bulk Redirects** (not `_redirects`).

## Locked facts

- Phone 07984 547185 (call only — no WhatsApp, no forms, no booking system)
- Open 24 hours; since 2020; operator Phillip Stevens; Instagram @luckylock5
- Reviews: 5.0★ / 24 verbatim Google reviews only
- No £ figures, no response times, no street address, no DBS/insurance/accreditation/guarantee claims — all gated, see HANDOVER.md

## Still needed from the owner

GSC verification + GTM ID for lucky-locks.co.uk, the 3 newest reviews (24→27), address confirmation (65 Glengall Rd unconfirmed), prices, DBS/insurance, Lewisham/SE9/Beckton coverage decision. Full list + deploy steps in HANDOVER.md.

## Do not push

No remote is configured and there is no token. Work is committed locally only.
