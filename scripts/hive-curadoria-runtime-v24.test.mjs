import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { webcrypto } from "node:crypto";

const source = readFileSync(new URL("../assets/hive-curadoria-runtime-v24.js", import.meta.url), "utf8");
const ORIGIN = "https://portal.example.test";
const ROUTE = "/consumer/curadoria";
const ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
const SUPABASE = "https://geihhulnvqzmhzetpbnj.supabase.co";
const OWNER_ID = "11111111-1111-4111-8111-111111111111";
const DEVELOPER_ID = "22222222-2222-4222-8222-222222222222";
const DEVELOPMENT_ID = "33333333-3333-4333-8333-333333333333";
const UNIT_ID = "44444444-4444-4444-8444-444444444444";
const ASSET_ID = "55555555-5555-4555-8555-555555555555";
const COMMERCIAL_OLD_ID = "66666666-6666-4666-8666-666666666666";
const COMMERCIAL_NEW_ID = "77777777-7777-4777-8777-777777777777";
const PROVENANCE_ID = "88888888-8888-4888-8888-888888888888";
const SHA256 = "a".repeat(64);

function response(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, async json() { return body; } };
}

function jwt(sub = OWNER_ID, exp = Math.floor(Date.now() / 1000) + 3600) {
  const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${encode({ alg: "none", typ: "JWT" })}.${encode({ sub, exp })}.signature`;
}

function row(owner_id, id, extra = {}) {
  return { id, owner_id, ...extra };
}

function fixtures(unitCount = 101) {
  const units = Array.from({ length: unitCount }, (_, index) => row(OWNER_ID, index === 0 ? UNIT_ID : `${String(index + 9).padStart(8, "0")}-0000-4000-8000-000000000000`, {
    development_id: DEVELOPMENT_ID,
    block_code: index === 0 ? "A" : null,
    unit_code: String(index + 101),
    area_m2: index === 0 ? 101.5 : null,
    attributes: index === 0 ? { note: "  fonte privada  " } : {},
    created_at: "2026-12-01T00:00:00Z",
  }));
  return {
    ayppa_curated_developers: [row(OWNER_ID, DEVELOPER_ID, { display_name: "  Fonte canônica  ", legal_name: null, country_code: "BR", created_at: "2026-12-01T00:00:00Z" })],
    ayppa_curated_developments: [row(OWNER_ID, DEVELOPMENT_ID, { developer_id: DEVELOPER_ID, display_name: " Empreendimento real ", property_type: "Apartamento", country_code: "BR", state_code: "SC", city: "Itapema", private_address: null, latitude: null, longitude: null, created_at: "2026-12-01T00:00:00Z" })],
    ayppa_curated_units: units,
    ayppa_curated_commercial_versions: [
      row(OWNER_ID, COMMERCIAL_OLD_ID, { development_id: DEVELOPMENT_ID, unit_id: UNIT_ID, revision_no: 1, price_amount: 100000, currency_code: "BRL", availability_code: "available", source_availability_text: " Disponível ", offer_details: { title: "Antiga" }, provenance_id: PROVENANCE_ID, valid_from: null, valid_until: null, created_at: "2026-12-01T00:00:00Z" }),
      row(OWNER_ID, COMMERCIAL_NEW_ID, { development_id: DEVELOPMENT_ID, unit_id: UNIT_ID, revision_no: 2, price_amount: null, currency_code: null, availability_code: "reserved", source_availability_text: null, offer_details: { title: "Atual" }, provenance_id: PROVENANCE_ID, valid_from: null, valid_until: null, created_at: "2026-12-02T00:00:00Z" }),
    ],
    ayppa_curated_assets: [row(OWNER_ID, ASSET_ID, { bucket_id: "mago-chat-private", storage_path: `${OWNER_ID}/chat/${ASSET_ID}/${UNIT_ID}.png`, original_name: "Foto.png", mime_type: "image/png", size_bytes: 10, asset_kind: "photo", sha256: SHA256, curation_state: "approved", source_message_id: null, source_job_id: null, source_node_id: "EARTH-01", source_index: null, source_row_number: null, legacy_media_id: null, created_at: "2026-12-01T00:00:00Z" })],
    ayppa_curated_asset_links: [row(OWNER_ID, "99999999-9999-4999-8999-999999999999", { asset_id: ASSET_ID, developer_id: DEVELOPER_ID, development_id: DEVELOPMENT_ID, unit_id: UNIT_ID, listing_id: null, usage_role: " photo ", sort_order: 1, caption: null, alt_text: " Foto privada ", created_at: "2026-12-01T00:00:00Z" })],
    ayppa_curated_provenance: [row(OWNER_ID, PROVENANCE_ID, { target_kind: "unit", developer_id: DEVELOPER_ID, development_id: DEVELOPMENT_ID, unit_id: UNIT_ID, source_kind: "manual", source_system: "admin", external_id: null, source_message_id: null, source_job_id: null, source_node_id: "EARTH-01", source_index: null, source_row_number: null, source_sha256: SHA256, captured_at: "2026-12-01T00:00:00Z" })],
  };
}

class FakeWebSocket {
  static instances = [];
  constructor(url) {
    this.url = url;
    this.readyState = 1;
    this.sent = [];
    this.listeners = new Map();
    FakeWebSocket.instances.push(this);
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  send(value) { this.sent.push(JSON.parse(value)); }
  close() { this.readyState = 3; this.emit("close"); }
  emit(type, value = {}) {
    for (const listener of this.listeners.get(type) || []) listener(value);
  }
}

function setup({ pathname = ROUTE, search = "", fetchImpl = null, withWebSocket = true } = {}) {
  const values = new Map();
  const redirects = [];
  const windowListeners = new Map();
  const location = {
    origin: ORIGIN,
    pathname,
    search,
    hash: "",
    get href() { return `${this.origin}${this.pathname}${this.search}${this.hash}`; },
    assign(url) { redirects.push({ mode: "assign", url }); },
    replace(url) { redirects.push({ mode: "replace", url }); },
  };
  const history = {
    state: null,
    replaceState(_state, _title, value) {
      const parsed = new URL(value, location.origin);
      location.pathname = parsed.pathname;
      location.search = parsed.search;
      location.hash = parsed.hash;
    },
  };
  const document = {
    hidden: false,
    addEventListener(type, listener) { windowListeners.set(`document:${type}`, listener); },
    removeEventListener() {},
  };
  const window = {
    location,
    history,
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    removeEventListener() {},
  };
  const context = {
    window,
    location,
    history,
    document,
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
    crypto: webcrypto,
    sessionStorage: {
      getItem(key) { return values.get(key) ?? null; },
      setItem(key, value) { values.set(key, String(value)); },
      removeItem(key) { values.delete(key); },
    },
    atob(value) { return Buffer.from(value, "base64").toString("binary"); },
    setTimeout,
    clearTimeout,
    fetch: fetchImpl || (async () => { throw new Error("unexpected_fetch"); }),
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    removeEventListener() {},
  };
  if (withWebSocket) context.WebSocket = FakeWebSocket;
  runInNewContext(source, context);
  const runtime = context.AYPPA_HIVE_CURADORIA_RUNTIME;
  runtime.configure({
    consumerId: "test-consumer",
    allowedOrigins: [ORIGIN],
    allowedRoutes: [pathname],
    publishableKey: "sb_publishable_test",
    supabaseOrigin: SUPABASE,
  });
  return { context, runtime, values, redirects, location, document, windowListeners };
}

function apiFetch({ rows = fixtures(), owner = OWNER_ID, accessToken = jwt(), calls = [], signed = false } = {}) {
  return async (input, init = {}) => {
    const url = new URL(input);
    calls.push({ url, init });
    if (url.origin === ADM_ORIGIN && url.pathname === "/api/hive/owner-session-bridge") {
      return response({ status: "session", nonce: JSON.parse(init.body).nonce, ownerId: owner, accessToken, expiresAt: JSON.parse(Buffer.from(accessToken.split(".")[1], "base64url").toString()).exp });
    }
    if (url.pathname === "/auth/v1/user") return response({ id: owner, email: "owner@example.test" });
    if (url.pathname === "/rest/v1/ayppa_owner_access") return response([{ user_id: owner, owner_email: "owner@example.test", enabled: true }]);
    if (url.pathname.startsWith("/storage/v1/object/sign/mago-chat-private/") && signed) return response({ signedURL: `${SUPABASE}/storage/v1/object/sign/mago-chat-private/${owner}/chat/signed?token=private` });
    const table = url.pathname.split("/").pop();
    if (rows[table]) {
      const offset = Number(url.searchParams.get("offset") || 0);
      const limit = Number(url.searchParams.get("limit") || 100);
      return response(rows[table].slice(offset, offset + limit));
    }
    throw new Error(`unexpected_fetch:${url.pathname}`);
  };
}

function primeCallback(subject) {
  return subject.runtime.requestOwnerAccess().then((result) => {
    assert.equal(result.status, "redirect_started");
    const pending = JSON.parse(subject.values.get(subject.runtime.pendingKey));
    subject.location.search = `?ayppaOwnerCode=${"c".repeat(64)}&ayppaOwnerState=${pending.nonce}`;
    return pending;
  });
}


test("runtime is standalone, does not replace Gandin consumer bridge, and does not auto-redirect anonymous sessions", async () => {
  const subject = setup();
  subject.context.__AYPPA_CURADORIA_CONSUMER__ = { requestOwnerAccess: "existing" };
  const result = await subject.runtime.ensureSession();
  assert.equal(result.status, "anonymous");
  assert.equal(subject.redirects.length, 0);
  assert.equal(subject.runtime.getSnapshot(), null);
  assert.equal(subject.values.size, 0);
  assert.equal(subject.runtime.version, "hive-curadoria-runtime-v24");
});

test("explicit requestOwnerAccess uses exact context PKCE and stores no token", async () => {
  const subject = setup();
  const result = await subject.runtime.requestOwnerAccess();
  assert.equal(result.status, "redirect_started");
  assert.equal(subject.redirects.length, 1);
  const destination = new URL(subject.redirects[0].url);
  assert.equal(destination.origin, ADM_ORIGIN);
  assert.equal(destination.searchParams.get("curadoriaBridgeMode"), "redirect");
  assert.equal(destination.searchParams.get("curadoriaConsumerOrigin"), ORIGIN);
  assert.equal(destination.searchParams.get("curadoriaConsumerRoute"), ROUTE);
  assert.match(destination.searchParams.get("curadoriaCodeChallenge"), /^[a-f0-9]{64}$/);
  const pending = JSON.parse(subject.values.get(subject.runtime.pendingKey));
  assert.deepEqual(Object.keys(pending).sort(), ["codeVerifier", "consumerId", "createdAt", "nonce", "origin", "route"]);
  assert.equal(JSON.stringify(pending).includes("accessToken"), false);
});

test("authenticated callback revalidates auth plus allowlist, reads all seven canonical tables with page 100, and derives ABI rows", async () => {
  const rows = fixtures();
  const calls = [];
  const subject = setup({ fetchImpl: apiFetch({ rows, calls, signed: true }) });
  await primeCallback(subject);
  const result = await subject.runtime.ensureSession();
  assert.equal(result.status, "authenticated");
  assert.equal(result.ownerId, OWNER_ID);
  const snapshot = result.snapshot;
  assert.equal(snapshot.developments.length, 1);
  assert.equal(snapshot.units.length, 101);
  assert.equal(snapshot.community_rows.length, 102);
  assert.ok(snapshot.developments[0].sourcefields);
  assert.ok(Array.isArray(snapshot.developments[0].sourcefields.units));
  assert.equal(snapshot.latestCommercialRevisionPerUnit[UNIT_ID].revision_no, 2);
  assert.equal(snapshot.latestCommercialRevisionPerUnit[rows.ayppa_curated_units[1].id], undefined);
  assert.equal(snapshot.developments[0].community_rows.find((item) => item.id === rows.ayppa_curated_units[1].id).latest_commercial_revision, null);
  assert.equal(snapshot.developments[0].developer.display_name, "Fonte canônica");
  assert.deepEqual(snapshot.gaps.unitsWithoutCommercialRevision.length, 100);
  assert.equal(new Set(calls.filter((call) => call.url.pathname.includes("/rest/v1/ayppa_curated_")).map((call) => call.url.pathname.split("/").pop())).size, 7);
  const unitOffsets = calls.filter((call) => call.url.pathname.endsWith("/ayppa_curated_units")).map((call) => call.url.searchParams.get("offset"));
  assert.deepEqual(unitOffsets, ["0", "100"]);
  assert.equal(calls.some((call) => call.url.pathname === "/rest/v1/ayppa_owner_access"), true);
  assert.equal(subject.values.has(subject.runtime.pendingKey), false);
  assert.equal(subject.runtime.getSnapshot().ownerId, OWNER_ID);
});

test("private signed asset helper never accepts a public URL and returns only a same-origin signed path", async () => {
  const calls = [];
  const subject = setup({ fetchImpl: apiFetch({ calls, signed: true }) });
  await primeCallback(subject);
  await subject.runtime.ensureSession();
  const url = await subject.runtime.getSignedAssetUrl(ASSET_ID, { expiresIn: 60 });
  assert.equal(new URL(url).origin, SUPABASE);
  assert.match(new URL(url).pathname, /^\/storage\/v1\/object\/sign\//);
  await assert.rejects(() => subject.runtime.getSignedAssetUrl("https://public.example/asset.png"), /private_asset_not_allowed/);
  const signingCall = calls.find((call) => call.url.pathname.startsWith("/storage/v1/object/sign/"));
  assert.equal(JSON.parse(signingCall.init.body).expiresIn, 60);
});

test("realtime reports actual statuses and invalidates by rereading, without a fake acknowledgement", async () => {
  const calls = [];
  const events = [];
  const subject = setup({ fetchImpl: apiFetch({ calls }) });
  const unsubscribe = subject.runtime.subscribe((event) => events.push(event));
  await primeCallback(subject);
  await subject.runtime.ensureSession();
  const socket = FakeWebSocket.instances.at(-1);
  assert.ok(socket);
  socket.emit("open");
  const join = socket.sent.find((message) => message.event === "phx_join");
  assert.equal(join.payload.config.postgres_changes.length, 7);
  socket.emit("message", { data: JSON.stringify({ event: "phx_reply", payload: { status: "ok" } }) });
  socket.emit("message", { data: JSON.stringify({ event: "postgres_changes", payload: { data: { table: "ayppa_curated_units", record: { id: UNIT_ID } } } }) });
  await new Promise((resolve) => setTimeout(resolve, 180));
  assert.equal(events.some((event) => event.type === "realtime" && event.status === "connecting"), true);
  assert.equal(events.some((event) => event.type === "realtime" && event.status === "subscribed"), true);
  assert.equal(events.some((event) => event.type === "realtime" && event.status === "change"), true);
  assert.ok(calls.filter((call) => call.url.pathname.endsWith("/ayppa_curated_units")).length >= 1);
  assert.equal(source.includes("curadoria_consumer_ack"), false);
  unsubscribe();
});

test("snapshot is rejected across a route context change and clear only affects the new runtime", async () => {
  const subject = setup({ fetchImpl: apiFetch() });
  await primeCallback(subject);
  await subject.runtime.ensureSession();
  assert.ok(subject.runtime.getSnapshot());
  subject.location.pathname = "/different-surface";
  assert.equal(subject.runtime.getSnapshot(), null);
  subject.runtime.clear();
  assert.equal(subject.runtime.getSnapshot(), null);
  assert.equal(subject.context.__AYPPA_CURADORIA_CONSUMER__, undefined);
});
