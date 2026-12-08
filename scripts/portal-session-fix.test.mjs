import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const clientSource = readFileSync(new URL("../assets/mago-access-client-v49.js", import.meta.url), "utf8");
const runtimeSource = readFileSync(new URL("../assets/hive-curadoria-runtime-v24.js", import.meta.url), "utf8");
const loaderSource = readFileSync(new URL("../assets/hive-consumer-loader-v24.js", import.meta.url), "utf8");
const ORIGIN = "https://ayppa-portal-novo.vercel.app";
const OWNER_ID = "11111111-1111-4111-8111-111111111111";
const TOKEN = "memory-only.header.payload";
const MAGO_CONTEXT = {
  schemaVersion: "hive-mago-surface-v49",
  nodeId: "EARTH-01",
  subjectId: OWNER_ID,
  role: "broker",
  admAllowed: false,
  lequeAllowed: true,
  tenantId: "tenant-real-01",
  propertyKeys: ["property-real-01"],
  departments: ["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"],
};

function runtimeContext({ fetchImpl, token = TOKEN } = {}) {
  const listeners = new Set();
  const location = { origin: ORIGIN, pathname: "/portal", search: "", hash: "" };
  const windowListeners = new Map();
  const context = {
    location,
    window: { location },
    document: { hidden: false, addEventListener() {}, removeEventListener() {} },
    navigator: { onLine: true },
    URL,
    URLSearchParams,
    TextEncoder,
    Uint8Array,
    AbortController,
    Promise,
    Date,
    JSON,
    Map,
    Set,
    Object,
    Array,
    Math,
    Number,
    String,
    RegExp,
    Error,
    TypeError,
    console,
    setTimeout,
    clearTimeout,
    fetch: fetchImpl || (async () => { throw new Error("unexpected_fetch"); }),
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    removeEventListener(type, listener) { windowListeners.delete(type); },
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
  };
  const instrumentedRuntimeSource = runtimeSource.replace(
    "  installLifecycle();\n  globalThis.AYPPA_HIVE_CURADORIA_RUNTIME = api;",
    "  globalThis.__testState = state;\n  installLifecycle();\n  globalThis.AYPPA_HIVE_CURADORIA_RUNTIME = api;"
  );
  assert.notEqual(instrumentedRuntimeSource, runtimeSource);
  runInNewContext(instrumentedRuntimeSource, context);
  const runtime = context.AYPPA_HIVE_CURADORIA_RUNTIME;
  runtime.configure({ consumerId: "portal.mago-v49", allowedOrigins: [ORIGIN], allowedRoutes: ["/portal"], magoAccessEndpoint: "/api/mago-access" });
  return { context, runtime, listeners, location, windowListeners };
}

function response(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, async json() { return body; } };
}

test("runtime bridge remains anonymous without an existing in-memory session", async () => {
  let calls = 0;
  const subject = runtimeContext({ fetchImpl: async () => { calls += 1; return response(MAGO_CONTEXT); } });
  const result = await subject.runtime.requestMagoSurface();
  assert.equal(result.status, "anonymous");
  assert.equal(result.context, null);
  assert.equal(calls, 0);
});

test("runtime bridge uses only the in-memory session token for the strict GET and returns safe JSON", async () => {
  let observed = null;
  const subject = runtimeContext({
    fetchImpl: async (input, init = {}) => {
      observed = { input: String(input), init };
      return response(MAGO_CONTEXT);
    },
  });
  Object.assign(subject.context.__testState, { token: TOKEN, expiresAt: Date.now() + 60000, owner: { id: OWNER_ID } });
  const result = await subject.runtime.requestMagoSurface();
  assert.equal(result.status, "authorized");
  assert.deepEqual({ ...result.context }, MAGO_CONTEXT);
  assert.equal(observed.input, `${ORIGIN}/api/mago-access`);
  assert.equal(observed.init.method, "GET");
  assert.equal(observed.init.credentials, "omit");
  assert.equal(observed.init.headers.Authorization, `Bearer ${TOKEN}`);
  assert.equal(JSON.stringify(result).includes(TOKEN), false);
});

test("Mago client delegates to runtime and never reads or publishes a token", async () => {
  const calls = [];
  const runtimeListeners = new Set();
  const fakeRuntime = {
    subscribe(listener) { runtimeListeners.add(listener); return () => runtimeListeners.delete(listener); },
    async requestMagoSurface(options) {
      calls.push(options);
      return { status: "authorized", context: MAGO_CONTEXT };
    },
  };
  const eventListeners = new Map();
  const context = {
    location: { origin: ORIGIN, pathname: "/portal" },
    AYPPA_HIVE_CURADORIA_RUNTIME: fakeRuntime,
    AbortController,
    Promise,
    Object,
    Array,
    Set,
    String,
    TypeError,
    Error,
    JSON,
    console,
    addEventListener(type, listener) { eventListeners.set(type, listener); },
    removeEventListener(type) { eventListeners.delete(type); },
  };
  runInNewContext(clientSource, context);
  await new Promise((resolve) => setTimeout(resolve, 0));
  const api = context.AYPPA_MAGO_ACCESS_V49;
  assert.equal(api.getState().status, "authorized");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].route, "/portal");
  assert.equal(calls[0].consumerId, "portal.mago-v49");
  assert.equal("token" in calls[0], false);
  assert.equal(JSON.stringify(api.getState()).includes(TOKEN), false);
  assert.equal(JSON.stringify([...runtimeListeners]).includes(TOKEN), false);
  assert.doesNotMatch(clientSource, /__AYPPA_SUPABASE_SESSION__|AYPPA_AUTH_SESSION|readExistingToken/);
  api.destroy();
});

test("portal loader configures only the runtime and does not auto-open owner access", () => {
  assert.match(loaderSource, /route === PORTAL_ROUTE/);
  assert.match(loaderSource, /loadAsset\("hive-curadoria-runtime-v24"\)/);
  assert.match(loaderSource, /consumerId: "portal\.mago-v49"/);
  assert.match(loaderSource, /magoAccessEndpoint: "\/api\/mago-access"/);
  assert.doesNotMatch(loaderSource, /ensureSession\(|requestOwnerAccess\(/);
});

test("runtime source exposes the Mago bridge but keeps the token private to state", () => {
  assert.match(runtimeSource, /requestMagoSurface/);
  const start = runtimeSource.indexOf("async function requestMagoSurface");
  const end = runtimeSource.indexOf("function getSnapshot", start);
  const bridgeSource = runtimeSource.slice(start, end);
  assert.match(bridgeSource, /Authorization: `Bearer \$\{token\}`/);
  assert.doesNotMatch(bridgeSource, /return \{[^}]*token/);
  assert.doesNotMatch(bridgeSource, /emit\([^;]*token/);
});

test("Mago client uses each actual route and never requests an invented /portal context", async () => {
  for (const route of ["/portal", "/crm", "/360/demo/live-studio"]) {
    const calls = [];
    const context = {
      location: { origin: ORIGIN, pathname: route },
      AYPPA_HIVE_CURADORIA_RUNTIME: {
        subscribe() { return () => {}; },
        async requestMagoSurface(options) {
          calls.push(options);
          return { status: "anonymous", context: null };
        },
      },
      AbortController, Promise, Object, Array, Set, String, TypeError, Error,
      addEventListener() {}, removeEventListener() {},
    };
    runInNewContext(clientSource, context);
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(calls.length, 1);
    assert.equal(calls[0].route, route);
    assert.deepEqual([...calls[0].allowedRoutes], [route]);
    assert.equal(context.AYPPA_MAGO_ACCESS_V49.getState().status, "anonymous");
    context.AYPPA_MAGO_ACCESS_V49.destroy();
  }
});
