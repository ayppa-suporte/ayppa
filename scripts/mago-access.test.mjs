import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import magoAccess, { createMagoAccessHandler } from "../api/mago-access.mjs";

const SUPABASE_URL = "https://geihhulnvqzmhzetpbnj.supabase.co";
const KEY = "sb_publishable_test_key";
const SUBJECT = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";
const TOKEN = "opaque-session-token-not-decoded";
const DEPARTMENTS = ["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"];

function response(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function request(overrides = {}) {
  return { method: "GET", headers: { authorization: `Bearer ${TOKEN}` }, ...overrides };
}

function output() {
  return {
    statusCode: 0,
    headers: new Map(),
    setHeader(name, value) { this.headers.set(name.toLowerCase(), value); },
    end(body) { this.body = body; },
    json() { return JSON.parse(this.body); },
  };
}

function context(overrides = {}) {
  return {
    schemaVersion: "hive-mago-surface-v49",
    nodeId: "EARTH-01",
    subjectId: SUBJECT,
    role: "broker",
    admAllowed: false,
    lequeAllowed: true,
    tenantId: "tenant-real-01",
    propertyKeys: ["property-real-01"],
    departments: DEPARTMENTS,
    ...overrides,
  };
}

function upstream({ user = { id: SUBJECT }, rpc = context(), authStatus = 200, rpcStatus = 200, calls = [] } = {}) {
  return async (input, init = {}) => {
    const url = new URL(input);
    const headers = new Headers(init.headers);
    calls.push({ url, init, headers });
    assert.equal(headers.get("apikey"), KEY);
    assert.equal(headers.get("authorization"), `Bearer ${TOKEN}`);
    if (url.pathname === "/auth/v1/user") return response(user, authStatus);
    if (url.pathname === "/rest/v1/rpc/ayppa_hive_mago_surface_context_v49") {
      assert.equal(init.method, "POST");
      assert.equal(init.body, "{}");
      return response(rpc, rpcStatus);
    }
    throw new Error(`unexpected upstream ${url.pathname}`);
  };
}

async function invoke(handler, req = request()) {
  const res = output();
  await handler(req, res);
  return res;
}

const env = { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY: KEY };

test("GET gate validates auth user then RPC and returns only the safe surface context", async () => {
  const calls = [];
  const result = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ calls }), env }));
  assert.equal(result.statusCode, 200);
  assert.equal(result.headers.get("cache-control"), "private, no-store");
  assert.equal(result.headers.get("vary"), "Authorization");
  assert.deepEqual(result.json(), context());
  assert.equal(JSON.stringify(result.json()).includes(TOKEN), false);
  assert.deepEqual(calls.map(({ url }) => url.pathname), [
    "/auth/v1/user",
    "/rest/v1/rpc/ayppa_hive_mago_surface_context_v49",
  ]);
});

test("owner context is returned with ADM allowed and LEQUE denied", async () => {
  const owner = context({ subjectId: SUBJECT, role: "owner", admAllowed: true, lequeAllowed: false, tenantId: null, propertyKeys: [], departments: [] });
  const result = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: owner }), env }));
  assert.equal(result.statusCode, 200);
  assert.equal(result.json().admAllowed, true);
  assert.equal(result.json().lequeAllowed, false);
});

test("client context is safe but cannot expose LEQUE or departments", async () => {
  const client = context({ subjectId: SUBJECT, role: "client", admAllowed: false, lequeAllowed: false, tenantId: null, propertyKeys: [], departments: [] });
  const result = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: client }), env }));
  assert.equal(result.statusCode, 200);
  assert.deepEqual(result.json().departments, []);
  assert.equal(result.json().lequeAllowed, false);
});

test("missing broker membership is denied even when a broker-shaped response asks for no LEQUE", async () => {
  const result = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: context({ lequeAllowed: false, departments: [] }) }), env }));
  assert.equal(result.statusCode, 403);
  assert.deepEqual(result.json(), { error: "access_denied" });
});

test("unassigned mapping is denied and never auto-assigned", async () => {
  const result = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: context({ role: "unassigned", admAllowed: false, lequeAllowed: false, tenantId: null, propertyKeys: [], departments: [] }) }), env }));
  assert.equal(result.statusCode, 403);
  assert.deepEqual(result.json(), { error: "access_denied" });
});

test("invalid Supabase auth is rejected before the RPC", async () => {
  let rpcCalls = 0;
  const fetchImpl = async (input, init) => {
    const url = new URL(input);
    if (url.pathname.includes("/rpc/")) rpcCalls += 1;
    return response({ message: "sensitive auth detail" }, 401);
  };
  const result = await invoke(createMagoAccessHandler({ fetchImpl, env }));
  assert.equal(result.statusCode, 401);
  assert.deepEqual(result.json(), { error: "authentication_required" });
  assert.equal(rpcCalls, 0);
  assert.equal(result.body.includes("sensitive"), false);
});

test("subject mismatch and malformed RPC are blocked without trusting client inputs", async () => {
  const mismatch = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: context({ subjectId: OTHER }) }), env }));
  assert.equal(mismatch.statusCode, 503);
  const malformed = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: { ...context(), role: "owner", admAllowed: true } }), env }));
  assert.equal(malformed.statusCode, 503);
  const forgedQuery = await invoke(createMagoAccessHandler({ fetchImpl: upstream({ rpc: context() }), env }), request({ url: "/api/mago-access?role=owner&lequeAllowed=true" }));
  assert.equal(forgedQuery.statusCode, 200);
  assert.equal(forgedQuery.json().role, "broker");
});

test("method, bearer, configuration and upstream failures fail closed", async () => {
  const calls = [];
  const handler = createMagoAccessHandler({ fetchImpl: upstream({ calls }), env });
  assert.equal((await invoke(handler, { method: "POST", headers: { authorization: `Bearer ${TOKEN}` } })).statusCode, 405);
  assert.equal((await invoke(handler, { method: "GET", headers: {} })).statusCode, 401);
  assert.equal((await invoke(createMagoAccessHandler({ fetchImpl: upstream({ calls }), env: { ...env, SUPABASE_URL: "https://evil.example" } }))).statusCode, 503);
  assert.equal((await invoke(createMagoAccessHandler({ fetchImpl: upstream({ calls, rpcStatus: 503 }), env }))).statusCode, 503);
});

test("the public listings projection omits private source_url and verified_at fields", async () => {
  const source = await readFile(new URL("../api/public-listings.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(source, /"source_url"/);
  assert.doesNotMatch(source, /"verified_at"/);
});

test("the default export remains a GET-only handler", async () => {
  const result = await invoke(magoAccess, { method: "HEAD", headers: { authorization: `Bearer ${TOKEN}` } });
  assert.equal(result.statusCode, 405);
});
