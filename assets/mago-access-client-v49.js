(() => {
  "use strict";

  const VERSION = "mago-access-client-v49";
  const DEPARTMENTS = Object.freeze(["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]);
  const state = { status: "anonymous", context: null, error: null };
  const listeners = new Set();
  let refreshGeneration = 0;
  let refreshPromise = null;

  function publish(next) {
    state.status = next.status;
    state.context = next.context || null;
    state.error = next.error || null;
    for (const listener of listeners) {
      try { listener({ status: state.status, context: state.context, error: state.error }); } catch {}
    }
  }

  function tokenFromValue(value) {
    if (typeof value === "string" && value.trim()) return value;
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    if (typeof value.accessToken === "string" && value.accessToken.trim()) return value.accessToken;
    if (typeof value.access_token === "string" && value.access_token.trim()) return value.access_token;
    if (value.session && typeof value.session === "object") return tokenFromValue(value.session);
    if (value.data && typeof value.data === "object") return tokenFromValue(value.data.session || value.data);
    return null;
  }

  async function readExistingToken() {
    const candidates = [
      globalThis.__AYPPA_SUPABASE_SESSION__,
      globalThis.AYPPA_SUPABASE_SESSION,
      globalThis.AYPPA_AUTH_SESSION,
      globalThis.__AYPPA_AUTH_SESSION__,
    ];
    for (const candidate of candidates) {
      if (!candidate) continue;
      try {
        if (typeof candidate.getAccessToken === "function") {
          const token = tokenFromValue(await candidate.getAccessToken());
          if (token) return token;
        }
        if (typeof candidate.getSession === "function") {
          const token = tokenFromValue(await candidate.getSession());
          if (token) return token;
        }
        const token = tokenFromValue(candidate);
        if (token) return token;
      } catch {}
    }
    try {
      const client = globalThis.supabase;
      if (client?.auth?.getSession) {
        const token = tokenFromValue(await client.auth.getSession());
        if (token) return token;
      }
    } catch {}
    return null;
  }

  function validContext(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    if (value.schemaVersion !== "hive-mago-surface-v49" || value.nodeId !== "EARTH-01") return null;
    if (!["owner", "broker", "client", "unassigned"].includes(value.role)) return null;
    if (typeof value.subjectId !== "string" || typeof value.admAllowed !== "boolean" || typeof value.lequeAllowed !== "boolean") return null;
    if (value.tenantId !== null && typeof value.tenantId !== "string") return null;
    if (!Array.isArray(value.propertyKeys) || !Array.isArray(value.departments)) return null;
    if (value.departments.some((item) => typeof item !== "string")) return null;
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

  async function refresh() {
    const token = await readExistingToken();
    const ticket = ++refreshGeneration;
    if (!token) {
      publish({ status: "anonymous" });
      return { status: state.status, context: state.context };
    }
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      try {
        const response = await fetch("/api/mago-access", {
          method: "GET",
          headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
          credentials: "omit",
          redirect: "error",
          cache: "no-store",
          signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(8000) : undefined,
        });
        const payload = await response.json().catch(() => null);
        const context = response.ok ? validContext(payload) : null;
        if (ticket !== refreshGeneration) return { status: state.status, context: state.context };
        if (!context) {
          publish({ status: response.status === 401 || response.status === 403 ? "denied" : "unavailable", error: "mago_access_unavailable" });
          return { status: state.status, context: null };
        }
        publish({ status: "authorized", context });
        return { status: state.status, context };
      } catch {
        if (ticket === refreshGeneration) publish({ status: "unavailable", error: "mago_access_unavailable" });
        return { status: state.status, context: state.context };
      } finally {
        refreshPromise = null;
      }
    })();
    return refreshPromise;
  }

  const api = {
    version: VERSION,
    departments: DEPARTMENTS.slice(),
    refresh,
    getState: () => ({ status: state.status, context: state.context, error: state.error }),
    subscribe(listener) {
      if (typeof listener !== "function") throw new TypeError("mago_access_listener_invalid");
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };

  globalThis.AYPPA_MAGO_ACCESS_V49 = Object.freeze(api);
  const refreshEvents = ["ayppa:auth-session-changed", "supabase-auth-state-changed", "ayppa:hive-session-changed"];
  refreshEvents.forEach((event) => globalThis.addEventListener?.(event, () => void refresh()));
  globalThis.addEventListener?.("focus", () => void refresh());
  globalThis.addEventListener?.("pageshow", () => void refresh());
})();
