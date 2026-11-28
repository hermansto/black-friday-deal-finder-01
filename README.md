[![Black Friday deal finder bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/hermansto/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/hermansto/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealBeacon — Real Black Friday Deal Finder

A static site listing **36 real Black Friday / Cyber Monday deals** — 23 products at 6 stores (Amazon, Walmart, Best Buy, Target, Newegg, eufy), each price verified on Nov 27, 2026, after the sale opened, and each linking to the store's own product page (no search URLs). Every deal shows its product, store, store link, sale price, usual price, discount (always computed from the two prices), the time its price was checked, and an honest verdict — **TRUE LOW**, **SOLID DEAL** or **ROUTINE SALE** — with the reason spelled out.

## What it does

- **Cover view** (`#/cover`) — one TRUE LOW, one SOLID DEAL and one ROUTINE SALE side by side (TCL 65″ TV, LEGO Red Panda, Switch 2 bundle), three different products in three different categories, so the verdicts can be compared at a glance.
- **Search that works** — type a product, brand or store name and the grid narrows live.
- **Filters that work** — category, store and minimum discount, all reflected in the URL hash so any view is a link.
- **Result counter** — "Showing X of 36 deals" updates with every filter.
- **One page per deal** (`#/deal/<id>`) — full price maths, verdict reason, evidence source, and the same product at other stores where verified.
- **Compare across stores** (`#/compare/<product>`) — the same product side by side, cheapest flagged (e.g. AirPods Pro 3: $149 at Amazon and Walmart vs $149.99 at Best Buy; iPad A16: $379 at Amazon/Walmart vs $399 at Best Buy).
- **Sorting** — best deal first (deal score), biggest discount, biggest dollar saving, price low/high.
- **Honest signals** — a "routine" verdict where the cut is small (Switch 2 bundle, 9% off) instead of pretending every sale is a record low; and where the "was" price is not a list price, the page says so — the Gigabyte Z890's $499.99 is labelled a *comparison price*, the Ninja Kitchen System's $201.54 is labelled a *90-day average*, and the eufy C28 shows both its 53%-off-list headline and its honest 31% below the $552.02 90-day average.

## How prices were checked

Every price was verified against a store page or a dated deal report on Nov 27, 2026. A deal whose price could not be verified is not listed. Prices move fast on Black Friday — the site tells shoppers to confirm the live price at the store before buying.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

No build step, no network requests: all scripts, styles and art are files under `app/`. Product art is original inline SVG drawn on the site — no photos, no brand logos.

## Hand in

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dealbeacon-out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged). It never deletes the output directory itself.
