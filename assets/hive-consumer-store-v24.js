/* AYPPA HIVE Store consumer adapter v24.
 * Native DOM adapter only. The host must load this asset after hive-curadoria-runtime-v24.js.
 * It reads only the sanitized owner snapshot and never creates a new UI shell.
 */
(() => {
  "use strict";

  const VERSION = "hive-consumer-store-v24";
  const CONSUMER_ID = "portal.store-v24";
  const RUNTIME = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME;
  const ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
  const SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
  const BRIDGE_ENDPOINT = "/api/hive/owner-session-bridge";
  const CONFIG_ENDPOINT = "/api/broker-config";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const state = { route: null, unsubscribe: null, observer: null, frame: 0, rendering: false, originals: new Map(), accessBound: false };

  function cleanPath(value) {
    const raw = String(value || "/").split(/[?#]/, 1)[0].replace(/\/+/g, "/");
    return raw.length > 1 ? raw.replace(/\/+$/, "") : "/";
  }
  function currentPath() { return cleanPath(globalThis.location?.pathname || "/"); }
  function origin() { return String(globalThis.location?.origin || ""); }
  function normalise(value) { return String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function routeInfo(path = currentPath()) {
    const store = /^\/crm\/lojas\/([^/]+)$/i.exec(path);
    if (store && store[1]) return { path, slug: decodeURIComponent(store[1]).toLowerCase() };
    if (["/r/gandim", "/r/gandin", "/r/mgv"].includes(path)) return { path, slug: path.slice(3) };
    return null;
  }
  function safe(value) { return typeof RUNTIME?.sanitizeValue === "function" ? RUNTIME.sanitizeValue(value) : null; }
  function setText(node, value) {
    if (!node || value === null || value === undefined) return false;
    const text = String(value);
    if (node.textContent === text) return false;
    node.textContent = text;
    return true;
  }
  function remember(node, key) {
    if (!node) return;
    if (!state.originals.has(node)) state.originals.set(node, { text: node.textContent, attrs: new Map() });
    const record = state.originals.get(node);
    if (!record.attrs.has(key)) record.attrs.set(key, node.getAttribute(key));
  }
  function setAttr(node, key, value) {
    if (!node) return;
    remember(node, key);
    if (value === null || value === undefined) node.removeAttribute(key); else node.setAttribute(key, String(value));
  }
  function restore() {
    for (const [node, record] of state.originals) {
      if (!node.isConnected) continue;
      node.textContent = record.text;
      for (const [key, value] of record.attrs) value === null ? node.removeAttribute(key) : node.setAttribute(key, value);
    }
    state.originals.clear();
  }
  function money(row) {
    const amount = Number(row?.price_amount);
    const currency = String(row?.currency_code || "").trim().toUpperCase();
    if (!Number.isFinite(amount) || !/^[A-Z]{3}$/.test(currency)) return null;
    try { return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(amount); } catch { return null; }
  }
  function developmentRows(snapshot) {
    return (Array.isArray(snapshot?.developments) ? snapshot.developments : []).map(safe).filter((row) => row && UUID.test(String(row.id || "")));
  }
  function cards() {
    if (!globalThis.document) return [];
    const selector = [
      ".gandin-collection-grid article[data-gandin-building]",
      ".crm-store-inventory article[data-development-id]",
      ".crm-store-inventory article[data-store-building]",
      ".crm-store-inventory .csp-project-card[data-p2-canonical-development]",
      ".crm-store-inventory .csp-project-card[data-development-id]",
    ].join(",");
    return [...document.querySelectorAll(selector)].filter((node) => !node.matches(".crm-mini,[data-crm-mini]"));
  }
  function cardDevelopment(card, rows) {
    const explicit = String(card.dataset?.developmentId || card.dataset?.p2CanonicalDevelopment || "").toLowerCase();
    if (UUID.test(explicit)) return rows.find((row) => String(row.id).toLowerCase() === explicit) || null;
    const slug = normalise(card.dataset?.gandinBuilding || card.dataset?.storeBuilding || "");
    const title = normalise(card.querySelector(".ayppa-property-title,h2,h3")?.textContent || "");
    return rows.find((row) => {
      const name = normalise(row.display_name);
      return name && ((slug && (name === slug || name.includes(slug) || slug.includes(name))) || (title && name === title));
    }) || null;
  }
  function latestFor(snapshot, development) {
    const units = Array.isArray(development?.units) ? development.units : [];
    return units.map((unit) => safe(snapshot?.latestCommercialRevisionPerUnit?.[unit.id])).filter(Boolean);
  }
  function renderCard(card, development, snapshot, route) {
    const units = Array.isArray(development.units) ? development.units.map(safe).filter(Boolean) : [];
    const commercial = latestFor(snapshot, development);
    const priced = commercial.filter((row) => money(row)).sort((a, b) => Number(b.revision_no) - Number(a.revision_no))[0] || null;
    const title = card.querySelector(".ayppa-property-title,h2,h3");
    const price = card.querySelector("strong");
    const unitSmall = [...card.querySelectorAll("small")].find((node) => /\bunidades?\b/i.test(node.textContent || ""));
    if (title) setText(title, development.display_name);
    if (price && priced) setText(price, `A partir de ${money(priced)}`);
    if (unitSmall) setText(unitSmall, `${units.length} ${units.length === 1 ? "unidade" : "unidades"} · Curadoria owner`);
    setAttr(card, "data-hive-curadoria-development-id", development.id);
    setAttr(card, "data-hive-curadoria-route", route.path);
    return { id: development.id, unitCount: units.length, commercialIds: commercial.map((row) => row.id) };
  }
  function renderNativeTables(rows, snapshot, route) {
    const rendered = [];
    for (const table of document.querySelectorAll(".gandin-sales-table table")) {
      const context = normalise(table.closest(".gandin-sales-table")?.dataset?.salesBuilding || table.closest(".gandim-property")?.querySelector(".ayppa-property-title")?.textContent || "");
      const development = rows.find((row) => normalise(row.display_name) === context || (context && normalise(row.display_name).includes(context)));
      if (!development) continue;
      const units = Array.isArray(development.units) ? development.units.map(safe).filter(Boolean) : [];
      const byCode = new Map(units.map((unit) => [normalise(unit.unit_code), unit]));
      for (const tr of table.querySelectorAll("tbody tr")) {
        const key = normalise(tr.querySelector("td")?.textContent || "");
        const unit = byCode.get(key);
        if (!unit) continue;
        const latest = safe(snapshot.latestCommercialRevisionPerUnit?.[unit.id]);
        const cells = tr.querySelectorAll("td");
        if (latest && cells[1] && latest.availability_code !== null) setText(cells[1], latest.availability_code);
        if (unit.area_m2 !== null && cells[2]) setText(cells[2], `${unit.area_m2} m²`);
        if (latest && cells[4] && money(latest)) setText(cells[4], money(latest));
        setAttr(tr, "data-hive-curadoria-unit-id", unit.id);
        setAttr(tr, "data-hive-curadoria-route", route.path);
        rendered.push({ id: development.id, unitId: unit.id });
      }
    }
    return rendered;
  }
  function render(snapshot, route) {
    if (!snapshot || state.route?.path !== route.path || !globalThis.document || state.rendering) return;
    state.rendering = true;
    try {
      const rows = developmentRows(snapshot);
      const rendered = [];
      for (const card of cards()) {
        const development = cardDevelopment(card, rows);
        if (development) rendered.push(renderCard(card, development, snapshot, route));
      }
      rendered.push(...renderNativeTables(rows, snapshot, route));
      if (rendered.length && snapshot.ownerId && route.path === currentPath()) {
        const ids = [...new Set(rendered.map((item) => item.id))];
        const detail = { version: VERSION, consumerId: CONSUMER_ID, route: route.path, ownerId: snapshot.ownerId, renderedCount: rendered.length, developmentIds: ids };
        globalThis.dispatchEvent?.(new CustomEvent("ayppa:hive-consumer-store-rendered", { detail }));
        const callback = globalThis.__AYPPA_HIVE_STORE_CONSUMER__?.onRendered;
        if (typeof callback === "function") callback(detail);
      }
    } finally { state.rendering = false; }
  }
  function schedule(snapshot, route) {
    if (state.frame || !globalThis.requestAnimationFrame) return;
    state.frame = requestAnimationFrame(() => { state.frame = 0; render(snapshot, route); });
  }
  function onRuntimeEvent(event) {
    if (!state.route || event?.context?.route !== state.route.path) return;
    if (event.type === "snapshot" && event.snapshot) schedule(event.snapshot, state.route);
  }
  function bindExplicitAccess() {
    if (state.accessBound || !globalThis.document) return;
    state.accessBound = true;
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-owner-access],[data-curadoria-access],button[aria-label*="Perfil" i],a[aria-label*="Perfil" i]') : null;
      if (!target || !routeInfo() || !RUNTIME?.requestOwnerAccess) return;
      void RUNTIME.requestOwnerAccess().catch(() => {});
    });
  }
  function teardown() {
    if (state.frame) cancelAnimationFrame(state.frame);
    state.frame = 0;
    state.observer?.disconnect(); state.observer = null;
    state.unsubscribe?.(); state.unsubscribe = null;
    restore();
    if (state.route) RUNTIME?.clear?.();
    state.route = null;
  }
  async function start(route) {
    if (!RUNTIME) return;
    if (state.route?.path === route.path) return;
    teardown();
    state.route = route;
    const settings = { consumerId: CONSUMER_ID, allowedOrigins: [origin()], allowedRoutes: [route.path], supabaseOrigin: SUPABASE_ORIGIN, admOrigin: ADM_ORIGIN, bridgeEndpoint: BRIDGE_ENDPOINT, configEndpoint: CONFIG_ENDPOINT, allowlistTable: "ayppa_owner_access", allowlistSelect: "user_id,owner_email,enabled" };
    RUNTIME.configure(settings);
    state.unsubscribe = RUNTIME.subscribe(onRuntimeEvent);
    state.observer = new MutationObserver(() => { const snapshot = RUNTIME.getSnapshot(settings); if (snapshot) schedule(snapshot, route); });
    const root = document.body || document.documentElement;
    if (root) state.observer.observe(root, { childList: true, subtree: true });
    try {
      const result = await RUNTIME.ensureSession(settings);
      if (state.route?.path === route.path && result?.status === "authenticated" && result.snapshot) schedule(result.snapshot, route);
    } catch {}
  }
  function sync() { const route = routeInfo(); route ? void start(route) : teardown(); }
  function install() {
    if (!RUNTIME || !globalThis.document) return;
    bindExplicitAccess();
    globalThis.addEventListener?.("popstate", sync);
    globalThis.addEventListener?.("hashchange", sync);
    globalThis.addEventListener?.("ayppa:route-change", sync);
    sync();
  }

  globalThis.__AYPPA_HIVE_STORE_CONSUMER__ = Object.freeze({ version: VERSION, consumerId: CONSUMER_ID, requestOwnerAccess(options) { return RUNTIME?.requestOwnerAccess?.({ ...options, consumerId: CONSUMER_ID, route: currentPath(), allowedOrigins: [origin()], allowedRoutes: [currentPath()] }); }, teardown, sync });
  install();
})();
