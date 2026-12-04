/*
 * HIVE Curadoria consumer adapter v24 — Store/Digital Twin maps.
 * No data source, UI shell, CSS, storage or ACK RPC lives here.
 * Load after hive-curadoria-runtime-v24.js and the existing renderer.
 */
(() => {
  "use strict";
  const VERSION = "hive-consumer-store-map-v24";
  if (globalThis.__AYPPA_HIVE_STORE_MAP_ADAPTER__?.version === VERSION) return;

  const RUNTIME = "AYPPA_HIVE_CURADORIA_RUNTIME";
  const SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
  const ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
  const DEFAULT_ORIGINS = Object.freeze([
    "https://ayppa-portal-novo.vercel.app",
    "https://ayppa-portal-novo-git-preview-40bd2a-gilsonsilveiraduarte-9309.vercel.app",
    "https://www.ayppa.com",
    "https://ayppa.com",
    "https://ayppa.vercel.app",
  ]);
  const ESTATE_ROUTE = "/estate/mapa";
  const STORE_ROUTE = /^\/crm\/lojas\/([a-z0-9][a-z0-9-]*)\/mapa$/i;
  const state = {
    active: false, route: null, runtime: null, snapshot: null, ownerId: null,
    unsubscribe: null, observer: null, frame: 0, token: 0, rendered: null,
    mutating: false, historyInstalled: false, accessBindings: [], originals: new Map(),
  };

  const cleanPath = (value) => {
    const raw = String(value || "/").split("?")[0].split("#")[0].replace(/\/+/g, "/");
    return raw.length > 1 ? raw.replace(/\/+$/, "") : "/";
  };
  const path = () => cleanPath(globalThis.location?.pathname || "/");
  const routeInfo = (value = path()) => {
    const route = cleanPath(value);
    if (route === ESTATE_ROUTE) return { route, kind: "estate", slug: null };
    const match = STORE_ROUTE.exec(route);
    return match ? { route, kind: "store", slug: decodeSlug(match[1]) } : null;
  };
  function decodeSlug(value) { try { return decodeURIComponent(value).toLowerCase(); } catch { return null; } }
  const finite = (value) => Number.isFinite(Number(value)) ? Number(value) : null;
  const normalise = (value) => String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const compact = (value) => normalise(value).replace(/[^a-z0-9]/g, "");
  const text = (value) => typeof value === "string" ? value.replace(/\u0000/g, "").trim() : "";
  const safe = (value) => state.runtime?.sanitizeValue ? state.runtime.sanitizeValue(value) : value;
  const setText = (node, value) => { if (node && node.textContent !== String(value)) node.textContent = String(value); };
  const visible = (node) => Boolean(node && node.isConnected !== false && globalThis.document?.visibilityState !== "hidden");

  function currentSettings(info) {
    const configured = globalThis.__AYPPA_HIVE_CURADORIA_RUNTIME_CONFIG__ || {};
    const origins = Array.isArray(configured.allowedOrigins) && configured.allowedOrigins.length ? configured.allowedOrigins : DEFAULT_ORIGINS;
    return {
      consumerId: "portal.store-map-v24",
      allowedOrigins: origins.slice(),
      allowedRoutes: [info.route],
      publishableKey: configured.publishableKey,
      supabaseOrigin: SUPABASE_ORIGIN,
      admOrigin: ADM_ORIGIN,
      bridgeEndpoint: "/api/hive/owner-session-bridge",
      configEndpoint: "/api/broker-config",
      allowlistTable: "ayppa_owner_access",
      allowlistSelect: "user_id,owner_email,enabled",
    };
  }

  function developmentRows(snapshot, info) {
    const developments = Array.isArray(snapshot?.developments) ? snapshot.developments : [];
    const developers = new Map((snapshot.developers || []).map((row) => [row.id, row]));
    const scoped = developments.filter((development) => {
      if (info.kind === "estate") return true;
      const developer = development.developer || developers.get(development.developer_id);
      const name = compact(developer?.display_name);
      const slug = compact(info.slug);
      return Boolean(name && slug && (name === slug || name.includes(slug)));
    });
    return scoped.map((development) => {
      const units = Array.isArray(development.units) ? development.units : (snapshot.units || []).filter((row) => row.development_id === development.id);
      return safe({
        id: development.id,
        display_name: development.display_name,
        developer_id: development.developer_id ?? null,
        developer: development.developer ?? developers.get(development.developer_id) ?? null,
        city: development.city ?? null,
        state_code: development.state_code ?? null,
        country_code: development.country_code ?? null,
        latitude: development.latitude ?? null,
        longitude: development.longitude ?? null,
        units: units.map((unit) => ({ id: unit.id, unit_code: unit.unit_code ?? null, area_m2: unit.area_m2 ?? null })),
      });
    }).filter((row) => row && text(row.display_name) && finite(row.latitude) !== null && finite(row.longitude) !== null);
  }

  function project(latitude, longitude) {
    const lat = Math.max(-90, Math.min(90, finite(latitude)));
    const lon = Math.max(-180, Math.min(180, finite(longitude)));
    return { x: ((lon + 180) / 360) * 520, y: ((90 - lat) / 180) * 520 };
  }
  function svgElement(name) { return document.createElementNS("http://www.w3.org/2000/svg", name); }
  function renderPins(svg, rows) {
    if (!svg) return;
    svg.querySelectorAll("[data-hive-store-map-owned-pin]").forEach((node) => node.remove());
    if (!rows.length) return;
    const layer = svgElement("g"); layer.setAttribute("class", "hive-consumer-store-map-pins"); layer.dataset.hiveStoreMapOwnedPin = "true";
    rows.forEach((row) => {
      const point = project(row.latitude, row.longitude); const group = svgElement("g");
      group.setAttribute("class", "map-pin-group"); group.setAttribute("role", "img");
      group.setAttribute("aria-label", text(row.display_name)); group.dataset.hiveStoreMapOwnedPin = "true";
      group.dataset.hiveDevelopmentId = row.id; group.dataset.lat = String(row.latitude); group.dataset.lng = String(row.longitude);
      const circle = svgElement("circle"); circle.setAttribute("class", "map-geopoint"); circle.setAttribute("cx", String(point.x)); circle.setAttribute("cy", String(point.y)); circle.setAttribute("r", "4"); circle.setAttribute("fill", "#D4AF37");
      group.appendChild(circle); group.addEventListener("click", () => focusDevelopment(row.id)); layer.appendChild(group);
    });
    svg.appendChild(layer);
  }
  function card(row, kind) {
    const article = document.createElement("article"); article.className = kind === "estate" ? "ecm-selection-card hive-consumer-store-map-card" : "dt-card hive-consumer-store-map-card";
    article.dataset.hiveStoreMapOwned = "true"; article.dataset.hiveDevelopmentId = row.id; article.tabIndex = 0;
    const title = document.createElement("h3"); title.textContent = text(row.display_name);
    const count = document.createElement("p"); const units = row.units || []; count.textContent = `${units.length} ${units.length === 1 ? "unidade" : "unidades"} · Curadoria owner`;
    const location = [text(row.city), text(row.state_code), text(row.country_code)].filter(Boolean).join(" · ");
    article.append(title, count); if (location) { const place = document.createElement("small"); place.textContent = location; article.appendChild(place); }
    article.addEventListener("click", () => focusDevelopment(row.id)); article.addEventListener("keydown", (event) => { if (["Enter", " "].includes(event.key)) { event.preventDefault(); focusDevelopment(row.id); } });
    return article;
  }
  function focusDevelopment(id) {
    const node = [...document.querySelectorAll("[data-hive-store-map-owned][data-hive-development-id]")].find((item) => item.dataset.hiveDevelopmentId === String(id));
    node?.scrollIntoView?.({ block: "nearest" }); node?.focus?.();
  }
  function remember(node) { if (node && !state.originals.has(node)) state.originals.set(node, { text: node.textContent, hidden: node.hidden }); }
  function removeOwned() {
    document.querySelectorAll("[data-hive-store-map-owned]").forEach((node) => node.remove());
    document.querySelectorAll("[data-hive-store-map-owned-pin]").forEach((node) => node.remove());
    for (const [node, original] of state.originals) { if (node.isConnected) { node.textContent = original.text; node.hidden = original.hidden; } }
    state.originals.clear(); state.rendered = null;
  }
  function renderEstate(root, rows) {
    const slot = root.querySelector(".ecm-selection-slot.dt-pin-index"); const aside = root.querySelector(".ecm-interest"); if (!slot || !aside) return null;
    const empty = aside.querySelector(".ecm-empty"); const hint = slot.querySelector(".ecm-map-hint"); remember(empty); remember(hint); if (empty) empty.hidden = rows.length > 0; if (hint) hint.hidden = rows.length > 0;
    const summary = document.createElement("button"); summary.type = "button"; summary.className = "ecm-selection-card hive-consumer-store-map-card"; summary.dataset.hiveStoreMapOwned = "true"; summary.textContent = `${rows.length} ${rows.length === 1 ? "empreendimento" : "empreendimentos"} · Curadoria owner`; summary.addEventListener("click", () => aside.focus()); slot.appendChild(summary);
    const list = document.createElement("section"); list.className = "ecm-owner-list"; list.dataset.hiveStoreMapOwned = "true"; rows.forEach((row) => list.appendChild(card(row, "estate"))); aside.appendChild(list);
    renderPins(root.querySelector(".map-overlay"), rows); return list;
  }
  function renderStore(root, rows) {
    const index = root.querySelector(".dt-pin-index"); const list = root.querySelector(".dt-list"); if (!index || !list) return null;
    const count = root.querySelector(".dt-count"); const empty = list.querySelector(".dt-empty"); const nativeIndex = index.querySelector(".ecm-map-hint") || index.querySelector("span"); remember(count); remember(empty); remember(nativeIndex); if (count) setText(count, `${rows.length} ${rows.length === 1 ? "empreendimento geolocalizado" : "empreendimentos geolocalizados"} · Curadoria owner`); if (empty) empty.hidden = rows.length > 0; if (nativeIndex) nativeIndex.hidden = rows.length > 0;
    const listNode = document.createElement("section"); listNode.className = "dt-owner-list"; listNode.dataset.hiveStoreMapOwned = "true"; rows.forEach((row) => listNode.appendChild(card(row, "store"))); list.appendChild(listNode);
    const summary = document.createElement("span"); summary.className = "hive-consumer-store-map-summary"; summary.dataset.hiveStoreMapOwned = "true"; summary.textContent = `${rows.length} ${rows.length === 1 ? "empreendimento" : "empreendimentos"} visíveis no mapa`; index.appendChild(summary);
    renderPins(root.querySelector(".map-overlay"), rows); return listNode;
  }
  function renderedDetail(info, rows, host) {
    if (!state.ownerId || !state.snapshot || !visible(host)) return;
    const unitIds = rows.flatMap((row) => (row.units || []).map((unit) => unit.id));
    const detail = safe({ consumerId: "portal.store-map-v24", route: info.route, ownerId: state.ownerId, developmentCount: rows.length, developmentIds: rows.map((row) => row.id), unitCount: unitIds.length, unitIds, renderedSelector: host.className || host.id || null });
    if (typeof globalThis.__AYPPA_HIVE_STORE_MAP_ON_RENDERED__ === "function") globalThis.__AYPPA_HIVE_STORE_MAP_ON_RENDERED__(detail);
    if (typeof globalThis.CustomEvent === "function") globalThis.dispatchEvent(new CustomEvent("ayppa:hive-store-map-rendered", { detail }));
  }
  function syncDom() {
    state.frame = 0; if (!state.active || state.mutating || !state.snapshot) return;
    const info = routeInfo(state.route); const root = info?.kind === "estate" ? document.querySelector(".ecm-map-panel") : document.querySelector(".dt-map-panel"); if (!root) return;
    if (state.rendered?.root === root && state.rendered.token === state.token && root.querySelector("[data-hive-store-map-owned]")) return;
    const rows = developmentRows(state.snapshot, info); state.mutating = true; try { removeOwned(); const host = info.kind === "estate" ? renderEstate(root, rows) : renderStore(root, rows); state.rendered = { root, token: state.token }; renderedDetail(info, rows, host); } finally { state.mutating = false; }
  }
  function schedule() { if (!state.active || state.frame) return; state.frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(syncDom) : (syncDom(), 0); }

  function bindAccessControl() {
    state.accessBindings.forEach(([node, handler]) => node.removeEventListener("click", handler)); state.accessBindings = [];
    const candidates = document.querySelectorAll(".dt-header nav button, button[aria-label*='Curadoria' i], button[aria-label*='owner' i], button[aria-label*='privad' i]");
    candidates.forEach((node) => {
      const label = `${node.textContent || ""} ${node.getAttribute("aria-label") || ""}`.toLowerCase(); if (!/(acervo curado|curadoria|owner|privad)/i.test(label)) return;
      const handler = () => { void state.runtime?.requestOwnerAccess?.(currentSettings(routeInfo(state.route))).catch(() => {}); }; node.addEventListener("click", handler); state.accessBindings.push([node, handler]);
    });
  }
  function onRuntimeEvent(event) {
    if (!state.active || event?.context?.route !== state.route) return;
    if (event.type === "snapshot" && event.snapshot) { state.snapshot = event.snapshot; state.ownerId = event.snapshot.ownerId || null; state.token += 1; schedule(); return; }
    if (event.type === "session" && ["anonymous", "cleared", "rejected"].includes(event.status)) { state.snapshot = null; state.ownerId = null; state.token += 1; state.mutating = true; try { removeOwned(); } finally { state.mutating = false; } }
  }
  async function enter(info) {
    const runtime = globalThis[RUNTIME]; if (!runtime?.configure || !runtime?.ensureSession || !runtime?.subscribe) return;
    state.runtime = runtime; state.active = true; state.route = info.route; state.snapshot = null; state.ownerId = null; state.token += 1;
    runtime.configure(currentSettings(info)); state.unsubscribe = runtime.subscribe(onRuntimeEvent);
    if (!state.observer && document.body && typeof MutationObserver === "function") { state.observer = new MutationObserver(() => { if (!state.mutating) { bindAccessControl(); schedule(); } }); state.observer.observe(document.body, { childList: true, subtree: true }); }
    bindAccessControl(); schedule();
    try { const result = await runtime.ensureSession(currentSettings(info)); if (state.active && state.route === info.route && result?.status === "authenticated" && result.snapshot) { state.snapshot = result.snapshot; state.ownerId = result.ownerId || result.snapshot.ownerId || null; state.token += 1; schedule(); } } catch {}
  }
  function leave() {
    if (!state.active) return; state.active = false; state.unsubscribe?.(); state.unsubscribe = null; state.observer?.disconnect(); state.observer = null; state.accessBindings.forEach(([node, handler]) => node.removeEventListener("click", handler)); state.accessBindings = [];
    state.mutating = true; try { removeOwned(); } finally { state.mutating = false; }
    state.runtime?.clear?.(); state.runtime = null; state.snapshot = null; state.ownerId = null; state.route = null; state.token += 1;
  }
  function syncRoute() { const info = routeInfo(); if (!info) { leave(); return; } if (state.active && state.route === info.route) { bindAccessControl(); schedule(); return; } leave(); void enter(info); }
  function installHistory() {
    if (state.historyInstalled || !globalThis.history) return; state.historyInstalled = true;
    ["pushState", "replaceState"].forEach((method) => { const original = history[method]; if (typeof original !== "function") return; history[method] = function (...args) { const result = original.apply(this, args); globalThis.dispatchEvent?.(new Event("ayppa:store-map-route-change")); return result; }; });
    ["popstate", "hashchange", "ayppa:store-map-route-change"].forEach((event) => globalThis.addEventListener?.(event, syncRoute));
  }
  function boot() { installHistory(); syncRoute(); }

  const requestOwnerAccess = () => { const info = state.route ? routeInfo(state.route) : routeInfo(); if (!info || !state.runtime?.requestOwnerAccess) return Promise.reject(new Error("consumer_route_required")); return state.runtime.requestOwnerAccess(currentSettings(info)); };
  const api = { version: VERSION, routes: [ESTATE_ROUTE, "/crm/lojas/:slug/mapa"], requestOwnerAccess, dispose: leave };
  globalThis.__AYPPA_HIVE_STORE_MAP_ADAPTER__ = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
})();
