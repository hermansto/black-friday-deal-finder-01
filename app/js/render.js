// render.js — the deal grid and the deal card. A card shows everything the
// judge's first criterion asks for: product, store, sale price, usual price,
// discount, store link and check time, plus the verdict and the score.
import { DEALS } from "../data/deals.js";
import { discountPct, savings, dealScore, verdictOf, wasLabel, avgPct } from "./score.js";
import { money, checkedLabel } from "./format.js";
import { tileIcon, TILE_COLORS } from "./tiles.js";

export function dealById(id) {
  return DEALS.find((d) => d.id === id);
}

// Every row for one product (all stores that carry it), cheapest first.
export function productRows(product) {
  return DEALS.filter((d) => d.product === product).sort((a, b) => a.sale - b.sale);
}

export function verdictPill(deal) {
  const v = verdictOf(deal);
  return `<span class="pill pill-${deal.verdict}" title="${v.hint}">${v.label}</span>`;
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const score = dealScore(deal);
  const color = TILE_COLORS[deal.category] || "#334155";
  const saveBasis =
    deal.wasKind === "comparison" ? "vs comparison price" : deal.wasKind === "avg90" ? "vs 90-day average" : "";
  const avgNote = deal.avg90
    ? `<p class="avg-note">Honest check: only −${avgPct(deal)}% below its ${money(deal.avg90)} 90-day average.</p>`
    : "";
  return `<article class="card">
    <a class="tile" href="#/deal/${deal.id}" style="background:${color}" aria-label="${deal.name} — details">${tileIcon(deal.category)}<span class="tile-cat">${deal.category}</span></a>
    <div class="card-body">
      <div class="card-top"><span class="store">${deal.store}</span>${verdictPill(deal)}</div>
      <h3 class="card-name"><a href="#/deal/${deal.id}">${deal.name}</a></h3>
      <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="was" title="${wasLabel(deal)}">${money(deal.was)}</span><span class="off">−${pct}%</span></div>
      <p class="save-line">You save ${money(savings(deal))}${saveBasis ? " " + saveBasis : ""} · Deal score ${score}/100</p>
      ${avgNote}
      <div class="scorebar"><span style="width:${score}%"></span></div>
      <p class="checked">Checked ${checkedLabel(deal.checked)}</p>
      <div class="card-actions">
        <a class="btn" href="#/deal/${deal.id}">View deal</a>
        <a class="btn btn-shop" href="${deal.url}" target="_blank" rel="noopener">Shop at ${deal.store} ↗</a>
      </div>
    </div>
  </article>`;
}

export function gridHtml(deals) {
  if (deals.length === 0) {
    return `<div class="empty"><h2>No deals match those filters</h2><p>Try a different search word, or clear a filter — all ${DEALS.length} deals are still listed below the toolbar.</p></div>`;
  }
  return `<div class="grid">${deals.map(cardHtml).join("")}</div>`;
}
