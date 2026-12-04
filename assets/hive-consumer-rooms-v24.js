(() => {
  "use strict";

  const VERSION = "hive-consumer-rooms-v24";
  const RUNTIME_SRC = "/assets/hive-curadoria-runtime-v24.js";
  const ROUTES = new Set([
    "/360/demo/live-studio",
    "/360/demo/video-call",
    "/360/demo/deal-room",
  ]);
  const RUNTIME_OPTIONS = {
    consumerId: "portal.broker-os.rooms",
    supabaseOrigin: "https://geihhulnvqzmhzetpbnj.supabase.co",
    admOrigin: "https://ayppa-painel-adm.vercel.app",
    bridgeEndpoint: "/api/hive/owner-session-bridge",
    configEndpoint: "/api/broker-config",
    allowlistTable: "ayppa_owner_access",
    allowlistSelect: "user_id,owner_email,enabled",
  };
  // These are the only observed native nodes in the compiled room renderer.
  // There is deliberately no inventory/card/list selector to mutate here.
  const NATIVE_SELECTORS = Object.freeze({
    shell: ".broker-public-unavailable > section",
    eyebrow: ".broker-public-unavailable > section > .broker-public-unavailable-eyebrow",
    title: ".broker-public-unavailable > section > h1",
    message: ".broker-public-unavailable > section > p:not(.broker-public-unavailable-eyebrow)",
    backLink: '.broker-public-unavailable > section > a[href="/360/broker-os"]',
    renderTargets: [],
  });
  const state = {
    route: null,
    runtime: null,
    runtimePromise: null,
    unsubscribe: null,
    observer: null,
    domFrame: 0,
    ensurePromise: null,
    snapshot: null,
    ownerId: null,
    rendered: false,
  };

  const currentPath = () => {
    const raw = String(globalThis.location?.pathname || "/");
    return raw.replace(/\/+$/, "") || "/";
  };
  const exactRoute = (value) => ROUTES.has(value);
  const settings = (route) => ({
    ...RUNTIME_OPTIONS,
    allowedOrigins: [String(globalThis.location?.origin || "")],
    allowedRoutes: [...ROUTES],
    route,
  });

  function loadRuntime() {
    if (globalThis.AYPPA_HIVE_CURADORIA_RUNTIME) {
      return Promise.resolve(globalThis.AYPPA_HIVE_CURADORIA_RUNTIME);
    }
    if (state.runtimePromise) return state.runtimePromise;
    state.runtimePromise = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src^="${RUNTIME_SRC}"]`);
      const script = existing || document.createElement("script");
      const done = () => {
        const runtime = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME;
        if (runtime) resolve(runtime);
        else reject(new Error("curadoria_runtime_missing"));
      };
      script.addEventListener("load", done, { once: true });
      script.addEventListener("error", () => reject(new Error("curadoria_runtime_load_failed")), { once: true });
      if (!existing) {
        script.src = RUNTIME_SRC;
        script.async = true;
        (document.head || document.documentElement).appendChild(script);
      }
    }).finally(() => {
      state.runtimePromise = null;
    });
    return state.runtimePromise;
  }

  function nativeShell() {
    return document.querySelector(NATIVE_SELECTORS.shell);
  }

  function inspectNativeSurface() {
    const shell = nativeShell();
    return {
      shellPresent: Boolean(shell),
      renderTargetCount: 0,
      renderTargets: [],
      rendered: state.rendered,
    };
  }

  function notifyRendered() {
    if (!state.rendered || !state.ownerId || !state.snapshot) return;
    const ids = Array.isArray(state.snapshot.developments)
      ? state.snapshot.developments.map((row) => row?.id).filter(Boolean)
      : [];
    const callback = globalThis.__AYPPA_HIVE_ROOMS_RENDERED__;
    if (typeof callback === "function") {
      callback({
        consumerId: RUNTIME_OPTIONS.consumerId,
        route: state.route,
        ownerId: state.ownerId,
        developmentIds: ids,
      });
    }
  }

  function observeNativeSurface() {
    // The current renderer has no property-bearing native target. Never copy
    // canonical rows into the unavailable shell or create a replacement UI.
    state.rendered = false;
    notifyRendered();
  }

  function onRuntimeEvent(event) {
    if (!state.route || !event || typeof event !== "object") return;
    if (event.type === "session" && ["anonymous", "rejected", "cleared"].includes(event.status)) {
      state.snapshot = null;
      state.ownerId = null;
      state.rendered = false;
      return;
    }
    if (event.type !== "snapshot" || !event.snapshot || !state.runtime) return;
    try {
      state.snapshot = state.runtime.sanitizeValue(event.snapshot);
      state.ownerId = String(event.ownerId || state.snapshot?.ownerId || "").trim() || null;
      observeNativeSurface();
    } catch {
      state.snapshot = null;
      state.ownerId = null;
      state.rendered = false;
    }
  }

  function startDomObserver() {
    if (state.observer || !document.body || typeof MutationObserver === "undefined") return;
    state.observer = new MutationObserver(() => {
      if (!state.route || state.domFrame) return;
      state.domFrame = requestAnimationFrame(() => {
        state.domFrame = 0;
        observeNativeSurface();
      });
    });
    state.observer.observe(document.body, { childList: true, subtree: true });
  }

  function stopDomObserver() {
    state.observer?.disconnect();
    state.observer = null;
    if (state.domFrame) cancelAnimationFrame(state.domFrame);
    state.domFrame = 0;
  }

  function teardown() {
    stopDomObserver();
    state.unsubscribe?.();
    state.unsubscribe = null;
    state.ensurePromise = null;
    try { state.runtime?.clear?.(); } catch {}
    state.runtime = null;
    state.snapshot = null;
    state.ownerId = null;
    state.rendered = false;
    state.route = null;
  }

  async function enter(route) {
    state.route = route;
    startDomObserver();
    try {
      state.runtime = await loadRuntime();
      if (!state.route || state.route !== currentPath()) return;
      state.runtime.configure(settings(route));
      state.unsubscribe = state.runtime.subscribe(onRuntimeEvent);
      state.ensurePromise = state.runtime.ensureSession(settings(route)).then((result) => {
        if (!state.route || state.route !== currentPath()) return;
        if (result?.status === "authenticated" && result.snapshot) {
          state.snapshot = state.runtime.sanitizeValue(result.snapshot);
          state.ownerId = String(result.ownerId || state.snapshot?.ownerId || "").trim() || null;
          observeNativeSurface();
        }
      }).catch(() => {
        state.snapshot = null;
        state.ownerId = null;
        state.rendered = false;
      });
    } catch {
      state.runtime = null;
    }
  }

  function syncRoute() {
    const next = currentPath();
    if (!exactRoute(next)) {
      if (state.route) teardown();
      return;
    }
    if (state.route === next) {
      observeNativeSurface();
      return;
    }
    if (state.route) teardown();
    void enter(next);
  }

  function requestOwnerAccess() {
    if (!state.route) return Promise.reject(new Error("consumer_route_required"));
    return loadRuntime().then((runtime) => {
      runtime.configure(settings(state.route));
      return runtime.requestOwnerAccess(settings(state.route));
    });
  }

  function install() {
    globalThis.__AYPPA_HIVE_CONSUMER_ROOMS__ = Object.freeze({
      version: VERSION,
      routes: [...ROUTES],
      requestOwnerAccess,
      inspect: inspectNativeSurface,
      teardown,
    });
    ["popstate", "hashchange", "ayppa:route-change"].forEach((eventName) => {
      globalThis.addEventListener(eventName, syncRoute);
    });
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", syncRoute, { once: true });
    } else {
      syncRoute();
    }
  }

  install();
})();
