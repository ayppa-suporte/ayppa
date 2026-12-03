import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';

const raw = readFileSync(new URL('../assets/p2-canonical-gandim.js', import.meta.url), 'utf8');
const bootLine = '  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",() => void boot(),{once:true}); else void boot();';
assert.ok(raw.includes(bootLine));
const source = raw.replace(bootLine, 'globalThis.subject = { state, ensureConfig, CONFIG_ACCESS_ERROR, ownerSessionReady, connectOwnerSessionAutomatically, requestOwnerAccess, ownerAccessFailure, syncRoute, PENDING_STORAGE_KEY, OWNER_ID, installOwnerAccessNotice };');
const origin = 'https://ayppa-portal-novo.vercel.app';
const route = '/crm/construtoras/gandim';
function setup({ pathname = route, pageOrigin = origin, pending } = {}) {
  const storage = new Map();
  const redirects = [];
  const frames = [];
  const location = {
    origin: pageOrigin, pathname, search: '',
    get href() { return this.origin + this.pathname + this.search; },
    replace(url) { redirects.push({ mode: 'replace', url }); },
    assign(url) { redirects.push({ mode: 'assign', url }); },
  };
  const window = { location, addEventListener() {}, dispatchEvent() {} };
  const context = {
    window, location, URL, URLSearchParams, TextEncoder, Uint8Array,
    crypto: webcrypto, Date, Promise, JSON, console,
    sessionStorage: {
      getItem(key) { return storage.get(key) ?? null; },
      setItem(key, value) { storage.set(key, value); },
      removeItem(key) { storage.delete(key); },
    },
    document: { querySelector() { return null; } },
    requestAnimationFrame(fn) { frames.push(fn); return frames.length; },
    atob(value) { return Buffer.from(value, 'base64').toString('binary'); },
  };
  runInNewContext(source, context);
  const subject = context.subject;
  subject.state.route = true;
  subject.state.config = { url: 'https://geihhulnvqzmhzetpbnj.supabase.co', key: 'sb_publishable_test' };
  if (pending) storage.set(subject.PENDING_STORAGE_KEY, JSON.stringify(pending));
  return { ...subject, storage, redirects, frames, context };
}
const freshPending = () => ({ nonce: 'a'.repeat(32), codeVerifier: 'b'.repeat(64), origin, route, createdAt: Date.now() });
async function waitForRedirect(subject) {
  for (let i = 0; i < 20 && !subject.redirects.length; i++) await new Promise(r => setTimeout(r, 5));
  assert.equal(subject.redirects.length, 1);
}

test('initial owner collection reconnects through real allowlisted ADM SSO without requiring a collection button', async () => {
  const s = setup();
  assert.equal(s.connectOwnerSessionAutomatically(), true);
  await waitForRedirect(s);
  const destination = new URL(s.redirects[0].url);
  assert.equal(s.redirects[0].mode, 'replace');
  assert.equal(destination.origin, 'https://ayppa-painel-adm.vercel.app');
  assert.equal(destination.pathname, '/painel-unico/');
  assert.equal(destination.searchParams.get('curadoriaConsumerRoute'), route);
  assert.equal(destination.searchParams.get('curadoriaBridgeMode'), 'redirect');
  assert.match(destination.searchParams.get('curadoriaCodeChallenge'), /^[a-f0-9]{64}$/);
  assert.equal(destination.searchParams.has('accessToken'), false);
  const pending = JSON.parse(s.storage.get(s.PENDING_STORAGE_KEY));
  assert.deepEqual(Object.keys(pending).sort(), ['codeVerifier', 'createdAt', 'nonce', 'origin', 'route']);
  assert.equal(s.state.token, null);
});

test('two concurrent attempts produce only one top-level redirect', async () => {
  const s = setup();
  assert.equal(s.connectOwnerSessionAutomatically(), true);
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  await waitForRedirect(s);
});

test('a fresh pending attempt left by Back does not redirect in a loop', () => {
  const s = setup({ pending: freshPending() });
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  assert.equal(s.redirects.length, 0);
  assert.match(s.state.ownerAccessFeedback, /não foi concluída/);
  assert.equal(s.state.token, null);
});

test('an expired pending attempt can reconnect once with a fresh PKCE', async () => {
  const s = setup({ pending: { ...freshPending(), createdAt: Date.now() - 181000 } });
  assert.equal(s.connectOwnerSessionAutomatically(), true);
  await waitForRedirect(s);
});

test('a server or callback rejection fails closed instead of auto-retrying', () => {
  const s = setup();
  s.state.token = 'stale.token.value';
  s.state.ownerId = s.OWNER_ID;
  s.state.canonical = { cards: [{ id: 'private-card' }] };
  assert.equal(s.ownerAccessFailure(), false);
  assert.equal(s.state.token, null);
  assert.equal(s.state.ownerId, null);
  assert.equal(s.state.canonical, null);
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  assert.equal(s.redirects.length, 0);
});

test('a valid current in-memory owner session does not trigger SSO again', () => {
  const s = setup();
  Object.assign(s.state, { token: 'header.payload.signature', ownerId: s.OWNER_ID, expiresAt: Date.now() + 60000 });
  assert.equal(s.ownerSessionReady(), true);
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  assert.equal(s.redirects.length, 0);
});

test('an expired session cannot be treated as an authenticated owner', () => {
  const s = setup();
  Object.assign(s.state, { token: 'header.payload.signature', ownerId: s.OWNER_ID, expiresAt: Date.now() - 1 });
  assert.equal(s.ownerSessionReady(), false);
});

test('unallowlisted origins never auto-connect to the owner session', () => {
  const s = setup({ pageOrigin: 'https://untrusted.example' });
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  assert.equal(s.redirects.length, 0);
});

test('manual profile reconnection remains available after a cancelled automatic attempt', async () => {
  const s = setup({ pending: freshPending() });
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  void s.requestOwnerAccess();
  await waitForRedirect(s);
  assert.equal(s.redirects[0].mode, 'assign');
});

test('direct UUID entry returns through the existing allowlisted portfolio route without broadening server permissions', async () => {
  const deep = route + '/empreendimentos/8de75f05-1c02-4f8b-867b-e7df4a626f57';
  const s = setup({ pathname: deep });
  assert.equal(s.connectOwnerSessionAutomatically(), true);
  await waitForRedirect(s);
  assert.equal(new URL(s.redirects[0].url).searchParams.get('curadoriaConsumerRoute'), route);
  assert.equal(s.storage.get('ayppa:curadoria-owner-return-v1'), deep);
});

test('the rejected-session banner is removed, not replaced with a public/private fake card', () => {
  assert.equal(raw.includes('Curadoria privada: itens privados ficam ocultos até a autenticação.'), false);
  assert.equal(raw.includes('const OWNER_ACCESS_TITLE'), false);
  assert.equal(raw.includes('localStorage.setItem'), false);
  assert.equal(raw.includes('sessionStorage.setItem("accessToken"'), false);
  assert.ok(raw.includes('const ownerId=await ownerFromToken(session.token)'));
  assert.ok(raw.includes('state.token=null; state.expiresAt=0; state.ownerId=null;'));
  assert.ok(raw.includes('historicalIds.length !== 46'));
  assert.ok(raw.includes('ownerSessionReady() && state.canonical ? `${totalLabel}'));
});

const previewOrigin = 'https://ayppa-portal-novo-git-preview-40bd2a-gilsonsilveiraduarte-9309.vercel.app';
test('the designated Preview uses its own exact origin in the authenticated PKCE request', async () => {
  const s = setup({ pageOrigin: previewOrigin });
  assert.equal(s.connectOwnerSessionAutomatically(), true);
  await waitForRedirect(s);
  const destination = new URL(s.redirects[0].url);
  assert.equal(destination.searchParams.get('curadoriaConsumerOrigin'), previewOrigin);
  assert.equal(JSON.parse(s.storage.get(s.PENDING_STORAGE_KEY)).origin, previewOrigin);
  assert.equal(s.state.token, null);
});
test('other deployments, lookalikes and non-portfolio routes cannot use the Preview session', () => {
  for (const pageOrigin of [previewOrigin + '.untrusted.example', 'https://ayppa-portal-novo-random.vercel.app']) {
    const s = setup({ pageOrigin });
    assert.equal(s.connectOwnerSessionAutomatically(), false);
    assert.equal(s.redirects.length, 0);
  }
  const s = setup({ pageOrigin: previewOrigin, pathname: '/estate' });
  assert.equal(s.connectOwnerSessionAutomatically(), false);
  assert.equal(s.redirects.length, 0);
});

const publicConfig = { configured: true, url: 'https://geihhulnvqzmhzetpbnj.supabase.co', publishableKey: 'sb_publishable_test' };
test('simultaneous startup and focus await one configuration request without poisoning owner access', async () => {
  const s = setup();
  s.state.config = null;
  let resolveFetch;
  let calls = 0;
  s.context.fetch = () => { calls++; return new Promise(resolve => { resolveFetch = resolve; }); };
  const first = s.syncRoute();
  const focus = s.syncRoute();
  assert.equal(calls, 1);
  assert.equal(s.state.ownerAccessFeedback, null);
  assert.equal(s.redirects.length, 0);
  resolveFetch({ ok: true, json: async () => publicConfig });
  await Promise.all([first, focus]);
  await waitForRedirect(s);
  assert.equal(calls, 1);
  assert.equal(s.state.ownerAccessFeedback, null);
});

test('temporary configuration failure can recover on the next normal route event', async () => {
  const s = setup();
  s.state.config = null;
  s.context.fetch = async () => ({ ok: false });
  await s.syncRoute();
  assert.equal(s.state.ownerAccessFeedback, s.CONFIG_ACCESS_ERROR);
  assert.equal(s.redirects.length, 0);
  s.context.fetch = async () => ({ ok: true, json: async () => publicConfig });
  await s.syncRoute();
  await waitForRedirect(s);
  assert.equal(s.state.ownerAccessFeedback, null);
});

test('configuration recovery never clears an authentication rejection or starts a redirect loop', async () => {
  const s = setup();
  s.state.config = null;
  s.ownerAccessFailure('Rejeição autenticada preservada');
  s.context.fetch = async () => ({ ok: true, json: async () => publicConfig });
  await s.syncRoute();
  assert.equal(s.state.ownerAccessFeedback, 'Rejeição autenticada preservada');
  assert.equal(s.redirects.length, 0);
  assert.equal(s.state.token, null);
});
