const SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
const PUBLISHABLE_PREFIX = "sb_publishable_";
const NODE_ID = "EARTH-01";
const SCHEMA_VERSION = "hive-mago-surface-v49";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ROLES = new Set(["owner", "broker", "client", "unassigned"]);
const DEPARTMENTS = Object.freeze(["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]);
const CONTEXT_KEYS = Object.freeze([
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

function validConfiguration(env = process.env) {
  const rawUrl = env?.SUPABASE_URL;
  const key = env?.SUPABASE_PUBLISHABLE_KEY;
  if (
    typeof rawUrl !== "string" ||
    rawUrl !== SUPABASE_ORIGIN ||
    typeof key !== "string" ||
    key.length <= PUBLISHABLE_PREFIX.length ||
    !key.startsWith(PUBLISHABLE_PREFIX) ||
    key !== key.trim()
  )
    return null;
  return { origin: SUPABASE_ORIGIN, key };
}

function bearerToken(request) {
  const value = request?.headers?.authorization;
  if (typeof value !== "string" || value.length > 8192) return null;
  const match = /^Bearer ([^\s,]+)$/i.exec(value);
  return match?.[1] || null;
}

function json(response, status, body) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "private, no-store");
  response.setHeader("Vary", "Authorization");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(JSON.stringify(body));
}

function timeoutSignal() {
  return typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(8000) : undefined;
}

function upstreamOptions(key, token, extra = {}) {
  const options = {
    ...extra,
    redirect: "error",
    cache: "no-store",
    headers: {
      apikey: key,
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...extra.headers,
    },
  };
  const signal = timeoutSignal();
  if (signal) options.signal = signal;
  return options;
}

async function readJson(fetchImpl, url, options) {
  const upstream = await fetchImpl(url, options);
  let body = null;
  try {
    body = await upstream.json();
  } catch {
    body = null;
  }
  return { upstream, body };
}

function validUser(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const id = typeof value.id === "string" ? value.id.toLowerCase() : "";
  return UUID.test(id) ? id : null;
}

function exactDepartments(value) {
  if (!Array.isArray(value) || value.length > DEPARTMENTS.length) return null;
  const result = value.map((item) => (typeof item === "string" ? item : ""));
  if (result.some((item) => !item) || new Set(result).size !== result.length) return null;
  const isEmpty = result.length === 0;
  const isFull = result.length === DEPARTMENTS.length && result.every((item, index) => item === DEPARTMENTS[index]);
  return isEmpty || isFull ? result : null;
}

function safeIdentifier(value, maximum = 160) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maximum ? trimmed : null;
}

function validContext(value, subjectId) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  if (Object.keys(value).sort().join(",") !== CONTEXT_KEYS.slice().sort().join(",")) return null;
  if (value.schemaVersion !== SCHEMA_VERSION || value.nodeId !== NODE_ID) return null;
  if (typeof value.subjectId !== "string" || value.subjectId.toLowerCase() !== subjectId) return null;
  if (!ROLES.has(value.role) || typeof value.admAllowed !== "boolean" || typeof value.lequeAllowed !== "boolean") return null;
  if (value.tenantId !== null && safeIdentifier(value.tenantId, 200) === null) return null;
  if (!Array.isArray(value.propertyKeys) || value.propertyKeys.length > 200) return null;
  const propertyKeys = value.propertyKeys.map((item) => safeIdentifier(item, 160));
  if (propertyKeys.some((item) => item === null) || new Set(propertyKeys).size !== propertyKeys.length) return null;
  const departments = exactDepartments(value.departments);
  if (departments === null) return null;

  if (value.role === "owner") {
    if (value.admAllowed !== true || value.lequeAllowed !== false || value.tenantId !== null || propertyKeys.length !== 0 || departments.length !== 0) return null;
  } else if (value.role === "broker") {
    if (value.admAllowed !== false) return null;
    if (value.lequeAllowed) {
      if (value.tenantId === null || departments.length !== DEPARTMENTS.length) return null;
    } else if (departments.length !== 0) return null;
  } else if (value.role === "client") {
    if (value.admAllowed !== false || value.lequeAllowed !== false || departments.length !== 0) return null;
  } else if (value.admAllowed || value.lequeAllowed || value.tenantId !== null || propertyKeys.length !== 0 || departments.length !== 0) {
    return null;
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    nodeId: NODE_ID,
    subjectId,
    role: value.role,
    admAllowed: value.admAllowed,
    lequeAllowed: value.lequeAllowed,
    tenantId: value.tenantId === null ? null : value.tenantId.trim(),
    propertyKeys,
    departments,
  };
}

export function createMagoAccessHandler({ fetchImpl = globalThis.fetch, env = process.env } = {}) {
  return async function magoAccessHandler(request, response) {
    if (request?.method !== "GET") {
      response.setHeader("Allow", "GET");
      return json(response, 405, { error: "method_not_allowed" });
    }

    const token = bearerToken(request);
    if (!token) return json(response, 401, { error: "authentication_required" });

    const configuration = validConfiguration(env);
    if (!configuration || typeof fetchImpl !== "function") return json(response, 503, { error: "access_unavailable" });

    try {
      const authUrl = new URL("/auth/v1/user", configuration.origin);
      const authResult = await readJson(fetchImpl, authUrl, upstreamOptions(configuration.key, token, { method: "GET" }));
      if (!authResult.upstream.ok) return json(response, 401, { error: "authentication_required" });
      const subjectId = validUser(authResult.body);
      if (!subjectId) return json(response, 401, { error: "authentication_required" });

      const rpcUrl = new URL("/rest/v1/rpc/ayppa_hive_mago_surface_context_v49", configuration.origin);
      const rpcResult = await readJson(
        fetchImpl,
        rpcUrl,
        upstreamOptions(configuration.key, token, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{}",
        })
      );
      if (!rpcResult.upstream.ok) return json(response, 503, { error: "access_unavailable" });
      const context = validContext(rpcResult.body, subjectId);
      if (!context) return json(response, 503, { error: "access_unavailable" });

      // A valid owner/client context is safe to expose with both capabilities false/true as returned.
      // A broker only passes this gate when the RPC proves the owner-approved membership and scope.
      if (context.role === "unassigned" || (context.role === "broker" && !context.lequeAllowed))
        return json(response, 403, { error: "access_denied" });
      return json(response, 200, context);
    } catch {
      return json(response, 503, { error: "access_unavailable" });
    }
  };
}

export { DEPARTMENTS, SCHEMA_VERSION, NODE_ID, validConfiguration, validContext };
export default createMagoAccessHandler();
