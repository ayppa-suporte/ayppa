/* AYPPA HIVE Curadoria consumer: 360 GlobalMap / Comparison / Estate Global. */
(() => {
  "use strict";

  const VERSION = "hive-consumer-global-map-v24";
  const CONSUMER_ID = "portal.360-global-map";
  const ROUTES = new Set(["/360/global-map", "/global-map", "/360/comparison", "/360/estate-global"]);
  const ORIGINS = [
    "https://ayppa-portal-novo.vercel.app",
    "https://ayppa-portal-novo-git-preview-40bd2a-gilsonsilveiraduarte-9309.vercel.app",
  ];
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const state = {
    active: false, runtime: null, settings: null, snapshot: null, unsubscribe: null,
    observer: null, frame: 0, mutating: false, lastRendered: null, originals: new Map(), route: null,
  };

  const path = () => (globalThis.location?.pathname || "/").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
  const onTarget = () => ROUTES.has(path());
  const text = (value) => typeof value === "string" ? value.replace(/\u0000/g, "").trim() : "";
  const safeNumber = (value) => value === null || value === undefined || value === "" ? null : Number.isFinite(Number(value)) ? Number(value) : null;
  const clean = (value) => text(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const setText = (node, value) => { if (node) { remember(node, "textContent", () => node.textContent, (next) => { node.textContent = next; }); node.textContent = String(value ?? "—"); } };
  const setInlineText = (node, value) => { if (node) { remember(node, "innerHTML", () => node.innerHTML, (next) => { node.innerHTML = next; }); const textNodes = [...node.childNodes].filter((child) => child.nodeType === 3); if (textNodes.length) { textNodes[0].textContent = String(value ?? "—"); textNodes.slice(1).forEach((child) => child.remove()); } else node.append(document.createTextNode(String(value ?? "—"))); } };
  const setAttr = (node, name, value) => { if (node) { remember(node, `attr:${name}`, () => node.getAttribute(name), (next) => { if (next === null) node.removeAttribute(name); else node.setAttribute(name, next); }); if (value === null || value === undefined) node.removeAttribute(name); else node.setAttribute(name, String(value)); } };
  function remember(node, key, read, restore) {
    if (!state.originals.has(node)) state.originals.set(node, []);
    const entries = state.originals.get(node);
    if (!entries.some((entry) => entry.key === key)) entries.push({ key, value: read(), restore });
  }
  function restore() {
    for (const [node, entries] of state.originals) for (const entry of entries) { try { entry.restore(entry.value); } catch {} }
    state.originals.clear();
  }
  function sanitize(value) {
    try { return typeof state.runtime?.sanitizeValue === "function" ? state.runtime.sanitizeValue(value) : null; } catch { return null; }
  }
  function rows(snapshot, key) { const value = sanitize(snapshot?.[key]); return Array.isArray(value) ? value.filter((row) => row && typeof row === "object" && !Array.isArray(row)) : []; }
  function money(amount, currency) {
    const value = safeNumber(amount); const code = text(currency).toUpperCase();
    if (value === null || !/^[A-Z]{3}$/.test(code)) return null;
    try { return new Intl.NumberFormat("pt-BR", { style: "currency", currency: code, maximumFractionDigits: 2 }).format(value); } catch { return null; }
  }
  function latestForDevelopment(snapshot, developmentId, units) {
    const unitIds = new Set(units.filter((row) => row.development_id === developmentId && UUID.test(text(row.id))).map((row) => row.id));
    const commercial = rows(snapshot, "commercialVersions").filter((row) => row.development_id === developmentId || (row.unit_id && unitIds.has(row.unit_id)));
    return commercial.sort((a, b) => Number(b.revision_no) - Number(a.revision_no) || text(b.created_at).localeCompare(text(a.created_at)) || text(b.id).localeCompare(text(a.id)))[0] || null;
  }
  function developmentView(snapshot) {
    const developments = rows(snapshot, "developments").filter((row) => UUID.test(text(row.id)));
    const units = rows(snapshot, "units");
    return developments.map((development) => {
      const scopedUnits = units.filter((unit) => unit.development_id === development.id);
      const latest = latestForDevelopment(snapshot, development.id, scopedUnits);
      const area = scopedUnits.length === 1 ? safeNumber(scopedUnits[0].area_m2) : null;
      return { development, units: scopedUnits, latest, price: money(latest?.price_amount, latest?.currency_code), area };
    });
  }
  function visible(node) {
    if (!node?.isConnected || node.hidden || node.getAttribute("aria-hidden") === "true") return false;
    const style = globalThis.getComputedStyle?.(node); return !style || (style.display !== "none" && style.visibility !== "hidden");
  }
  function rootFor(route) {
    if (route === "/360/comparison") return document.querySelector("main.comparison-page");
    if (route === "/360/estate-global") return document.querySelector("main.estate-global-page");
    return document.querySelector("main.map-reference-page");
  }
  function cityMatch(view, city) { return clean(view.development.city) === clean(city); }
  function uniqueCity(views, city) { const matches = views.filter((view) => cityMatch(view, city)); return matches.length === 1 ? matches[0] : null; }
  function location(view) { return [view.development.city, view.development.state_code, view.development.country_code].map(text).filter(Boolean).join(" · ") || "—"; }
  function details(view) {
    const count = view.units.length;
    if (!count) return "—";
    return view.area === null ? `${count} ${count === 1 ? "unidade" : "unidades"}` : `${view.area} m² · ${count} ${count === 1 ? "unidade" : "unidades"}`;
  }
  function mark(node) { setAttr(node, "data-hive-curadoria-source", "owner-canonical"); }
  function bindMap(views) {
    const rendered = new Set();
    for (const pin of document.querySelectorAll(".map-pin-group[data-city]")) {
      const matches = views.filter((view) => cityMatch(view, pin.dataset.city));
      if (matches.length) {
        const count = matches.reduce((total, view) => total + view.units.length, 0);
        setAttr(pin, "data-properties-count", count); mark(pin);
        const coordinate = matches.length === 1 ? [safeNumber(matches[0].development.latitude), safeNumber(matches[0].development.longitude)] : [null, null];
        if (coordinate[0] !== null && coordinate[1] !== null) { setAttr(pin, "data-lat", coordinate[0]); setAttr(pin, "data-lon", coordinate[1]); setAttr(pin, "data-lng", coordinate[1]); }
        setText(pin.querySelector(".map-globe-cluster-number"), count);
      }
    }
    for (const card of document.querySelectorAll(".map-reference-city[data-city]")) {
      const view = uniqueCity(views, card.dataset.city); if (!view || !visible(card)) continue;
      setText(card.querySelector(".map-reference-price"), view.price); setText(card.querySelector(".analysis-card-details"), `${text(view.development.display_name) || "—"} · ${location(view)}`); mark(card); rendered.add(view.development.id);
    }
    const collection = document.querySelector(".map-country-collections");
    if (collection && visible(collection) && views.length) { setText(collection.querySelector(":scope > p"), `${views.reduce((total, view) => total + view.units.length, 0)} imóveis na Curadoria`); mark(collection); }
    return rendered;
  }
  function bindComparison(views) {
    const rendered = new Set();
    for (const card of document.querySelectorAll(".comparison-city-card[data-city]")) {
      const view = uniqueCity(views, card.dataset.city); if (!view || !visible(card)) continue;
      setText(card.querySelector(".comparison-property-price strong"), view.price);
      setInlineText(card.querySelector(".comparison-property-details"), `${details(view)} · ${location(view)}`);
      const metric = card.querySelector('[data-metric="price-per-m2"] .comparison-metric-value');
      const pricePerM2 = view.price && view.area !== null && view.latest ? money(safeNumber(view.latest.price_amount) / view.area, view.latest.currency_code) : null;
      setText(metric, pricePerM2);
      mark(card); rendered.add(view.development.id);
    }
    return rendered;
  }
  function bindEstate(views) {
    const rendered = new Set();
    const sales = document.querySelector(".estate-global-sales");
    const heading = sales?.querySelector("header h2");
    const city = sales?.querySelector("header p")?.textContent || "";
    const view = uniqueCity(views, city) || uniqueCity(views, "Itapema");
    if (!view || !sales || !visible(sales)) return rendered;
    setText(heading, text(view.development.display_name) || "—");
    setInlineText(sales.querySelector("header p"), location(view));
    setText(sales.querySelector(".estate-global-price strong"), view.price);
    setText(sales.querySelector(".estate-global-price p"), details(view));
    setText(sales.querySelector(".estate-global-ribbon"), "—");
    setText(sales.querySelector(".estate-global-finance-box p"), "—");
    for (const stat of sales.querySelectorAll(".estate-stat .estate-stat-copy strong")) setText(stat, stat.closest(".estate-stat")?.dataset.metric === "price" && view.price && view.area !== null ? money(safeNumber(view.latest?.price_amount) / view.area, view.latest?.currency_code) : null);
    for (const value of document.querySelectorAll(".estate-roi-label strong")) setText(value, null);
    mark(sales); rendered.add(view.development.id); return rendered;
  }
  function emitRendered(root, ids) {
    if (!root || !ids.size || document.hidden || !visible(root)) return;
    globalThis.dispatchEvent(new CustomEvent("ayppa:hive-consumer-global-map-rendered", { detail: { version: VERSION, consumerId: CONSUMER_ID, route: path(), count: ids.size, ids: [...ids].filter((id) => UUID.test(id)).sort() } }));
  }
  function render() {
    state.frame = 0; if (!state.active || state.mutating || !state.snapshot || document.hidden) return;
    const root = rootFor(path()); if (!root || !visible(root) || state.lastRendered === state.snapshot) return;
    const views = developmentView(state.snapshot); if (!views.length) { state.lastRendered = state.snapshot; return; }
    state.mutating = true; state.observer?.disconnect();
    try {
      const ids = path() === "/360/comparison" ? bindComparison(views) : path() === "/360/estate-global" ? bindEstate(views) : bindMap(views);
      if (ids.size) {
        const button = root.querySelector(".crm-ecosystem-key[data-action='crm-inventory']"); setText(button, `IMOB CRM · ${ids.size} ${ids.size === 1 ? "listing" : "listings"}`); mark(button);
        state.lastRendered = state.snapshot; emitRendered(root, ids);
      }
    } finally { state.mutating = false; if (state.active && state.observer && document.body) state.observer.observe(document.body, { childList: true, subtree: true }); }
  }
  const schedule = () => { if (!state.frame && state.active) state.frame = requestAnimationFrame(render); };
  function clearPrivate() { state.snapshot = null; state.lastRendered = null; restore(); }
  function onRuntimeEvent(event) {
    if (!state.active || event?.context?.route !== path()) return;
    if (event.type === "snapshot" && event.snapshot) { state.snapshot = event.snapshot; state.lastRendered = null; schedule(); }
    if (event.type === "session" && ["anonymous", "cleared", "rejected"].includes(event.status)) clearPrivate();
  }
  function accessClick(event) {
    if (!state.active || !state.runtime?.requestOwnerAccess) return;
    const button = event.target instanceof Element ? event.target.closest(".crm-ecosystem-key[data-action='crm-inventory']") : null;
    if (!button || state.runtime.getSnapshot?.(state.settings)) return;
    event.preventDefault(); event.stopImmediatePropagation(); void state.runtime.requestOwnerAccess(state.settings).catch(() => {});
  }
  function visibilityChange() { if (!document.hidden) schedule(); }
  function deactivate() {
    state.active = false; state.route = null; state.unsubscribe?.(); state.unsubscribe = null; state.observer?.disconnect(); state.observer = null; if (state.frame) cancelAnimationFrame(state.frame); state.frame = 0; document.removeEventListener("click", accessClick, true); document.removeEventListener("visibilitychange", visibilityChange); clearPrivate();
  }
  function activate() {
    if (!onTarget() || state.active) return;
    const runtime = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME; if (!runtime) return;
    state.runtime = runtime; state.route = path(); state.settings = { consumerId: CONSUMER_ID, allowedOrigins: ORIGINS.slice(), allowedRoutes: [...ROUTES], supabaseOrigin: "https://geihhulnvqzmhzetpbnj.supabase.co", admOrigin: "https://ayppa-painel-adm.vercel.app", bridgeEndpoint: "/api/hive/owner-session-bridge", configEndpoint: "/api/broker-config", allowlistTable: "ayppa_owner_access", allowlistSelect: "user_id,owner_email,enabled", route: state.route };
    try { runtime.configure(state.settings); } catch { return; }
    state.active = true; state.unsubscribe = runtime.subscribe(onRuntimeEvent); document.addEventListener("click", accessClick, true); document.addEventListener("visibilitychange", visibilityChange); state.observer = new MutationObserver(() => { if (!state.mutating) schedule(); }); if (document.body) state.observer.observe(document.body, { childList: true, subtree: true });
    void runtime.ensureSession(state.settings).then((result) => { if (state.active && result?.status === "authenticated" && result.snapshot) { state.snapshot = result.snapshot; schedule(); } }).catch(() => { if (state.active) clearPrivate(); });
  }
  function syncRoute() { const next = onTarget() ? path() : null; if (!next) { if (state.active) deactivate(); return; } if (state.active && state.route !== next) deactivate(); activate(); if (state.active) schedule(); }
  function installRouteLifecycle() {
    const events = ["popstate", "hashchange", "ayppa:route-change"];
    events.forEach((name) => globalThis.addEventListener(name, syncRoute));
    const observer = new MutationObserver(syncRoute); if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  }
  function boot() { installRouteLifecycle(); syncRoute(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
})();
