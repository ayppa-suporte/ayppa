(() => {
  "use strict";
  const VERSION = "hive-consumer-loader-v24";
  const PORTAL_ROUTE = "/portal";
  const ORIGINS = new Set([
    "https://ayppa-portal-novo.vercel.app",
    "https://ayppa-portal-novo-git-preview-40bd2a-gilsonsilveiraduarte-9309.vercel.app",
  ]);
  if (!ORIGINS.has(location.origin) || globalThis.__AYPPA_HIVE_CONSUMER_LOADER_V24__) return;
  const loaded = new Map();
  function assetForRoute(pathname) {
    const route = pathname.replace(/\/+$/, "") || "/";
    if (route === PORTAL_ROUTE) return "portal";
    if (["/crm", "/app/imob", "/crm/imoveis", "/crm/dados", "/crm/construtoras"].includes(route)) return "crm360";
    if (["/r/gandim", "/r/gandin", "/r/mgv"].includes(route) || /^\/crm\/lojas\/[a-z0-9-]{1,80}$/.test(route)) return "store";
    if (route === "/estate/mapa" || /^\/crm\/lojas\/[a-z0-9-]{1,80}\/mapa$/.test(route)) return "store-map";
    if (["/360/global-map", "/global-map", "/360/comparison", "/360/estate-global"].includes(route)) return "global-map";
    if (route === "/360/broker-os") return "broker-os";
    if (["/360/demo/live-studio", "/360/demo/video-call", "/360/demo/deal-room"].includes(route)) return "rooms";
    if (route === "/industrial" || /^\/marketplace\/[a-z0-9-]{1,80}$/.test(route)) return "legacy";
    return null;
  }
  function loadAsset(name) {
    if (loaded.has(name)) return loaded.get(name);
    const pending = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `/assets/${name}.js?v=${VERSION}`;
      script.async = false;
      script.dataset.hiveConsumerAsset = name;
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener("error", () => reject(new Error("hive_consumer_asset_unavailable")), { once: true });
      document.head.append(script);
    });
    loaded.set(name, pending);
    return pending;
  }
  let generation = 0;
  async function enterRoute() {
    const ticket = ++generation;
    const adapter = assetForRoute(location.pathname);
    const route = location.pathname.replace(/\/+$/, "") || "/";
    if (adapter === "portal") {
      try {
        await loadAsset("hive-curadoria-runtime-v24");
        if (ticket !== generation || (location.pathname.replace(/\/+$/, "") || "/") !== PORTAL_ROUTE) return;
        const runtime = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME;
        runtime?.configure?.({
          consumerId: "portal.mago-v49",
          allowedOrigins: [location.origin],
          allowedRoutes: [PORTAL_ROUTE],
          magoAccessEndpoint: "/api/mago-access",
        });
        if (ticket === generation) void globalThis.AYPPA_MAGO_ACCESS_V49?.refresh?.();
      } catch {
        if (ticket === generation) dispatchEvent(new CustomEvent("ayppa:hive-consumer-load-blocked", {
          detail: { version: VERSION, route: location.pathname, adapter: "portal", reason: "asset_unavailable" },
        }));
      }
      return;
    }
    if (!adapter) return;
    try {
      await loadAsset("hive-curadoria-runtime-v24");
      if (ticket !== generation || assetForRoute(location.pathname) !== adapter) return;
      await loadAsset(`hive-consumer-${adapter}-v24`);
      // Loading is not authentication, rendering, bot execution or delivery.
    } catch {
      if (ticket === generation) dispatchEvent(new CustomEvent("ayppa:hive-consumer-load-blocked", {
        detail: { version: VERSION, route: location.pathname, adapter, reason: "asset_unavailable" },
      }));
    }
  }
  for (const key of ["pushState", "replaceState"]) {
    const original = history[key];
    history[key] = function (...args) {
      const result = original.apply(this, args);
      void enterRoute();
      dispatchEvent(new CustomEvent("ayppa:route-change"));
      return result;
    };
  }
  for (const event of ["popstate", "pageshow", "ayppa:hive-route-change"]) addEventListener(event, enterRoute);
  globalThis.__AYPPA_HIVE_CONSUMER_LOADER_V24__ = Object.freeze({ version: VERSION, assetForRoute });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enterRoute, { once: true });
  else void enterRoute();
})();
