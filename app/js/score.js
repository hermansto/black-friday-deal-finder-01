// score.js — every number the site shows about a deal, computed from the two
// prices in deals.js. Nothing here is typed in by hand: the discount, the
// saving and the 0-100 deal score all derive from `sale` and `was`.
export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.sale) return 0;
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

// What `was` means — not every "was" is a past sale price. The label is
// shown wherever the was-price appears, so a comparison price or a 90-day
// average is never passed off as a list price.
export function wasLabel(deal) {
  if (deal.wasKind === "comparison") return "Comparison price";
  if (deal.wasKind === "avg90") return "90-day average";
  return "Usual price";
}

// Honest discount: how far the sale price sits below the 90-day average,
// where one is recorded. (eufy C28: 53% off list, but only 31% below the
// $552.02 average — both numbers are shown.)
export function avgPct(deal) {
  if (!deal.avg90 || deal.avg90 <= deal.sale) return 0;
  return Math.round(((deal.avg90 - deal.sale) / deal.avg90) * 100);
}

export function savings(deal) {
  return Math.max(0, +(deal.was - deal.sale).toFixed(2));
}

// Deal score, 0-100: mostly the discount depth, plus a bonus for a verified
// true low and a small bonus for a big dollar saving (capped, so a TV does
// not outrank a great small deal on dollars alone).
export function dealScore(deal) {
  const pct = discountPct(deal);
  const verdictBonus = deal.verdict === "true-low" ? 25 : deal.verdict === "solid" ? 12 : 0;
  const dollarBonus = Math.min(10, savings(deal) / 25);
  return Math.min(100, Math.round(pct * 1.1 + verdictBonus + dollarBonus));
}

export const VERDICTS = {
  "true-low": { label: "TRUE LOW", hint: "Lowest price we could verify" },
  solid: { label: "SOLID DEAL", hint: "A real cut, fairly priced" },
  routine: { label: "ROUTINE SALE", hint: "Discounted, but seen before" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] || VERDICTS.solid;
}

// "Best first" ordering: score desc, then bigger dollar saving, then name.
export function sortDeals(deals, mode) {
  const list = deals.slice();
  if (mode === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  } else if (mode === "price-low") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (mode === "price-high") {
    list.sort((a, b) => b.sale - a.sale);
  } else if (mode === "savings") {
    list.sort((a, b) => savings(b) - savings(a));
  } else {
    list.sort((a, b) => dealScore(b) - dealScore(a) || savings(b) - savings(a) || a.name.localeCompare(b.name));
  }
  return list;
}
