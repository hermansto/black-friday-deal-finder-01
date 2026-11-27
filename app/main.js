// main.js — the entry module. It owns the router (hash routes: the grid,
// one page per deal, one compare page per deal) and the toolbar (search,
// category / store / discount filters, sorting). All state lives in the hash,
// so every view is a link.
import { DEALS, CATEGORIES, STORES, DISCOUNT_STEPS } from "./data/deals.js";
import { stateFromHash, hashForState, applyFilters } from "./js/filters.js";
import { sortDeals } from "./js/score.js";
import { gridHtml } from "./js/render.js";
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

function route() {
  const hash = window.location.hash || "#/";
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
