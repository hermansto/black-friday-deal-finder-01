// detail.js — the per-deal page and the cross-store compare page. The detail
// page shows the price maths in full (was − sale = saving, and the discount
// that follows from it), the verdict with its reason, the evidence source,
// and — where the same product was verified at more than one store — the
// same product there. Compare groups by product, not by single row: every
// store that carries the product gets a card with its own direct link.
import { DEALS } from "../data/deals.js";
import { discountPct, savings, dealScore, verdictOf, wasLabel, avgPct } from "./score.js";
import { money, checkedLabel } from "./format.js";
import { tileIcon, TILE_COLORS } from "./tiles.js";
import { dealById, productRows, verdictPill } from "./render.js";

function storeRow(store, sale, was, best) {
  const pct = was > 0 ? Math.round(((was - sale) / was) * 100) : 0;
  return `<tr class="${best ? "best-row" : ""}">
    <td>${store}${best ? ' <span class="best-tag">cheapest</span>' : ""}</td>
    <td>${money(sale)}</td><td>${money(was)}</td><td>−${pct}%</td><td>${money(was - sale)}</td>
  </tr>`;
}

export function detailHtml(deal) {
  const pct = discountPct(deal);
  const score = dealScore(deal);
  const v = verdictOf(deal);
  const color = TILE_COLORS[deal.category] || "#334155";
  const rows = productRows(deal.product);
  const cheapest = Math.min(...rows.map((r) => r.sale));
  const compareTable =
    rows.length > 1
      ? `<section class="detail-section"><h2>Same product, other stores</h2>
        <p>We checked this exact product at more than one store. Prices below were all verified on Nov 27, 2026.</p>
        <table class="compare-table"><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>You save</th></tr></thead>
        <tbody>${rows.map((r) => storeRow(r.store, r.sale, r.was, r.sale === cheapest)).join("")}</tbody></table>
        <p><a class="btn" href="#/compare/${deal.product}">Open side-by-side compare →</a></p></section>`
      : "";
  const avgFact = deal.avg90
    ? `<div><dt>90-day average</dt><dd>${money(deal.avg90)} (only −${avgPct(deal)}% below it)</dd></div>`
    : "";
  return `<article class="detail">
    <p class="crumbs"><a href="#/">All deals</a> › ${deal.category} › ${deal.brand}</p>
    <div class="detail-head">
      <div class="tile tile-big" style="background:${color}">${tileIcon(deal.category)}<span class="tile-cat">${deal.category}</span></div>
      <div>
        <div class="card-top"><span class="store">${deal.store}</span>${verdictPill(deal)}</div>
        <h1>${deal.name}</h1>
        <div class="prices prices-big"><span class="sale">${money(deal.sale)}</span><span class="was" title="${wasLabel(deal)}">${money(deal.was)}</span><span class="off">−${pct}%</span></div>
        <p class="save-line">You save ${money(savings(deal))} · Deal score ${score}/100</p>
        <div class="scorebar"><span style="width:${score}%"></span></div>
        <p class="checked">Price checked ${checkedLabel(deal.checked)}</p>
        <div class="card-actions">
          <a class="btn btn-shop" href="${deal.url}" target="_blank" rel="noopener">Shop at ${deal.store} ↗</a>
          <a class="btn" href="#/">← Back to all deals</a>
        </div>
      </div>
    </div>
    <section class="detail-section"><h2>Is it really a deal? ${v.label}</h2><p>${deal.note}</p>
      <dl class="facts">
        <div><dt>Sale price</dt><dd>${money(deal.sale)}</dd></div>
        <div><dt>${wasLabel(deal)}</dt><dd>${money(deal.was)}</dd></div>
        <div><dt>You save</dt><dd>${money(savings(deal))} (${pct}%)</dd></div>
        ${avgFact}
        <div><dt>Deal score</dt><dd>${score} / 100</dd></div>
        <div><dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
        <div><dt>Evidence</dt><dd>${deal.evidence}</dd></div>
      </dl>
    </section>
    ${compareTable}
    <section class="detail-section"><h2>How we checked</h2>
      <p>Every price on DealBeacon was verified against a store page or a dated deal report on Nov 27, 2026, after this Black Friday sale opened. The discount is always computed from the two prices — never typed in. Where the “was” price is a store comparison price or a 90-day average rather than a list price, the page says so. Prices move fast on Black Friday, so open the store link and confirm the live price before you buy.</p></section>
  </article>`;
}

// Compare takes a product group (e.g. "airpods-pro-3"), not a single row:
// every verified store for that product gets a card with its own link.
export function compareHtml(product) {
  const rows = productRows(product);
  const deal = rows[0];
  const cheapest = Math.min(...rows.map((r) => r.sale));
  const most = Math.max(...rows.map((r) => r.sale));
  const winner = rows.find((r) => r.sale === cheapest);
  const winners = rows.filter((r) => r.sale === cheapest);
  const cards = rows
    .map((r) => {
      const pct = Math.round(((r.was - r.sale) / r.was) * 100);
      const isBest = r.sale === cheapest && rows.length > 1;
      return `<div class="compare-card${isBest ? " is-best" : ""}">
        <h3>${r.store}${isBest ? ' <span class="best-tag">cheapest</span>' : ""}</h3>
        <p class="prices"><span class="sale">${money(r.sale)}</span><span class="was" title="${wasLabel(r)}">${money(r.was)}</span><span class="off">−${pct}%</span></p>
        <p class="save-line">You save ${money(r.was - r.sale)}${r.wasKind === "comparison" ? " vs comparison price" : ""}</p>
        ${r.avg90 ? `<p class="avg-note">Only −${avgPct(r)}% below its ${money(r.avg90)} 90-day average.</p>` : ""}
        <a class="btn btn-shop" href="${r.url}" target="_blank" rel="noopener">Shop at ${r.store} ↗</a>
      </div>`;
    })
    .join("");
  const verdict =
    rows.length > 1
      ? winners.length > 1
        ? `<p class="compare-verdict">${winners.map((w) => w.store).join(" and ")} tie at ${money(cheapest)} — same product, same day, ${money(most - cheapest)} under the priciest store.</p>`
        : `<p class="compare-verdict">${winner.store} wins this one by ${money(most - cheapest)} — same product, same day, ${money(cheapest)} is the price to beat.</p>`
      : `<p class="compare-verdict">We could only verify this product at one store today, so there is nothing to compare yet — the price above is the verified one.</p>`;
  return `<article class="detail">
    <p class="crumbs"><a href="#/">All deals</a> › <a href="#/deal/${deal.id}">${deal.name}</a> › Compare</p>
    <h1>Compare: ${deal.name}</h1>
    <p class="lede">The same product, checked at every store we could verify on Nov 27, 2026. No guesswork — only prices a store page or dated report actually showed.</p>
    <div class="compare-grid">${cards}</div>
    ${verdict}
    <p><a class="btn" href="#/deal/${deal.id}">← Back to deal details</a></p>
  </article>`;
}

export function notFoundHtml(kind) {
  return `<div class="empty"><h2>That ${kind} is not here</h2><p>The link may be old, or the deal may have sold out and been removed. <a href="#/">See all ${DEALS.length} deals instead →</a></p></div>`;
}
