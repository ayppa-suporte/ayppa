/*
 * HIVE Curadoria v24 adapter for the existing Portal Marketplace/Industrial routes.
 * No renderer, CSS, cache, public-feed fallback or ACK is created here.
 */
(() => {
  "use strict";

  const VERSION = "hive-consumer-legacy-v24";
  const CONSUMER_ID = "portal.marketplace-industrial-v24";
  const RUNTIME_SRC = "/assets/hive-curadoria-runtime-v24.js";
  const ROUTES = new Set([
    "/marketplace/cna-cartier-residence",
    "/marketplace/villa-oceana",
    "/industrial",
  ]);
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const state = { route: null, runtime: null, unsubscribe: null, cleanup: [], globalCleanup: [], observer: null, mounting: false, attemptedRoute: null, rendered: null, renderedSignature: null };
  const renderedListeners = new Set();

  const text = value => typeof value === "string" ? value.replace(/\u0000/g, "").trim() : "";
  const path = () => {
    const raw = globalThis.location?.pathname || "/";
    const clean = raw.split("?")[0].split("#")[0].replace(/\/+/g, "/");
    return clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
  };
  const origin = () => text(globalThis.location?.origin || "");
  const uuid = value => UUID.test(text(value));
  const attr = (node, names) => {
    for (const name of names) {
      const value = node?.getAttribute?.(name);
      if (uuid(value)) return value.toLowerCase();
    }
    return null;
  };
  const routeAllowed = route => ROUTES.has(route) && /^https:\/\//.test(origin());

  function addCleanup(fn) { state.cleanup.push(fn); return fn; }
  function cleanupRoute() {
    state.unsubscribe?.();
    state.unsubscribe = null;
    for (const fn of state.cleanup.splice(0)) { try { fn(); } catch {} }
    state.runtime = null;
    state.attemptedRoute = null;
    state.rendered = null;
    state.renderedSignature = null;
  }

  function loadRuntime() {
    if (globalThis.AYPPA_HIVE_CURADORIA_RUNTIME) return Promise.resolve(globalThis.AYPPA_HIVE_CURADORIA_RUNTIME);
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src*="hive-curadoria-runtime-v24.js"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve(globalThis.AYPPA_HIVE_CURADORIA_RUNTIME), { once: true });
        existing.addEventListener("error", () => reject(new Error("runtime_load_failed")), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = RUNTIME_SRC;
      script.async = true;
      script.dataset.hiveConsumerRuntime = VERSION;
      script.onload = () => globalThis.AYPPA_HIVE_CURADORIA_RUNTIME
        ? resolve(globalThis.AYPPA_HIVE_CURADORIA_RUNTIME) : reject(new Error("runtime_unavailable"));
      script.onerror = () => reject(new Error("runtime_load_failed"));
      (document.head || document.documentElement).appendChild(script);
    });
  }

  function nativeRoot(route) {
    if (route.startsWith("/marketplace/")) return document.querySelector("main.marketplace-page");
    if (route === "/industrial") return document.querySelector("main.industrial-page");
    return null;
  }

  function boundNodes(root, names) {
    const selector = names.map(name => `[${name}]`).join(",");
    return [...root.querySelectorAll(selector)].filter(node => attr(node, names));
  }

  function writeFields(target, values) {
    let writes = 0;
    for (const node of target.querySelectorAll("[data-hive-field]")) {
      const field = text(node.getAttribute("data-hive-field"));
      if (!Object.prototype.hasOwnProperty.call(values, field)) continue;
      const value = values[field];
      node.textContent = value === null || value === undefined ? "" : text(String(value));
      writes += 1;
    }
    return writes;
  }

  function developmentValues(development, units) {
    return {
      display_name: development.display_name,
      legal_name: development.legal_name,
      property_type: development.property_type,
      country_code: development.country_code,
      state_code: development.state_code,
      city: development.city,
      private_address: development.private_address,
      latitude: development.latitude,
      longitude: development.longitude,
      unit_count: units.length,
    };
  }

  function render(snapshot, route, root) {
    if (!snapshot || !root || !uuid(snapshot.ownerId)) return null;
    const developments = new Map((snapshot.developments || []).map(row => [text(row.id).toLowerCase(), row]));
    const units = snapshot.units || [];
    const developmentTargets = boundNodes(root, ["data-hive-development-id", "data-development-id", "data-curated-development-id"]);
    const unitTargets = boundNodes(root, ["data-hive-unit-id", "data-unit-id", "data-curated-unit-id"]);
    const developmentIds = [];
    const unitIds = [];
    let writes = 0;

    for (const target of developmentTargets) {
      const id = attr(target, ["data-hive-development-id", "data-development-id", "data-curated-development-id"]);
      const development = id && developments.get(id);
      if (!development) continue;
      const scopedUnits = units.filter(row => text(row.development_id).toLowerCase() === id);
      writes += writeFields(target, developmentValues(development, scopedUnits));
      if (route.startsWith("/marketplace/") && target.matches("main.marketplace-page")) {
        const title = target.querySelector("#marketplace-title");
        if (title && development.display_name !== null) title.textContent = text(development.display_name);
        const count = target.querySelector(".marketplace-navigation .crm-ecosystem-key");
        if (count) count.textContent = `IMOB CRM · ${scopedUnits.length} listings`;
      }
      developmentIds.push(id);
    }

    const unitsById = new Map(units.map(row => [text(row.id).toLowerCase(), row]));
    for (const target of unitTargets) {
      const id = attr(target, ["data-hive-unit-id", "data-unit-id", "data-curated-unit-id"]);
      const unit = id && unitsById.get(id);
      if (!unit) continue;
      const latest = snapshot.latestCommercialRevisionPerUnit?.[id] || null;
      writes += writeFields(target, { ...unit, latest_commercial_revision: latest });
      unitIds.push(id);
    }

    if (!writes || (!developmentIds.length && !unitIds.length)) return null;
    return { developmentIds, unitIds, writes };
  }

  function notifyRendered(result, snapshot, route) {
    const detail = Object.freeze({
      version: VERSION,
      consumerId: CONSUMER_ID,
      route,
      ownerId: snapshot.ownerId,
      developmentCount: result.developmentIds.length,
      unitCount: result.unitIds.length,
      developmentIds: result.developmentIds.slice(),
      unitIds: result.unitIds.slice(),
    });
    const signature = JSON.stringify([route, detail.ownerId, detail.developmentIds, detail.unitIds]);
    if (signature === state.renderedSignature) return;
    state.renderedSignature = signature;
    state.rendered = detail;
    const event = typeof CustomEvent === "function" ? new CustomEvent("ayppa:hive-consumer-rendered", { detail }) : null;
    if (event) globalThis.dispatchEvent?.(event);
    for (const listener of [...renderedListeners]) { try { listener(detail); } catch {} }
  }

  function bindExplicitOwnerAccess(runtime, route) {
    const selectors = route.startsWith("/marketplace/")
      ? [".marketplace-page .crm-ecosystem-key[data-action='crm-inventory']"]
      : [".industrial-page button[aria-label*='Perfil']", ".industrial-page [data-hive-owner-access]"];
    for (const selector of selectors) {
      for (const button of document.querySelectorAll(selector)) {
        const handler = () => void runtime.requestOwnerAccess({
          consumerId: CONSUMER_ID,
          allowedOrigins: [origin()],
          allowedRoutes: [route],
          route,
        }).catch(() => {});
        button.addEventListener("click", handler);
        addCleanup(() => button.removeEventListener("click", handler));
      }
    }
  }

  async function mount(route) {
    if (!routeAllowed(route)) return;
    const root = nativeRoot(route);
    if (!root) return;
    if (state.mounting || state.attemptedRoute === route) return;
    state.attemptedRoute = route;
    state.mounting = true;
    state.route = route;
    try {
      const runtime = await loadRuntime();
      if (state.route !== route || path() !== route) return;
      state.runtime = runtime;
      runtime.configure({ consumerId: CONSUMER_ID, allowedOrigins: [origin()], allowedRoutes: [route] });
      bindExplicitOwnerAccess(runtime, route);
      state.unsubscribe = runtime.subscribe(event => {
        if (state.route !== route || path() !== route) return;
        if (event.type !== "snapshot" || event.status !== "ready" || !event.snapshot || !uuid(event.snapshot.ownerId)) return;
        const currentRoot = nativeRoot(route);
        const rendered = render(event.snapshot, route, currentRoot);
        if (rendered) notifyRendered(rendered, event.snapshot, route);
      });
      addCleanup(() => { if (state.route === route) runtime.clear(); });
      const result = await runtime.ensureSession({ consumerId: CONSUMER_ID, allowedOrigins: [origin()], allowedRoutes: [route], route });
      if (result?.status === "authenticated" && result.snapshot) {
        const rendered = render(result.snapshot, route, nativeRoot(route));
        if (rendered) notifyRendered(rendered, result.snapshot, route);
      }
    } catch {
      // Anonymous, invalid-origin, missing-config and missing-binding states fail closed.
    } finally {
      state.mounting = false;
    }
  }

  function routeChange() {
    const next = path();
    if (next === state.route) return;
    cleanupRoute();
    state.route = next;
    if (routeAllowed(next)) void mount(next);
  }

  function start() {
    const onRoute = () => queueMicrotask(routeChange);
    for (const event of ["popstate", "hashchange", "ayppa:route-change"]) {
      globalThis.addEventListener?.(event, onRoute);
      state.globalCleanup.push(() => globalThis.removeEventListener?.(event, onRoute));
    }
    if (document.body && typeof MutationObserver === "function") {
      state.observer = new MutationObserver(() => {
        const current = path();
        if (current !== state.route) routeChange();
        else if (routeAllowed(current) && !state.mounting && !state.runtime && nativeRoot(current)) void mount(current);
      });
      state.observer.observe(document.body, { childList: true, subtree: true });
    }
    if (routeAllowed(path())) void mount(path());
  }

  globalThis.__AYPPA_HIVE_CONSUMER_LEGACY__ = Object.freeze({
    version: VERSION,
    consumerId: CONSUMER_ID,
    routes: [...ROUTES],
    onRendered(listener) {
      if (typeof listener !== "function") throw new TypeError("render_listener_invalid");
      renderedListeners.add(listener);
      return () => renderedListeners.delete(listener);
    },
    getLastRendered() { return state.rendered; },
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
