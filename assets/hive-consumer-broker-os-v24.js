/* AYPPA BrokerOS Curadoria consumer adapter v24. No source, cache, CSS or app shell. */
(() => {
  "use strict";

  const ROUTE = "/360/broker-os";
  const CONSUMER_ID = "portal.broker-os";
  const RUNTIME = "AYPPA_HIVE_CURADORIA_RUNTIME";
  const OWNER_CONFIG = {
    supabaseOrigin: "https://geihhulnvqzmhzetpbnj.supabase.co",
    admOrigin: "https://ayppa-painel-adm.vercel.app",
    bridgeEndpoint: "/api/hive/owner-session-bridge",
    configEndpoint: "/api/broker-config",
    allowlistTable: "ayppa_owner_access",
    allowlistSelect: "user_id,owner_email,enabled",
  };
  const PROPERTY_HOSTS = [
    "[data-hive-property-inventory]",
    "[data-property-inventory]",
    ".broker-property-list",
    ".broker-property-grid",
  ];
  const PROPERTY_CARDS = [
    "[data-hive-property-card]",
    "[data-property-card]",
    ".broker-property-card",
    "tr[data-development-id]",
  ];
  const ACCESS_BUTTONS = [
    ".broker-network-account-button",
    ".broker-register",
    "[data-hive-owner-access]",
  ];
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const state = { initialized: false, active: false, configured: false, unsubscribe: null, routeListener: null, accessListener: null, rendered: null, blocker: null, onRendered: null };

  const path = () => String(globalThis.location?.pathname || "/").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
  const origin = () => String(globalThis.location?.origin || "");
  const runtime = () => globalThis[RUNTIME];
  const join = (values) => values.filter((value) => value !== null && value !== undefined && value !== "").join(" · ");
  const safe = (value) => runtime()?.sanitizeValue ? runtime().sanitizeValue(value) : null;
  const text = (node, value) => { if (node) node.textContent = value === null || value === undefined ? "" : String(value); };
  const visible = (node) => Boolean(node && !node.hidden && !node.closest("[hidden]") && (!globalThis.getComputedStyle || getComputedStyle(node).display !== "none"));
  const selectors = (list) => list.join(", ");

  function settings() {
    const currentOrigin = origin();
    if (!/^https:\/\//i.test(currentOrigin)) throw new Error("broker_os_https_origin_required");
    return { ...OWNER_CONFIG, consumerId: CONSUMER_ID, allowedOrigins: [currentOrigin], allowedRoutes: [ROUTE] };
  }

  function nativePropertySurface() {
    const host = document.querySelector(selectors(PROPERTY_HOSTS));
    if (!visible(host)) return null;
    const card = host.querySelector(selectors(PROPERTY_CARDS));
    return card ? { host, card } : { host, card: null };
  }

  function blocker(code, detail) {
    state.blocker = { code, detail };
    return state.blocker;
  }

  function sourceRefs(snapshot, developmentId, unitId) {
    const rows = Array.isArray(snapshot?.provenance) ? snapshot.provenance : [];
    return rows.filter((row) => row && (row.development_id === developmentId || (unitId && row.unit_id === unitId)))
      .map((row) => safe({ id: row.id, targetKind: row.target_kind ?? null, sourceKind: row.source_kind ?? null, sourceSystem: row.source_system ?? null, externalId: row.external_id ?? null, sourceNodeId: row.source_node_id ?? null, sourceSha256: row.source_sha256 ?? null, capturedAt: row.captured_at ?? null }))
      .filter(Boolean);
  }

  function rowsFrom(snapshot) {
    const developments = Array.isArray(snapshot?.developments) ? snapshot.developments : [];
    const units = Array.isArray(snapshot?.units) ? snapshot.units : [];
    const latest = snapshot?.latestCommercialRevisionPerUnit && typeof snapshot.latestCommercialRevisionPerUnit === "object" ? snapshot.latestCommercialRevisionPerUnit : {};
    return developments.filter((development) => UUID.test(String(development?.id || ""))).map((development) => {
      const developmentUnits = units.filter((unit) => unit?.development_id === development.id).map((unit) => safe({
        id: unit.id,
        developmentId: unit.development_id ?? null,
        blockCode: unit.block_code ?? null,
        unitCode: unit.unit_code ?? null,
        areaM2: unit.area_m2 ?? null,
        attributes: unit.attributes ?? null,
        latestCommercialRevision: latest[unit.id] ? safe(latest[unit.id]) : null,
        sourceRefs: sourceRefs(snapshot, development.id, unit.id),
      }));
      return safe({
        id: development.id,
        developerId: development.developer_id ?? null,
        displayName: development.display_name ?? null,
        propertyType: development.property_type ?? null,
        countryCode: development.country_code ?? null,
        stateCode: development.state_code ?? null,
        city: development.city ?? null,
        privateAddress: development.private_address ?? null,
        latitude: development.latitude ?? null,
        longitude: development.longitude ?? null,
        unitIds: developmentUnits.map((unit) => unit.id),
        units: developmentUnits,
        sourceRefs: sourceRefs(snapshot, development.id, null),
      });
    }).filter(Boolean);
  }

  function validOwnerSnapshot(snapshot) {
    return Boolean(snapshot && UUID.test(String(snapshot.ownerId || "")) && snapshot.context?.route === ROUTE && snapshot.context?.consumerId === CONSUMER_ID && Array.isArray(snapshot.developments));
  }

  function writeNativeCard(node, row) {
    node.dataset.hiveCuradoriaManaged = "true";
    node.dataset.hiveCuradoriaDevelopmentId = row.id;
    node.dataset.hiveCuradoriaUnitIds = row.unitIds.join(",");
    const fields = {
      "development-name": row.displayName,
      "property-type": row.propertyType,
      "country-code": row.countryCode,
      "state-code": row.stateCode,
      city: row.city,
      address: row.privateAddress,
      "unit-count": row.unitIds.length,
    };
    Object.entries(fields).forEach(([field, value]) => text(node.querySelector(`[data-field="${field}"]`), value));
  }

  function renderNative(snapshot) {
    if (!validOwnerSnapshot(snapshot)) return blocker("owner_snapshot_invalid", "Snapshot sem ownerId/context exatos; nada foi renderizado.");
    const surface = nativePropertySurface();
    if (!surface) return blocker("broker_os_property_surface_absent", "BrokerOS expõe diretório de perfis; não há inventário imobiliário nativo editável para receber desenvolvimentos/unidades Curadoria.");
    if (!surface.card) return blocker("broker_os_property_card_template_absent", "Há um host de inventário, mas nenhum card/linha nativo reconhecível; adapter não cria UI genérica.");
    const rows = rowsFrom(snapshot);
    const managed = [...surface.host.querySelectorAll("[data-hive-curadoria-managed='true']")];
    const template = surface.card;
    const byId = new Map([...surface.host.querySelectorAll("[data-hive-curadoria-development-id]")].map((node) => [node.dataset.hiveCuradoriaDevelopmentId, node]));
    rows.forEach((row, index) => {
      let node = byId.get(row.id);
      if (!node) {
        node = index === 0 ? template : template.cloneNode(true);
        node.dataset.hiveCuradoriaManaged = "true";
        surface.host.appendChild(node);
      }
      writeNativeCard(node, row);
    });
    managed.filter((node) => !rows.some((row) => row.id === node.dataset.hiveCuradoriaDevelopmentId)).forEach((node) => node.remove());
    state.rendered = { count: rows.length, ids: rows.map((row) => row.id), ownerId: snapshot.ownerId };
    if (typeof state.onRendered === "function") state.onRendered({ count: rows.length, ids: rows.map((row) => row.id) });
    globalThis.dispatchEvent?.(new CustomEvent("ayppa:broker-os-curadoria-rendered", { detail: { count: rows.length, ids: rows.map((row) => row.id) } }));
    return state.rendered;
  }

  function clearManaged() {
    document.querySelectorAll("[data-hive-curadoria-managed='true']").forEach((node) => node.remove());
    state.rendered = null;
  }

  function handleEvent(event) {
    if (!state.active || path() !== ROUTE) return;
    if (event?.type === "snapshot" && (event.status === "ready" || event.status === "updated")) {
      renderNative(event.snapshot || runtime()?.getSnapshot(settings()));
    } else if (event?.type === "session" && ["anonymous", "cleared", "rejected"].includes(event.status)) {
      clearManaged();
    }
  }

  async function explicitAccess() {
    const api = runtime();
    if (!api || !state.active) return;
    const config = settings();
    try {
      const result = await api.ensureSession(config);
      if (result?.status === "authenticated") renderNative(result.snapshot || api.getSnapshot(config));
      else await api.requestOwnerAccess(config);
    } catch (error) {
      state.blocker = { code: "owner_access_failed", detail: String(error?.message || "owner_access_failed") };
    }
  }

  function onAccess(event) {
    if (path() !== ROUTE || !event.target?.closest(selectors(ACCESS_BUTTONS))) return;
    void explicitAccess();
  }

  function onRoute() {
    const wasActive = state.active;
    state.active = path() === ROUTE;
    if (!state.active) {
      clearManaged();
      if (wasActive) runtime()?.clear?.();
    }
  }

  function init(options = {}) {
    if (state.initialized) return globalThis.AYPPA_HIVE_BROKER_OS_ADAPTER;
    state.initialized = true;
    state.onRendered = typeof options.onRendered === "function" ? options.onRendered : null;
    state.routeListener = onRoute;
    state.accessListener = onAccess;
    globalThis.addEventListener?.("popstate", state.routeListener);
    globalThis.addEventListener?.("hashchange", state.routeListener);
    globalThis.addEventListener?.("ayppa:route-change", state.routeListener);
    document.addEventListener("click", state.accessListener);
    onRoute();
    if (!state.active) return globalThis.AYPPA_HIVE_BROKER_OS_ADAPTER;
    const api = runtime();
    if (!api) { blocker("curadoria_runtime_missing", "Runtime ABI v24 não está carregado; adapter não consulta fonte alternativa."); return globalThis.AYPPA_HIVE_BROKER_OS_ADAPTER; }
    try {
      const config = settings();
      api.configure(config);
      state.configured = true;
      state.unsubscribe = api.subscribe(handleEvent);
      if (/[?&](ayppaOwnerCode|ayppaOwnerState)=/.test(globalThis.location.search || "")) void api.ensureSession(config).catch((error) => { state.blocker = { code: "owner_callback_failed", detail: String(error?.message || "owner_callback_failed") }; });
    } catch (error) {
      blocker("broker_os_configuration_failed", String(error?.message || "broker_os_configuration_failed"));
    }
    return globalThis.AYPPA_HIVE_BROKER_OS_ADAPTER;
  }

  function destroy() {
    state.unsubscribe?.();
    state.unsubscribe = null;
    if (state.routeListener) globalThis.removeEventListener?.("popstate", state.routeListener);
    if (state.routeListener) globalThis.removeEventListener?.("hashchange", state.routeListener);
    if (state.routeListener) globalThis.removeEventListener?.("ayppa:route-change", state.routeListener);
    if (state.accessListener) document.removeEventListener("click", state.accessListener);
    clearManaged();
    state.initialized = false;
    state.active = false;
    state.configured = false;
    state.routeListener = null;
    state.accessListener = null;
    state.onRendered = null;
  }

  globalThis.AYPPA_HIVE_BROKER_OS_ADAPTER = Object.freeze({ version: "broker-os-consumer-v24", init, destroy, getState: () => ({ active: state.active, configured: state.configured, rendered: state.rendered, blocker: state.blocker }) });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init(), { once: true }); else init();
})();
