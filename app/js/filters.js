// filters.js — the finder's state. Filters live in the URL hash so a view can
// be linked, reloaded and screenshotted: `#/?q=airpods&cat=Audio&store=Amazon
// &min=40&sort=best`. Reading the hash is the only input; writing it (with
// history.replaceState) is the only output.
import { DEALS } from "../data/deals.js";
import { discountPct } from "./score.js";

export const DEFAULT_STATE = { q: "", cat: "All", store: "All", min: 0, sort: "best" };

export function stateFromHash() {
  const state = { ...DEFAULT_STATE };
  const raw = window.location.hash.replace(/^#\/\??/, "");
  const params = new URLSearchParams(raw);
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.cat = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min > 0) state.min = min;
  if (params.get("sort")) state.sort = params.get("sort");
  return state;
}

export function hashForState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat && state.cat !== "All") params.set("cat", state.cat);
  if (state.store && state.store !== "All") params.set("store", state.store);
  if (state.min > 0) params.set("min", String(state.min));
  if (state.sort && state.sort !== "best") params.set("sort", state.sort);
  const query = params.toString();
  return "#/" + (query ? "?" + query : "");
}

export function applyFilters(state) {
  const needle = state.q.trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (needle) {
      const hay = `${deal.name} ${deal.brand} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.min > 0 && discountPct(deal) < state.min) return false;
    return true;
  });
}
