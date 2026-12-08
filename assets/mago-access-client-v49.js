(() => {
  "use strict";

  const VERSION = "mago-access-client-v49";
  const CONSUMER_ID = "portal.mago-v49";
  const ROUTE = "/portal";
  const DEPARTMENTS = Object.freeze(["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]);
  const state = { status: "anonymous", context: null, error: null };
  const listeners = new Set();
  let refreshGeneration = 0;
  let refreshPromise = null;
  let refreshController = null;
  let boundRuntime = null;
  let runtimeUnsubscribe = null;
  let eventCleanups = [];

  function safeState() {
    return { status: state.status, context: state.context, error: state.error };
  }

  function publish(next) {
    state.status = next.status;
    state.context = next.context || null;
    state.error = next.error || null;
    const snapshot = safeState();
    for (const listener of [...listeners]) {
      try { listener(snapshot); } catch {}
    }
  }

  function validContext(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    if (value.schemaVersion !== "hive-mago-surface-v49" || value.nodeId !== "EARTH-01") return null;
    if (!["owner", "broker", "client", "unassigned"].includes(value.role)) return null;
    if (typeof value.subjectId !== "string" || typeof value.admAllowed !== "boolean" || typeof value.lequeAllowed !== "boolean") return null;
    if (value.tenantId !== null && typeof value.tenantId !== "string") return null;
    if (!Array.isArray(value.propertyKeys) || !Array.isArray(value.departments)) return null;
    if (value.propertyKeys.some((item) => typeof item !== "string") || value.departments.some((item) => typeof item !== "string")) return null;
    if (value.role === "broker" && !value.lequeAllowed) return null;
    if (value.lequeAllowed && (value.role !== "broker" || value.departments.length !== DEPARTMENTS.length || !DEPARTMENTS.every((item, index) => value.departments[index] === item))) return null;
    if (!value.lequeAllowed && value.departments.length !== 0) return null;
    return Object.freeze({
      schemaVersion: value.schemaVersion,
      nodeId: value.nodeId,
      subjectId: value.subjectId,
      role: value.role,
      admAllowed: value.admAllowed,
      lequeAllowed: value.lequeAllowed,
      tenantId: value.tenantId,
      propertyKeys: Object.freeze(value.propertyKeys.slice()),
      departments: Object.freeze(value.departments.slice()),
    });
  }

  function runtimeOptions() {
    return {
      consumerId: CONSUMER_ID,
      route: String(globalThis.location?.pathname || ROUTE).replace(/\/+$/, "") || "/",
      allowedOrigins: [String(globalThis.location?.origin || "")],
      allowedRoutes: [String(globalThis.location?.pathname || ROUTE).replace(/\/+$/, "") || "/"],
    };
  }

  function bindRuntime() {
    const runtime = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME;
    if (runtime === boundRuntime) return runtime;
    runtimeUnsubscribe?.();
    runtimeUnsubscribe = null;
    boundRuntime = runtime || null;
    if (typeof runtime?.subscribe === "function") {
      runtimeUnsubscribe = runtime.subscribe((event) => {
        if (event?.type === "session") void refresh();
      });
    }
    return runtime;
  }

  async function refresh() {
    const ticket = ++refreshGeneration;
    refreshController?.abort();
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    refreshController = controller;
    const runtime = bindRuntime();
    const pending = (async () => {
      if (!runtime || typeof runtime.requestMagoSurface !== "function") {
        if (ticket === refreshGeneration) publish({ status: "anonymous" });
        return safeState();
      }
      try {
        const result = await runtime.requestMagoSurface({ ...runtimeOptions(), signal: controller?.signal });
        if (ticket !== refreshGeneration || controller?.signal.aborted) return safeState();
        const context = result?.status === "authorized" ? validContext(result.context) : null;
        if (context) publish({ status: "authorized", context });
        else if (result?.status === "denied") publish({ status: "denied", error: "mago_access_denied" });
        else if (result?.status === "unavailable") publish({ status: "unavailable", error: "mago_access_unavailable" });
        else publish({ status: "anonymous" });
      } catch (error) {
        if (ticket === refreshGeneration && !controller?.signal.aborted) publish({ status: "unavailable", error: "mago_access_unavailable" });
      }
      return safeState();
    })();
    refreshPromise = pending;
    try {
      return await pending;
    } finally {
      if (refreshPromise === pending) refreshPromise = null;
      if (refreshController === controller) refreshController = null;
    }
  }

  function subscribe(listener) {
    if (typeof listener !== "function") throw new TypeError("mago_access_listener_invalid");
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function destroy() {
    refreshGeneration += 1;
    refreshController?.abort();
    refreshController = null;
    refreshPromise = null;
    runtimeUnsubscribe?.();
    runtimeUnsubscribe = null;
    boundRuntime = null;
    eventCleanups.splice(0).forEach((cleanup) => cleanup());
    listeners.clear();
    publish({ status: "anonymous" });
  }

  const api = {
    version: VERSION,
    departments: DEPARTMENTS.slice(),
    refresh,
    getState: safeState,
    subscribe,
    destroy,
  };

  globalThis.AYPPA_MAGO_ACCESS_V49 = Object.freeze(api);
  const refreshEvents = ["ayppa:auth-session-changed", "supabase-auth-state-changed", "ayppa:hive-session-changed", "focus", "pageshow", "ayppa:route-change", "ayppa:hive-route-change"];
  refreshEvents.forEach((event) => {
    const handler = () => { bindRuntime(); void refresh(); };
    globalThis.addEventListener?.(event, handler);
    eventCleanups.push(() => globalThis.removeEventListener?.(event, handler));
  });
  bindRuntime();
  void refresh();
})();
