/*
 * AYPPA HIVE Curadoria consumer runtime v24.
 *
 * Standalone browser asset: intentionally no imports, no framework and no DOM
 * rendering. Existing Portal consumers own their native renderers and subscribe
 * to this runtime for an authenticated, canonical snapshot.
 */
(() => {
  "use strict";

  const VERSION = "hive-curadoria-runtime-v24";
  if (globalThis.AYPPA_HIVE_CURADORIA_RUNTIME?.version === VERSION) return;

  const PAGE_SIZE = 100;
  const MAX_PAGES = 100;
  const PENDING_TTL_MS = 180000;
  const DEFAULT_SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
  const DEFAULT_ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
  const DEFAULT_BRIDGE_ENDPOINT = "/api/hive/owner-session-bridge";
  const DEFAULT_CONFIG_ENDPOINT = "/api/broker-config";
  const DEFAULT_MAGO_ACCESS_ENDPOINT = "/api/mago-access";
  const PENDING_KEY = "ayppa:hive-curadoria-pkce-v24";
  const AUTH_CODE_PARAM = "ayppaOwnerCode";
  const AUTH_STATE_PARAM = "ayppaOwnerState";
  const JWT = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const HEX32 = /^[0-9a-f]{32}$/i;
  const HEX64 = /^[0-9a-f]{64}$/i;
  const TABLES = [
    "ayppa_curated_developers",
    "ayppa_curated_developments",
    "ayppa_curated_units",
    "ayppa_curated_commercial_versions",
    "ayppa_curated_assets",
    "ayppa_curated_asset_links",
    "ayppa_curated_provenance",
  ];
  const SELECTS = Object.freeze({
    ayppa_curated_developers: "id,owner_id,display_name,legal_name,country_code,created_at",
    ayppa_curated_developments: "id,owner_id,developer_id,display_name,property_type,country_code,state_code,city,private_address,latitude,longitude,created_at",
    ayppa_curated_units: "id,owner_id,development_id,block_code,unit_code,area_m2,attributes,created_at",
    ayppa_curated_commercial_versions: "id,owner_id,development_id,unit_id,revision_no,price_amount,currency_code,availability_code,source_availability_text,offer_details,provenance_id,valid_from,valid_until,created_at",
    ayppa_curated_assets: "id,owner_id,bucket_id,storage_path,original_name,mime_type,size_bytes,asset_kind,sha256,curation_state,source_message_id,source_job_id,source_node_id,source_index,source_row_number,legacy_media_id,created_at",
    ayppa_curated_asset_links: "id,owner_id,asset_id,developer_id,development_id,unit_id,listing_id,usage_role,sort_order,caption,alt_text,created_at",
    ayppa_curated_provenance: "id,owner_id,target_kind,developer_id,development_id,unit_id,source_kind,source_system,external_id,source_message_id,source_job_id,source_node_id,source_index,source_row_number,source_sha256,captured_at",
  });

  const state = {
    config: null,
    configPromise: null,
    settings: null,
    context: null,
    token: null,
    expiresAt: 0,
    owner: null,
    snapshot: null,
    snapshotContextKey: null,
    controller: null,
    ensurePromise: null,
    redirectPromise: null,
    listeners: new Set(),
    realtime: null,
    invalidationTimer: null,
    installed: false,
    generation: 0,
  };

  function runtimeConfig() {
    const value = globalThis.__AYPPA_HIVE_CURADORIA_RUNTIME_CONFIG__;
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function isRecord(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function text(value) {
    return typeof value === "string" ? value : "";
  }

  function cleanPath(value) {
    const raw = text(value) || "/";
    const path = raw.split("?")[0].split("#")[0].replace(/\/+/g, "/");
    return path.length > 1 ? path.replace(/\/+$/, "") : "/";
  }

  function currentOrigin() {
    return text(globalThis.location?.origin || globalThis.window?.location?.origin);
  }

  function currentPath() {
    return cleanPath(globalThis.location?.pathname || globalThis.window?.location?.pathname || "/");
  }

  function uniqueStrings(values) {
    const input = Array.isArray(values) ? values : [];
    return [...new Set(input.map((value) => text(value).trim()).filter(Boolean))];
  }

  function normaliseOrigin(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash) return null;
      return url.origin;
    } catch {
      return null;
    }
  }

  function exactOrigins(settings) {
    return uniqueStrings(settings.allowedOrigins || settings.origins || []).map(normaliseOrigin).filter(Boolean);
  }

  function exactRoutes(settings, requestedRoute) {
    const configured = settings.allowedRoutes || settings.routes || settings.ownerRoutes;
    const values = Array.isArray(configured) && configured.length ? configured : (requestedRoute ? [requestedRoute] : []);
    return uniqueStrings(values).map(cleanPath);
  }

  function contextFor(options = {}, settings = {}) {
    const origin = currentOrigin();
    const route = cleanPath(options.route || currentPath());
    const allowedOrigins = exactOrigins({ ...settings, ...options });
    const allowedRoutes = exactRoutes({ ...settings, ...options }, route);
    if (!origin || !allowedOrigins.includes(origin)) throw new Error("consumer_origin_not_allowlisted");
    if (!allowedRoutes.includes(route)) throw new Error("consumer_route_not_allowlisted");
    if (options.route && cleanPath(options.route) !== route) throw new Error("consumer_route_context_mismatch");
    const consumerId = text(options.consumerId || settings.consumerId || "portal").trim();
    if (!consumerId || consumerId.length > 96 || !/^[A-Za-z0-9._:-]+$/.test(consumerId)) throw new Error("consumer_id_invalid");
    return Object.freeze({ consumerId, origin, route, key: `${consumerId}|${origin}|${route}` });
  }

  function settingsFor(options = {}) {
    const configured = runtimeConfig();
    const ownerSession = isRecord(configured.ownerSession) ? configured.ownerSession : {};
    return {
      ...configured,
      ...options,
      allowedOrigins: options.allowedOrigins || configured.allowedOrigins || configured.origins || [],
      allowedRoutes: options.allowedRoutes || configured.allowedRoutes || configured.routes || configured.ownerRoutes || [],
      consumerId: options.consumerId || configured.consumerId || "portal",
      supabaseOrigin: options.supabaseOrigin || configured.supabaseOrigin || configured.supabase?.url || DEFAULT_SUPABASE_ORIGIN,
      admOrigin: options.admOrigin || configured.admOrigin || ownerSession.admOrigin || DEFAULT_ADM_ORIGIN,
      bridgeEndpoint: options.bridgeEndpoint || configured.bridgeEndpoint || ownerSession.bridgeEndpoint || DEFAULT_BRIDGE_ENDPOINT,
      configEndpoint: options.configEndpoint || configured.configEndpoint || DEFAULT_CONFIG_ENDPOINT,
      magoAccessEndpoint: options.magoAccessEndpoint || configured.magoAccessEndpoint || DEFAULT_MAGO_ACCESS_ENDPOINT,
      allowlistTable: options.allowlistTable || configured.allowlistTable || "ayppa_owner_access",
      allowlistSelect: options.allowlistSelect || configured.allowlistSelect || "user_id,owner_email,enabled",
    };
  }

  const MAGO_CONTEXT_KEYS = Object.freeze([
    "schemaVersion",
    "nodeId",
    "subjectId",
    "role",
    "admAllowed",
    "lequeAllowed",
    "tenantId",
    "propertyKeys",
    "departments",
  ]);
  const MAGO_DEPARTMENTS = Object.freeze(["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]);

  function safeMagoContext(value) {
    if (!isRecord(value) || Object.keys(value).sort().join(",") !== MAGO_CONTEXT_KEYS.slice().sort().join(",")) return null;
    const subjectId = text(value.subjectId).toLowerCase();
    if (value.schemaVersion !== "hive-mago-surface-v49" || value.nodeId !== "EARTH-01" || !UUID.test(subjectId)) return null;
    if (!["owner", "broker", "client", "unassigned"].includes(value.role) || typeof value.admAllowed !== "boolean" || typeof value.lequeAllowed !== "boolean") return null;
    if (value.tenantId !== null && typeof value.tenantId !== "string") return null;
    if (!Array.isArray(value.propertyKeys) || value.propertyKeys.length > 200 || value.propertyKeys.some((item) => typeof item !== "string" || !item.trim() || item.trim().length > 160)) return null;
    if (!Array.isArray(value.departments) || value.departments.length > MAGO_DEPARTMENTS.length || value.departments.some((item) => typeof item !== "string")) return null;
    const departments = value.departments.slice();
    const fullDepartments = departments.length === MAGO_DEPARTMENTS.length && departments.every((item, index) => item === MAGO_DEPARTMENTS[index]);
    if (value.role === "broker" && !value.lequeAllowed) return null;
    if (value.lequeAllowed && (value.role !== "broker" || value.tenantId === null || !fullDepartments)) return null;
    if (!value.lequeAllowed && departments.length !== 0) return null;
    if (value.role === "owner" && (value.admAllowed !== true || value.lequeAllowed || value.tenantId !== null || value.propertyKeys.length !== 0 || departments.length !== 0)) return null;
    if (value.role === "client" && (value.admAllowed || value.lequeAllowed || departments.length !== 0)) return null;
    if (value.role === "unassigned" && (value.admAllowed || value.lequeAllowed || value.tenantId !== null || value.propertyKeys.length !== 0 || departments.length !== 0)) return null;
    return Object.freeze({
      schemaVersion: value.schemaVersion,
      nodeId: value.nodeId,
      subjectId,
      role: value.role,
      admAllowed: value.admAllowed,
      lequeAllowed: value.lequeAllowed,
      tenantId: value.tenantId === null ? null : value.tenantId.trim(),
      propertyKeys: Object.freeze(value.propertyKeys.map((item) => item.trim())),
      departments: Object.freeze(departments),
    });
  }

  function magoAccessUrl(settings) {
    const endpoint = new URL(text(settings.magoAccessEndpoint) || DEFAULT_MAGO_ACCESS_ENDPOINT, currentOrigin());
    if (endpoint.origin !== currentOrigin() || endpoint.protocol !== "https:" || endpoint.pathname !== DEFAULT_MAGO_ACCESS_ENDPOINT || endpoint.search || endpoint.hash) throw new Error("mago_access_endpoint_invalid");
    return endpoint.toString();
  }

  function safeSupabaseOrigin(value) {
    const origin = normaliseOrigin(value);
    return origin && origin === DEFAULT_SUPABASE_ORIGIN ? origin : null;
  }

  function validPublishableKey(value) {
    const key = text(value).trim();
    return Boolean(key) && (key.startsWith("sb_publishable_") || JWT.test(key));
  }

  function validConfig(value, settings) {
    if (!isRecord(value) || value.configured === false) return null;
    const url = safeSupabaseOrigin(value.url || value.supabaseUrl || settings.supabaseOrigin);
    const key = text(value.publishableKey || value.key || settings.publishableKey).trim();
    if (!url || !validPublishableKey(key)) return null;
    return Object.freeze({ url, key });
  }

  async function readConfig(settings) {
    const injected = globalThis.__AYPPA_SUPABASE_CONFIG__;
    const direct = validConfig(injected, settings) || validConfig(settings.supabase || settings, settings);
    if (direct) return direct;
    const fetchImpl = globalThis.fetch;
    if (typeof fetchImpl !== "function") throw new Error("supabase_config_unavailable");
    let response;
    try {
      response = await fetchImpl(settings.configEndpoint, { headers: { Accept: "application/json" }, cache: "no-store" });
    } catch {
      throw new Error("supabase_config_unavailable");
    }
    if (!response.ok) throw new Error("supabase_config_unavailable");
    const value = await response.json().catch(() => null);
    const config = validConfig(value, settings);
    if (!config) throw new Error("supabase_config_invalid");
    return config;
  }

  async function ensureConfig(settings) {
    if (state.config) return state.config;
    if (!state.configPromise) {
      state.configPromise = readConfig(settings).then((config) => {
        state.config = config;
        return config;
      }).finally(() => {
        state.configPromise = null;
      });
    }
    return state.configPromise;
  }

  function bearerHeaders(token, extra = {}) {
    return {
      apikey: state.config.key,
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...extra,
    };
  }

  function emit(event) {
    const value = isRecord(event) ? Object.freeze({ version: VERSION, ...event }) : { version: VERSION, type: "event", value };
    for (const listener of [...state.listeners]) {
      try { listener(value); } catch (error) { setTimeout(() => { throw error; }, 0); }
    }
    return value;
  }

  function randomHex(byteLength) {
    const bytes = new Uint8Array(byteLength);
    if (!globalThis.crypto?.getRandomValues) throw new Error("pkce_random_unavailable");
    globalThis.crypto.getRandomValues(bytes);
    return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function sha256Hex(value) {
    if (!globalThis.crypto?.subtle) throw new Error("pkce_crypto_unavailable");
    const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function storage() {
    try { return globalThis.sessionStorage; } catch { return null; }
  }

  function readPending() {
    const store = storage();
    if (!store) return null;
    try {
      const value = JSON.parse(store.getItem(PENDING_KEY) || "null");
      return isRecord(value) ? value : null;
    } catch { return null; }
  }

  function removePending() {
    try { storage()?.removeItem(PENDING_KEY); } catch {}
  }

  function writePending(value) {
    const store = storage();
    if (!store) throw new Error("pkce_storage_unavailable");
    store.setItem(PENDING_KEY, JSON.stringify(value));
  }

  function clearCallbackQuery() {
    const location = globalThis.location || globalThis.window?.location;
    const history = globalThis.history || globalThis.window?.history;
    if (!location || !history?.replaceState) throw new Error("callback_query_cleanup_unavailable");
    const clean = new URL(location.href || `${location.origin}${location.pathname}${location.search || ""}${location.hash || ""}`);
    clean.searchParams.delete(AUTH_CODE_PARAM);
    clean.searchParams.delete(AUTH_STATE_PARAM);
    history.replaceState(history.state, "", `${clean.pathname}${clean.search}${clean.hash}`);
  }

  function decodeJwtPayload(token) {
    try {
      const encoded = token.split(".")[1];
      const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(encoded.length / 4) * 4, "=");
      return JSON.parse(globalThis.atob(base64));
    } catch { return null; }
  }

  function sessionResponse(value, pending) {
    if (!isRecord(value) || Object.keys(value).length !== 5) return null;
    const token = value.accessToken;
    const expiresAt = value.expiresAt;
    if (value.status !== "session" || value.nonce !== pending.nonce || typeof token !== "string" || !JWT.test(token) || !Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000) + 5) return null;
    const payload = decodeJwtPayload(token);
    if (!isRecord(payload) || !UUID.test(text(payload.sub)) || payload.sub.toLowerCase() !== text(value.ownerId).toLowerCase() || payload.exp !== expiresAt) return null;
    return { token, expiresAt: expiresAt * 1000, ownerId: text(value.ownerId).toLowerCase() };
  }

  function sessionReady() {
    return Boolean(state.owner?.id && state.token && JWT.test(state.token) && state.expiresAt > Date.now() + 5000);
  }

  async function fetchJson(input, init = {}) {
    if (typeof globalThis.fetch !== "function") throw new Error("fetch_unavailable");
    const response = await globalThis.fetch(input, init);
    const body = await response.json().catch(() => null);
    return { response, body };
  }

  async function validateOwnerAccess(token, signal, settings) {
    const userResult = await fetchJson(`${state.config.url}/auth/v1/user`, { headers: bearerHeaders(token), cache: "no-store", signal });
    if (!userResult.response.ok || !isRecord(userResult.body)) throw new Error("owner_auth_rejected");
    const id = text(userResult.body.id).toLowerCase();
    const email = text(userResult.body.email).trim().toLowerCase();
    if (!UUID.test(id) || !email) throw new Error("owner_identity_invalid");
    const url = new URL(`${state.config.url}/rest/v1/${encodeURIComponent(settings.allowlistTable)}`);
    url.searchParams.set("select", settings.allowlistSelect);
    url.searchParams.set("user_id", `eq.${id}`);
    url.searchParams.set("enabled", "eq.true");
    url.searchParams.set("limit", "1");
    url.searchParams.set("offset", "0");
    const allowResult = await fetchJson(url, { headers: bearerHeaders(token), cache: "no-store", signal });
    const rows = Array.isArray(allowResult.body) ? allowResult.body : [];
    if (!allowResult.response.ok || rows.length !== 1) throw new Error("owner_allowlist_rejected");
    const allow = rows[0];
    if (!isRecord(allow) || text(allow.user_id).toLowerCase() !== id || allow.enabled !== true) throw new Error("owner_allowlist_rejected");
    if (allow.owner_email !== null && allow.owner_email !== undefined && text(allow.owner_email).trim().toLowerCase() !== email) throw new Error("owner_email_mismatch");
    return Object.freeze({ id, email });
  }

  function abortCurrent() {
    state.controller?.abort();
    state.controller = null;
  }

  function stopRealtime(reason = "closed") {
    const connection = state.realtime;
    if (!connection) return;
    state.realtime = null;
    if (connection.timer) clearTimeout(connection.timer);
    try { connection.socket.close(); } catch {}
    emit({ type: "realtime", status: reason, context: state.context });
  }

  function clearSnapshotOnly(reason) {
    abortCurrent();
    if (state.invalidationTimer) clearTimeout(state.invalidationTimer);
    state.invalidationTimer = null;
    stopRealtime(reason || "closed");
    state.snapshot = null;
    state.snapshotContextKey = null;
  }

  function clearState({ removePkce = true, reason = "cleared" } = {}) {
    state.generation += 1;
    clearSnapshotOnly("closed");
    state.token = null;
    state.expiresAt = 0;
    state.owner = null;
    state.context = null;
    state.settings = null;
    state.ensurePromise = null;
    state.redirectPromise = null;
    if (removePkce) removePending();
    emit({ type: "session", status: "cleared", reason });
  }

  function guardContext(context) {
    if (!context || !state.context || state.context.key !== context.key) {
      clearSnapshotOnly("context_changed");
      return false;
    }
    return true;
  }

  async function readTable(table, ownerId, signal) {
    const rows = [];
    const seen = new Set();
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const url = new URL(`${state.config.url}/rest/v1/${table}`);
      url.searchParams.set("select", SELECTS[table]);
      url.searchParams.set("owner_id", `eq.${ownerId}`);
      url.searchParams.set("order", "id.asc");
      url.searchParams.set("limit", String(PAGE_SIZE));
      url.searchParams.set("offset", String(page * PAGE_SIZE));
      const result = await fetchJson(url, { headers: bearerHeaders(state.token), cache: "no-store", signal });
      if (!result.response.ok || !Array.isArray(result.body) || result.body.length > PAGE_SIZE) throw new Error(`canonical_${table}_unavailable`);
      for (const row of result.body) {
        if (!isRecord(row) || !UUID.test(text(row.id)) || text(row.owner_id).toLowerCase() !== ownerId || seen.has(text(row.id).toLowerCase())) throw new Error(`canonical_${table}_owner_or_id_invalid`);
        validateContractRow(table, row);
        seen.add(text(row.id).toLowerCase());
        rows.push(sanitizeRecord(row));
      }
      if (result.body.length < PAGE_SIZE) return rows;
    }
    throw new Error(`canonical_${table}_page_limit`);
  }

  function requiredText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function nullableUuid(value) {
    return value === null || value === undefined || UUID.test(text(value));
  }

  function validateContractRow(table, row) {
    const fail = () => { throw new Error(`canonical_${table}_contract_invalid`); };
    if (table === "ayppa_curated_developers" && !requiredText(row.display_name)) fail();
    if (table === "ayppa_curated_developments" && (!requiredText(row.display_name) || !requiredText(row.property_type) || !nullableUuid(row.developer_id))) fail();
    if (table === "ayppa_curated_units" && (!UUID.test(text(row.development_id)) || !requiredText(row.unit_code))) fail();
    if (table === "ayppa_curated_commercial_versions" && (!Number.isSafeInteger(Number(row.revision_no)) || Number(row.revision_no) < 1 || !nullableUuid(row.development_id) || !nullableUuid(row.unit_id) || !requiredText(row.availability_code))) fail();
    if (table === "ayppa_curated_assets" && (!requiredText(row.bucket_id) || !requiredText(row.storage_path) || !requiredText(row.original_name) || !requiredText(row.mime_type) || !requiredText(row.asset_kind) || !requiredText(row.curation_state))) fail();
    if (table === "ayppa_curated_asset_links" && (!UUID.test(text(row.asset_id)) || !nullableUuid(row.developer_id) || !nullableUuid(row.development_id) || !nullableUuid(row.unit_id) || !requiredText(row.usage_role) || !Number.isSafeInteger(Number(row.sort_order)))) fail();
    if (table === "ayppa_curated_provenance" && (!requiredText(row.target_kind) || !requiredText(row.source_kind) || !nullableUuid(row.developer_id) || !nullableUuid(row.development_id) || !nullableUuid(row.unit_id) || !requiredText(row.source_node_id))) fail();
  }

  function sanitizeValue(value, depth = 0) {
    if (value === null || value === undefined || typeof value === "number" || typeof value === "boolean") return value ?? null;
    if (typeof value === "string") return value.replace(/\u0000/g, "").trim().slice(0, 32768);
    if (depth >= 8) return null;
    if (Array.isArray(value)) return value.slice(0, 256).map((item) => sanitizeValue(item, depth + 1));
    if (isRecord(value)) {
      const output = {};
      for (const key of Object.keys(value).slice(0, 256)) {
        const safeKey = text(key).replace(/\u0000/g, "").trim().slice(0, 128);
        if (safeKey) output[safeKey] = sanitizeValue(value[key], depth + 1);
      }
      return output;
    }
    return null;
  }

  function sanitizeRecord(value) {
    return sanitizeValue(value);
  }

  function validateReferences(snapshot) {
    const developerIds = new Set(snapshot.developers.map((row) => row.id));
    const developmentIds = new Set(snapshot.developments.map((row) => row.id));
    const unitIds = new Set(snapshot.units.map((row) => row.id));
    const assetIds = new Set(snapshot.assets.map((row) => row.id));
    const developmentById = new Map(snapshot.developments.map((row) => [row.id, row]));
    const unitById = new Map(snapshot.units.map((row) => [row.id, row]));
    for (const row of snapshot.developments) if (row.developer_id && !developerIds.has(row.developer_id)) throw new Error("canonical_development_reference_invalid");
    for (const row of snapshot.units) if (!developmentIds.has(row.development_id)) throw new Error("canonical_unit_reference_invalid");
    for (const row of snapshot.commercialVersions) {
      if (row.development_id && !developmentIds.has(row.development_id)) throw new Error("canonical_commercial_development_reference_invalid");
      if (row.unit_id && !unitIds.has(row.unit_id)) throw new Error("canonical_commercial_unit_reference_invalid");
      if (row.unit_id && row.development_id && unitById.get(row.unit_id)?.development_id !== row.development_id) throw new Error("canonical_commercial_scope_invalid");
    }
    for (const row of snapshot.assets) if (row.owner_id !== snapshot.ownerId) throw new Error("canonical_asset_owner_invalid");
    for (const row of snapshot.assetLinks) {
      if (!assetIds.has(row.asset_id)) throw new Error("canonical_asset_reference_invalid");
      if (row.developer_id && !developerIds.has(row.developer_id)) throw new Error("canonical_asset_developer_reference_invalid");
      if (row.development_id && !developmentIds.has(row.development_id)) throw new Error("canonical_asset_development_reference_invalid");
      if (row.unit_id && !unitIds.has(row.unit_id)) throw new Error("canonical_asset_unit_reference_invalid");
      if (row.unit_id && row.development_id && unitById.get(row.unit_id)?.development_id !== row.development_id) throw new Error("canonical_asset_scope_invalid");
    }
    for (const row of snapshot.provenance) {
      if (row.developer_id && !developerIds.has(row.developer_id)) throw new Error("canonical_provenance_developer_reference_invalid");
      if (row.development_id && !developmentIds.has(row.development_id)) throw new Error("canonical_provenance_development_reference_invalid");
      if (row.unit_id && !unitIds.has(row.unit_id)) throw new Error("canonical_provenance_unit_reference_invalid");
      if (row.unit_id && row.development_id && unitById.get(row.unit_id)?.development_id !== row.development_id) throw new Error("canonical_provenance_scope_invalid");
    }
    return { developmentById, unitById };
  }

  function latestCommercialByUnit(commercialVersions) {
    const latest = {};
    for (const row of commercialVersions) {
      if (!row.unit_id) continue;
      const current = latest[row.unit_id];
      const revision = Number(row.revision_no);
      const currentRevision = current ? Number(current.revision_no) : -1;
      if (!current || revision > currentRevision || (revision === currentRevision && text(row.created_at).localeCompare(text(current.created_at)) > 0) || (revision === currentRevision && text(row.created_at) === text(current.created_at) && text(row.id) > text(current.id))) latest[row.unit_id] = row;
    }
    return latest;
  }

  function sourceFields(value) {
    const row = sanitizeRecord(value);
    return Object.keys(row || {}).sort().map((name) => ({ name, value: row[name] }));
  }

  function buildSnapshot(raw, context) {
    const refs = validateReferences(raw);
    const latest = latestCommercialByUnit(raw.commercialVersions);
    const developers = new Map(raw.developers.map((row) => [row.id, row]));
    const assetLinksByDevelopment = new Map();
    const assetsById = new Map(raw.assets.map((row) => [row.id, row]));
    const unitsByDevelopment = new Map();
    for (const unit of raw.units) {
      if (!unitsByDevelopment.has(unit.development_id)) unitsByDevelopment.set(unit.development_id, []);
      unitsByDevelopment.get(unit.development_id).push(unit);
    }
    for (const link of raw.assetLinks) {
      const developmentId = link.development_id || (link.unit_id ? refs.unitById.get(link.unit_id)?.development_id : null);
      if (developmentId) {
        if (!assetLinksByDevelopment.has(developmentId)) assetLinksByDevelopment.set(developmentId, []);
        assetLinksByDevelopment.get(developmentId).push(link);
      }
    }

    const developments = raw.developments.map((development) => {
      const units = unitsByDevelopment.get(development.id) || [];
      const links = assetLinksByDevelopment.get(development.id) || [];
      const unitIds = new Set(units.map((unit) => unit.id));
      const commercialVersions = raw.commercialVersions.filter((row) => row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id)));
      const assets = [...new Map(links.map((link) => [link.asset_id, assetsById.get(link.asset_id)]).filter(([, asset]) => asset).map(([id, asset]) => [id, asset])).values()];
      const provenance = raw.provenance.filter((row) => row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id)) || (development.developer_id && row.developer_id === development.developer_id));
      const communityRows = [
        {
          row_kind: "development",
          id: development.id,
          development_id: development.id,
          developer_id: development.developer_id ?? null,
          display_name: development.display_name ?? null,
          property_type: development.property_type ?? null,
          country_code: development.country_code ?? null,
          state_code: development.state_code ?? null,
          city: development.city ?? null,
          private_address: development.private_address ?? null,
          latitude: development.latitude ?? null,
          longitude: development.longitude ?? null,
          unit_count: units.length,
          asset_count: assets.length,
        },
        ...units.map((unit) => ({
          row_kind: "unit",
          id: unit.id,
          development_id: unit.development_id,
          block_code: unit.block_code ?? null,
          unit_code: unit.unit_code ?? null,
          area_m2: unit.area_m2 ?? null,
          attributes: unit.attributes ?? null,
          latest_commercial_revision: latest[unit.id] ? sanitizeRecord(latest[unit.id]) : null,
        })),
      ].map(sanitizeRecord);
      const scopedSourcefields = {
        development: sourceFields(development),
        developer: development.developer_id && developers.get(development.developer_id) ? sourceFields(developers.get(development.developer_id)) : null,
        units: units.map(sourceFields),
        commercial_versions: commercialVersions.map(sourceFields),
        assets: assets.map(sourceFields),
        asset_links: links.map(sourceFields),
        provenance: provenance.map(sourceFields),
      };
      return {
        ...sanitizeRecord(development),
        developer: development.developer_id && developers.get(development.developer_id) ? sanitizeRecord(developers.get(development.developer_id)) : null,
        units: units.map(sanitizeRecord),
        commercial_versions: commercialVersions.map(sanitizeRecord),
        assets: assets.map(sanitizeRecord),
        asset_links: links.map(sanitizeRecord),
        provenance: provenance.map(sanitizeRecord),
        latest_commercial_revision_per_unit: Object.fromEntries(units.map((unit) => [unit.id, latest[unit.id] ? sanitizeRecord(latest[unit.id]) : null])),
        community_rows: communityRows,
        sourcefields: scopedSourcefields,
      };
    });

    const snapshot = {
      schemaVersion: VERSION,
      ownerId: raw.ownerId,
      context: { consumerId: context.consumerId, origin: context.origin, route: context.route },
      tables: {
        ayppa_curated_developers: raw.developers,
        ayppa_curated_developments: raw.developments,
        ayppa_curated_units: raw.units,
        ayppa_curated_commercial_versions: raw.commercialVersions,
        ayppa_curated_assets: raw.assets,
        ayppa_curated_asset_links: raw.assetLinks,
        ayppa_curated_provenance: raw.provenance,
      },
      developers: raw.developers,
      developments,
      units: raw.units,
      commercialVersions: raw.commercialVersions,
      assets: raw.assets,
      assetLinks: raw.assetLinks,
      provenance: raw.provenance,
      latestCommercialRevisionPerUnit: Object.fromEntries(Object.keys(latest).map((unitId) => [unitId, sanitizeRecord(latest[unitId])])),
      community_rows: developments.flatMap((development) => development.community_rows),
      sourcefields: Object.fromEntries(developments.map((development) => [development.id, development.sourcefields])),
      gaps: {
        developmentsWithoutDeveloper: developments.filter((row) => row.developer_id === null).map((row) => row.id),
        unitsWithoutCommercialRevision: raw.units.filter((row) => !latest[row.id]).map((row) => row.id),
        commercialVersionsWithoutPrice: raw.commercialVersions.filter((row) => row.price_amount === null).map((row) => row.id),
        assetsWithoutSha256: raw.assets.filter((row) => row.sha256 === null).map((row) => row.id),
        provenanceWithoutExternalId: raw.provenance.filter((row) => row.external_id === null).map((row) => row.id),
      },
    };
    return snapshot;
  }

  async function loadSnapshot(context, signal) {
    const ownerId = state.owner.id;
    const values = await Promise.all(TABLES.map((table) => readTable(table, ownerId, signal)));
    const raw = {
      ownerId,
      developers: values[0],
      developments: values[1],
      units: values[2],
      commercialVersions: values[3],
      assets: values[4],
      assetLinks: values[5],
      provenance: values[6],
    };
    if (!guardContext(context)) throw new Error("owner_snapshot_context_changed");
    return buildSnapshot(raw, context);
  }

  function signedPath(value) {
    const url = new URL(text(value), state.config.url);
    if (url.origin !== state.config.url || !url.pathname.startsWith("/storage/v1/object/sign/")) throw new Error("signed_asset_origin_invalid");
    return url.toString();
  }

  async function getSignedAssetUrl(assetReference, options = {}) {
    if (!sessionReady() || !state.snapshot) throw new Error("owner_session_required");
    const assetId = text(assetReference?.id || assetReference).toLowerCase();
    const asset = state.snapshot.assets.find((row) => text(row.id).toLowerCase() === assetId);
    if (!asset || asset.owner_id !== state.owner.id || !requiredText(asset.bucket_id) || !requiredText(asset.storage_path) || asset.storage_path.includes("..") || asset.storage_path.startsWith("http://") || asset.storage_path.startsWith("https://")) throw new Error("private_asset_not_allowed");
    const expiresIn = Number(options.expiresIn ?? 120);
    if (!Number.isInteger(expiresIn) || expiresIn < 30 || expiresIn > 300) throw new Error("private_asset_expiry_invalid");
    const path = asset.storage_path.split("/").map((part) => encodeURIComponent(part)).join("/");
    const endpoint = `${state.config.url}/storage/v1/object/sign/${encodeURIComponent(asset.bucket_id)}/${path}`;
    const result = await fetchJson(endpoint, {
      method: "POST",
      headers: bearerHeaders(state.token, { "Content-Type": "application/json" }),
      body: JSON.stringify({ expiresIn }),
      cache: "no-store",
    });
    if (!result.response.ok || !isRecord(result.body)) throw new Error("private_asset_signing_failed");
    return signedPath(result.body.signedURL || result.body.signedUrl);
  }

  function scheduleInvalidation(reason, payload) {
    if (!sessionReady() || !state.context || !state.snapshot || state.invalidationTimer) return;
    state.invalidationTimer = setTimeout(() => {
      state.invalidationTimer = null;
      const context = state.context;
      void ensureSession({ ...state.settings, route: context.route, consumerId: context.consumerId, allowedOrigins: [context.origin], allowedRoutes: [context.route], reason: reason || "realtime" }).then(() => emit({ type: "snapshot", status: "updated", reason: reason || "realtime", payload, snapshot: state.snapshot })).catch((error) => emit({ type: "error", status: "reload_failed", error: error.message }));
    }, 120);
  }

  function startRealtime(context) {
    stopRealtime("closed");
    if (!sessionReady() || !globalThis.WebSocket || !state.config) {
      emit({ type: "realtime", status: "unavailable", context });
      return;
    }
    const socketUrl = new URL(`${state.config.url.replace(/^http/, "ws")}/realtime/v1/websocket`);
    socketUrl.searchParams.set("apikey", state.config.key);
    socketUrl.searchParams.set("vsn", "1.0.0");
    let ref = 0;
    const socket = new globalThis.WebSocket(socketUrl.toString());
    const connection = { socket, timer: null, contextKey: context.key };
    state.realtime = connection;
    emit({ type: "realtime", status: "connecting", context });
    socket.addEventListener?.("open", () => {
      if (state.realtime !== connection || !guardContext(context) || !sessionReady()) return;
      const filter = `owner_id=eq.${state.owner.id}`;
      socket.send(JSON.stringify({
        topic: `realtime:ayppa-curadoria-owner-${state.owner.id}`,
        event: "phx_join",
        payload: {
          config: { broadcast: { self: false }, presence: { key: "" }, postgres_changes: TABLES.map((table) => ({ event: "*", schema: "public", table, filter })) },
          access_token: state.token,
        },
        ref: String(++ref),
      }));
    });
    socket.addEventListener?.("message", (event) => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (message.event === "phx_reply" && message.payload?.status === "ok") emit({ type: "realtime", status: "subscribed", context });
      if (message.event === "postgres_changes") {
        emit({ type: "realtime", status: "change", context, payload: message.payload || null });
        scheduleInvalidation("realtime", message.payload || null);
      }
    });
    socket.addEventListener?.("error", () => emit({ type: "realtime", status: "error", context }));
    socket.addEventListener?.("close", () => {
      if (state.realtime === connection) {
        state.realtime = null;
        emit({ type: "realtime", status: "closed", context });
      }
    });
  }

  async function exchangeCallback(context, settings, signal) {
    const location = globalThis.location || globalThis.window?.location;
    const query = new URLSearchParams(location?.search || "");
    const codes = query.getAll(AUTH_CODE_PARAM);
    const states = query.getAll(AUTH_STATE_PARAM);
    if (!codes.length && !states.length) return null;
    try { clearCallbackQuery(); } catch { removePending(); throw new Error("owner_callback_cleanup_failed"); }
    if (codes.length !== 1 || states.length !== 1 || !HEX64.test(codes[0]) || !HEX32.test(states[0])) { removePending(); throw new Error("owner_callback_invalid"); }
    const pending = readPending();
    const age = pending && Number.isSafeInteger(pending.createdAt) ? Date.now() - pending.createdAt : -1;
    if (!pending || pending.nonce !== states[0] || pending.origin !== context.origin || pending.route !== context.route || pending.consumerId !== context.consumerId || !HEX32.test(text(pending.nonce)) || !HEX64.test(text(pending.codeVerifier)) || age < 0 || age > PENDING_TTL_MS) { removePending(); throw new Error("owner_callback_pending_invalid"); }
    removePending();
    const bridgeUrl = new URL(settings.bridgeEndpoint, settings.admOrigin);
    if (bridgeUrl.origin !== normaliseOrigin(settings.admOrigin) || bridgeUrl.protocol !== "https:") throw new Error("owner_bridge_origin_invalid");
    const result = await fetchJson(bridgeUrl.toString(), {
      method: "POST",
      credentials: "omit",
      redirect: "error",
      cache: "no-store",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ operation: "exchange", consumerOrigin: pending.origin, route: pending.route, nonce: pending.nonce, code: codes[0], codeVerifier: pending.codeVerifier }),
      signal,
    });
    if (!result.response.ok) throw new Error("owner_callback_exchange_rejected");
    const session = sessionResponse(result.body, pending);
    if (!session) throw new Error("owner_callback_session_invalid");
    return session;
  }

  async function ensureSession(options = {}) {
    const settings = settingsFor(options);
    const context = contextFor(options, settings);
    if (state.context && state.context.key !== context.key) {
      clearSnapshotOnly("context_changed");
      state.token = null;
      state.expiresAt = 0;
      state.owner = null;
    }
    state.settings = settings;
    state.context = context;
    if (state.ensurePromise) return state.ensurePromise;
    const generation = ++state.generation;
    state.ensurePromise = (async () => {
      const config = await ensureConfig(settings);
      if (generation !== state.generation || !guardContext(context)) throw new Error("owner_context_changed");
      const controller = new AbortController();
      abortCurrent();
      state.controller = controller;
      let exchanged = null;
      try { exchanged = await exchangeCallback(context, settings, controller.signal); } catch (error) {
        clearState({ removePkce: true, reason: error.message });
        emit({ type: "session", status: "rejected", context, error: error.message });
        throw error;
      }
      if (exchanged) {
        state.token = exchanged.token;
        state.expiresAt = exchanged.expiresAt;
        state.owner = { id: exchanged.ownerId, email: null };
      }
      if (!state.token || !sessionReady()) {
        clearSnapshotOnly("anonymous");
        emit({ type: "session", status: "anonymous", context });
        return { status: "anonymous", context, ownerId: null, snapshot: null };
      }
      try {
        const owner = await validateOwnerAccess(state.token, controller.signal, settings);
        if (generation !== state.generation || !guardContext(context) || controller.signal.aborted) throw new Error("owner_context_changed");
        state.owner = owner;
        emit({ type: "session", status: "validated", context, ownerId: owner.id });
        const snapshot = await loadSnapshot(context, controller.signal);
        if (generation !== state.generation || !guardContext(context) || controller.signal.aborted) throw new Error("owner_context_changed");
        state.snapshot = snapshot;
        state.snapshotContextKey = context.key;
        startRealtime(context);
        emit({ type: "snapshot", status: "ready", context, snapshot });
        return { status: "authenticated", context, ownerId: owner.id, snapshot };
      } catch (error) {
        clearState({ removePkce: false, reason: error.message });
        emit({ type: "session", status: "rejected", context, error: error.message });
        throw error;
      }
    })().finally(() => {
      state.controller = null;
      state.ensurePromise = null;
    });
    return state.ensurePromise;
  }

  async function requestOwnerAccess(options = {}) {
    const settings = settingsFor(options);
    const context = contextFor(options, settings);
    if (sessionReady() && state.context?.key === context.key) return { status: "authenticated", context, ownerId: state.owner.id };
    if (state.redirectPromise) return state.redirectPromise;
    await ensureConfig(settings);
    const nonce = randomHex(16);
    const codeVerifier = randomHex(32);
    const codeChallenge = await sha256Hex(codeVerifier);
    writePending({ nonce, codeVerifier, consumerId: context.consumerId, origin: context.origin, route: context.route, createdAt: Date.now() });
    const destination = new URL("/painel-unico/", settings.admOrigin);
    destination.searchParams.set("curadoriaBridgeMode", "redirect");
    destination.searchParams.set("curadoriaConsumerOrigin", context.origin);
    destination.searchParams.set("curadoriaConsumerRoute", context.route);
    destination.searchParams.set("curadoriaConsumerNonce", nonce);
    destination.searchParams.set("curadoriaCodeChallenge", codeChallenge);
    const location = globalThis.location || globalThis.window?.location;
    if (!location || typeof location.assign !== "function") { removePending(); throw new Error("owner_redirect_unavailable"); }
    state.redirectPromise = Promise.resolve().then(() => {
      location.assign(destination.toString());
      emit({ type: "session", status: "redirect_started", context });
      return { status: "redirect_started", context, destination: destination.toString() };
    }).finally(() => {
      state.redirectPromise = null;
    });
    return state.redirectPromise;
  }

  async function requestMagoSurface(options = {}) {
    const settings = settingsFor(options);
    const context = contextFor(options, settings);
    state.settings = settings;
    if (state.context && state.context.key !== context.key) clearSnapshotOnly("mago_context_changed");
    state.context = context;
    if (!sessionReady()) return { status: "anonymous", context: null };
    const token = state.token;
    try {
      const result = await fetchJson(magoAccessUrl(settings), {
        method: "GET",
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
        signal: options.signal,
      });
      if (options.signal?.aborted) throw new Error("mago_access_aborted");
      if (token !== state.token || state.context?.key !== context.key) return { status: "anonymous", context: null };
      const safeContext = result.response.ok ? safeMagoContext(result.body) : null;
      if (safeContext) return { status: "authorized", context: safeContext };
      if (result.response.status === 401 || result.response.status === 403) {
        clearState({ removePkce: false, reason: "mago_access_rejected" });
        return { status: result.response.status === 403 ? "denied" : "anonymous", context: null };
      }
      return { status: "unavailable", context: null, error: "mago_access_unavailable" };
    } catch (error) {
      if (options.signal?.aborted) throw error;
      return { status: "unavailable", context: null, error: "mago_access_unavailable" };
    }
  }

  function getSnapshot(options = {}) {
    if (!state.snapshot || !state.snapshotContextKey || !sessionReady()) return null;
    try {
      const settings = settingsFor(options);
      const context = contextFor(options, settings);
      if (state.snapshotContextKey !== context.key || state.context?.key !== context.key) return null;
    } catch { return null; }
    return state.snapshot;
  }

  function subscribe(listener) {
    if (typeof listener !== "function") throw new TypeError("curadoria_subscriber_invalid");
    state.listeners.add(listener);
    return () => state.listeners.delete(listener);
  }

  function clear() {
    clearState({ removePkce: true, reason: "explicit_clear" });
  }

  function onContextEvent() {
    if (!state.context) return;
    try {
      const context = contextFor(state.context, state.settings || {});
      if (context.key !== state.context.key) {
        clearState({ removePkce: false, reason: "context_changed" });
        return;
      }
    } catch {
      clearState({ removePkce: false, reason: "context_rejected" });
      return;
    }
    if (!document.hidden && sessionReady()) {
      const context = state.context;
      void ensureSession({ ...state.settings, route: context.route, consumerId: context.consumerId, allowedOrigins: [context.origin], allowedRoutes: [context.route] }).catch(() => {});
    }
  }

  function installLifecycle() {
    if (state.installed) return;
    state.installed = true;
    globalThis.addEventListener?.("popstate", onContextEvent);
    globalThis.addEventListener?.("hashchange", onContextEvent);
    globalThis.addEventListener?.("focus", onContextEvent);
    globalThis.addEventListener?.("visibilitychange", onContextEvent);
  }

  const api = {
    version: VERSION,
    pageSize: PAGE_SIZE,
    tables: TABLES.slice(),
    selects: { ...SELECTS },
    pendingKey: PENDING_KEY,
    configure(options = {}) {
      if (!isRecord(options)) throw new TypeError("curadoria_config_invalid");
      globalThis.__AYPPA_HIVE_CURADORIA_RUNTIME_CONFIG__ = { ...runtimeConfig(), ...options };
      state.settings = settingsFor(options);
      installLifecycle();
      return { ...state.settings };
    },
    ensureSession,
    getSnapshot,
    subscribe,
    requestMagoSurface,
    requestOwnerAccess,
    clear,
    getSignedAssetUrl,
    // Exposed for native consumers that need deterministic, already-sanitized rows.
    sanitizeValue,
  };

  installLifecycle();
  globalThis.AYPPA_HIVE_CURADORIA_RUNTIME = api;
})();
