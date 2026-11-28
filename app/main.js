// main.js — the entry module. It owns the router (hash routes: the grid,
// one page per deal, one compare page per deal) and the toolbar (search,
// category / store / discount filters, sorting). All state lives in the hash,
// so every view is a link.
import { DEALS, CATEGORIES, STORES, DISCOUNT_STEPS } from "./data/deals.js";
import { stateFromHash, hashForState, applyFilters } from "./js/filters.js";
import { sortDeals } from "./js/score.js";
import { gridHtml, cardHtml } from "./js/render.js";
import { detailHtml, compareHtml, notFoundHtml } from "./js/detail.js";
import { dealById, productRows } from "./js/render.js";

const app = document.getElementById("app");
const counter = document.getElementById("counter");

function toolbarHtml(state) {
  const catOptions = CATEGORIES.map((c) => `<option value="${c}"${state.cat === c ? " selected" : ""}>${c}</option>`).join("");
  const storeOptions = STORES.map((s) => `<option value="${s}"${state.store === s ? " selected" : ""}>${s}</option>`).join("");
  const minOptions = DISCOUNT_STEPS.map(
    (m) => `<option value="${m}"${state.min === m ? " selected" : ""}>${m === 0 ? "Any discount" : m + "% off or more"}</option>`,
  ).join("");
  const sortOptions = [
    ["best", "Best deal first"],
    ["discount", "Biggest discount"],
    ["savings", "Biggest saving ($)"],
    ["price-low", "Price: low to high"],
    ["price-high", "Price: high to low"],
  ]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${label}</option>`)
    .join("");
  const active = [];
  if (state.q) active.push(`“${state.q}”`);
  if (state.cat !== "All") active.push(state.cat);
  if (state.store !== "All") active.push(state.store);
  if (state.min > 0) active.push(`${state.min}%+ off`);
  return `<section class="toolbar" aria-label="Find a deal">
    <label class="search-box">Search deals
      <input id="q" type="search" placeholder="Try “airpods”, “Switch 2”, “LEGO”…" value="${state.q.replace(/"/g, "&quot;")}" autocomplete="off">
    </label>
    <label>Category <select id="cat">${catOptions}</select></label>
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="min">${minOptions}</select></label>
    <label>Sort <select id="sort">${sortOptions}</select></label>
    ${active.length ? `<p class="active-filters">Active: ${active.join(" · ")} <a href="#/">Clear all</a></p>` : ""}
  </section>`;
}

function renderGrid(state) {
  const filtered = sortDeals(applyFilters(state), state.sort);
  counter.textContent = `Showing ${filtered.length} of ${DEALS.length} deals · checked Nov 27, 2026`;
  app.innerHTML = toolbarHtml(state) + gridHtml(filtered);
  bindToolbar(state);
}

function bindToolbar(state) {
  const q = document.getElementById("q");
  const cat = document.getElementById("cat");
  const store = document.getElementById("store");
  const min = document.getElementById("min");
  const sort = document.getElementById("sort");
  const push = () => {
    const next = { q: q.value, cat: cat.value, store: store.value, min: Number(min.value), sort: sort.value };
    history.replaceState(null, "", hashForState(next));
    renderGrid(next);
    const box = document.getElementById("q");
    if (document.activeElement === q || q.value) box.focus();
  };
  let timer = 0;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(push, 200);
  });
  [cat, store, min, sort].forEach((el) => el.addEventListener("change", push));
}

// Cover view (#/cover): the three deals the cover screenshot shows — one
// TRUE LOW, one SOLID DEAL and one ROUTINE SALE, three different products in
// three different categories, so the verdicts can be compared at a glance.
// The deals are the verified rows from deals.js, unchanged: TCL 65" S4CF TV
// (Best Buy, TRUE LOW), LEGO Creator Red Panda (Walmart, SOLID DEAL) and the
// Nintendo Switch 2 + Mario Kart World Bundle (Amazon, ROUTINE SALE — the
// routine verdict exists in the verified data only for this bundle and the
// iPad A16, so a three-verdict cover necessarily shows one of those two).
function coverHtml() {
  const picks = ["tcl-65-s4cf-bestbuy", "lego-red-panda-walmart", "switch-2-bundle-amazon"]
    .map((id) => dealById(id))
    .filter(Boolean);
  return `<section class="cover" aria-label="Cover: three verdicts side by side">
    <h1>Three deals, three honest verdicts</h1>
    <p class="cover-sub">The same checks, three different answers. 36 verified deals at 6 stores — Audio, Home, TVs, Toys, Gaming and more. Every price checked Nov 27, 2026.</p>
    <div class="grid cover-grid">${picks.map(cardHtml).join("")}</div>
    <p class="cover-note"><strong>How we check.</strong> Every price was verified against a store page or a dated deal report on Nov 27, 2026. The discount is always computed from the two prices — never typed in. Open the store link and confirm the live price before you buy.</p>
  </section>`;
}

function route() {
  const hash = window.location.hash || "#/";
  const intro = document.querySelector(".intro");
  const footer = document.querySelector("footer");
  const coverMatch = hash.match(/^#\/cover\/?$/);
  if (coverMatch) {
    if (intro) intro.style.display = "none";
    if (footer) footer.style.display = "none";
    counter.textContent = "Cover — one TRUE LOW, one SOLID DEAL, one ROUTINE SALE";
    app.innerHTML = coverHtml();
    window.scrollTo(0, 0);
    return;
  }
  if (intro) intro.style.display = "";
  if (footer) footer.style.display = "";
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)/);
  const compareMatch = hash.match(/^#\/compare\/([\w-]+)/);
  if (dealMatch) {
    const deal = dealById(dealMatch[1]);
    counter.textContent = deal ? `${deal.name} · ${deal.store}` : "Deal not found";
    app.innerHTML = deal ? detailHtml(deal) : notFoundHtml("deal");
    window.scrollTo(0, 0);
    return;
  }
  if (compareMatch) {
    const rows = productRows(compareMatch[1]);
    counter.textContent = rows.length ? `Compare: ${rows[0].name}` : "Deal not found";
    app.innerHTML = rows.length ? compareHtml(compareMatch[1]) : notFoundHtml("compare page");
    window.scrollTo(0, 0);
    return;
  }
  renderGrid(stateFromHash());
}

window.addEventListener("hashchange", route);
route();
