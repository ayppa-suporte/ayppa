(() => {
  "use strict";

  const VERSION = "hive-consumer-crm360-v24";
  const CONSUMER_ID = "portal.crm360";
  const ROUTES = new Set(["/crm", "/app/imob", "/crm/imoveis", "/crm/dados", "/crm/construtoras"]);
  const SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
  const ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const state = { route: null, runtime: null, snapshot: null, authenticated: false, generation: 0, frame: 0, observer: null, unsubscribe: null, accessNodes: new Map(), originals: new Map(), emptyBackup: null, appliedKey: "", historyInstalled: false, accessBusy: false };

  const path = () => String(globalThis.location?.pathname || "/").replace(/\/+/g, "/").replace(/\/+$/, "") || "/";
  const currentRoute = () => { const value = path(); return ROUTES.has(value) ? value : null; };
  const text = (value) => value === null || value === undefined || String(value).trim() === "" ? "—" : String(value).trim();
  const num = (value) => value === null || value === undefined || value === "" || !Number.isFinite(Number(value)) ? null : Number(value);
  const safeId = (value) => UUID.test(String(value || "")) ? String(value).toLowerCase() : null;
  const norm = (value) => String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const own = (node) => node && node.dataset && node.dataset.hiveCrm360 === "true";
  const q = (selector, root = document) => root.querySelector(selector);
  const qa = (selector, root = document) => [...root.querySelectorAll(selector)];
  const node = (tag, className, value) => { const item = document.createElement(tag); if (className) item.className = className; if (value !== undefined) item.textContent = text(value); return item; };
  const setText = (item, value) => { if (item && item.textContent !== String(value)) item.textContent = String(value); };
  const remember = (item) => { if (item && !state.originals.has(item)) state.originals.set(item, item.textContent); return item; };
  const setRemembered = (item, value) => { if (!item) return; remember(item); setText(item, value); };
  const configured = () => globalThis.__AYPPA_HIVE_CURADORIA_RUNTIME_CONFIG__ || {};

  function runtimeSettings() {
    const origin = String(globalThis.location?.origin || "");
    const current = configured();
    const origins = Array.isArray(current.allowedOrigins) && current.allowedOrigins.length ? current.allowedOrigins.slice() : [origin];
    return { consumerId: CONSUMER_ID, allowedOrigins: origins, allowedRoutes: [...ROUTES], supabaseOrigin: SUPABASE_ORIGIN, admOrigin: ADM_ORIGIN, bridgeEndpoint: "/api/hive/owner-session-bridge", configEndpoint: "/api/broker-config", allowlistTable: "ayppa_owner_access", allowlistSelect: "user_id,owner_email,enabled" };
  }

  function cleanOwn() {
    qa("[data-hive-crm360-created=\"true\"]").forEach((item) => item.remove());
    qa("[data-hive-crm360=\"true\"]").forEach((item) => { item.removeAttribute("data-hive-crm360"); item.removeAttribute("data-hive-crm360-created"); item.removeAttribute("data-hive-crm360-development-id"); item.removeAttribute("data-hive-crm360-unit-id"); item.removeAttribute("data-hive-crm360-developer-id"); item.removeAttribute("data-hive-crm360-record-count"); });
    state.originals.forEach((value, item) => { if (item.isConnected) item.textContent = value; });
    state.originals.clear();
    if (state.emptyBackup && state.emptyBackup.host && state.emptyBackup.host.isConnected && !q(".cv-results__empty", state.emptyBackup.host)) state.emptyBackup.host.appendChild(state.emptyBackup.node.cloneNode(true));
    state.emptyBackup = null;
    qa("[data-hive-crm360-key]").forEach((item) => item.removeAttribute("data-hive-crm360-key"));
    state.appliedKey = "";
  }

  function teardown() {
    state.generation += 1;
    if (state.frame) cancelAnimationFrame(state.frame);
    state.frame = 0;
    state.observer?.disconnect(); state.observer = null;
    state.unsubscribe?.(); state.unsubscribe = null;
    state.accessNodes.forEach((handler, item) => item.removeEventListener("click", handler)); state.accessNodes.clear();
    cleanOwn();
    state.route = null; state.snapshot = null; state.authenticated = false;
  }

  function snapshotKey() {
    const snapshot = state.snapshot;
    if (!snapshot) return "";
    const developmentIds = (snapshot.developments || []).map((item) => item.id).filter(Boolean).join(",");
    const unitIds = (snapshot.units || []).map((item) => item.id).filter(Boolean).join(",");
    return `${state.route}|${developmentIds}|${unitIds}|${(snapshot.commercialVersions || []).length}`;
  }

  function developmentRows(snapshot) {
    return (snapshot?.developments || []).filter((item) => safeId(item?.id)).map((development) => ({
      development,
      units: (snapshot.units || []).filter((item) => item.development_id === development.id && safeId(item.id)),
      latest: snapshot.latestCommercialRevisionPerUnit || {},
    }));
  }

  function addDetail(dl, label, value) { const pair = node("div"); pair.append(node("dt", null, label), node("dd", null, value)); dl.appendChild(pair); }
  function addLatestStatus(body, row, latest) {
    const commercial = row?.id ? latest?.[row.id] || null : null;
    const value = commercial?.availability_code ?? commercial?.source_availability_text ?? null;
    const status = node("div", "cv-card__status"); status.setAttribute("aria-label", "Status canônico da unidade");
    status.append(node("span", "cv-status", value)); body.appendChild(status);
    return commercial;
  }

  function buildUnitCard(development, unit, latest) {
    const card = node("article", "cv-card"); card.dataset.hiveCrm360 = "true"; card.dataset.hiveCrm360Created = "true"; card.dataset.hiveCrm360DevelopmentId = development.id; if (unit?.id) card.dataset.hiveCrm360UnitId = unit.id; card.setAttribute("aria-label", `${text(development.display_name)}${unit ? ` · ${text(unit.unit_code)}` : ""}`);
    const body = node("div", "cv-card__body"); const origin = node("div", "cv-card__origin"); origin.append(node("span", null, "Origem"), node("strong", null, text(development.developer?.display_name))); body.appendChild(origin);
    body.appendChild(node("h3", null, `${text(development.display_name)}${unit ? ` · ${text(unit.unit_code)}` : ""}`));
    const details = node("dl", "cv-card__details"); addDetail(details, "Unidade", unit?.unit_code); addDetail(details, "Bloco", unit?.block_code); addDetail(details, "Área", unit && unit.area_m2 !== null && unit.area_m2 !== undefined ? `${text(unit.area_m2)} m²` : null); body.appendChild(details);
    const commercial = addLatestStatus(body, unit, latest); const price = node("div", "cv-card__price"); price.append(node("span", null, "Preço"), node("strong", null, commercial?.price_amount === null || commercial?.price_amount === undefined ? null : `${text(commercial.price_amount)} ${text(commercial.currency_code)}`)); body.appendChild(price);
    card.appendChild(body); return card;
  }

  function renderInventory(snapshot) {
    const grid = q(".cv-results__grid"); if (!grid) return [];
    const rows = developmentRows(snapshot); const rendered = [];
    const empty = q(".cv-results__empty", grid);
    if (empty && rows.some((row) => row.units.length)) { state.emptyBackup = { host: grid, node: empty.cloneNode(true) }; empty.remove(); }
    rows.forEach(({ development, units, latest }) => {
      const items = units.length ? units : [null];
      items.forEach((unit) => { const card = buildUnitCard(development, unit, latest); grid.appendChild(card); rendered.push(card); });
    });
    const summary = q(".cv-results__summary"); if (summary) setRemembered(summary, `${rendered.length} ${rendered.length === 1 ? "imóvel" : "imóveis"} encontrados`);
    const notice = q(".cv-results__notice"); if (notice) setRemembered(notice, "Origem: Curadoria HIVE · sessão owner-only · snapshot canônico");
    return rendered;
  }

  function renderDirectory(snapshot) {
    const grid = q(".crm-public-directory__grid"); if (!grid) return [];
    const developers = snapshot.developers || []; const rendered = [];
    developers.filter((item) => safeId(item?.id)).forEach((developer) => {
      const card = qa(".crm-public-directory__card", grid).find((item) => norm(q("h2", item)?.textContent) === norm(developer.display_name));
      if (!card) return;
      const count = (snapshot.developments || []).filter((item) => item.developer_id === developer.id).length;
      card.dataset.hiveCrm360 = "true"; card.dataset.hiveCrm360DeveloperId = developer.id; rendered.push(card);
      const listing = q(".crm-public-directory__listing-count", card); if (listing) setRemembered(listing, `${count} ${count === 1 ? "empreendimento" : "empreendimentos"}`);
      const basis = q(".crm-public-directory__basis", card); if (basis) setRemembered(basis, "Curadoria HIVE · owner-only · snapshot canônico");
    });
    return rendered;
  }

  function renderDataHub(snapshot) {
    const cards = qa(".crm-luxury-card"); if (!cards.length) return [];
    const units = snapshot.units || []; const revisions = snapshot.latestCommercialRevisionPerUnit || {};
    const availability = units.filter((unit) => revisions[unit.id]?.availability_code).length;
    const priceCard = cards.find((card) => norm(q("h3", card)?.textContent).startsWith("preco por m"));
    const availabilityCard = cards.find((card) => norm(q("h3", card)?.textContent).startsWith("disponibilidade e precos"));
    [priceCard, availabilityCard].filter(Boolean).forEach((card) => { card.dataset.hiveCrm360 = "true"; card.dataset.hiveCrm360RecordCount = String(units.length); });
    if (priceCard) { const strong = q("strong", priceCard); if (strong) setRemembered(strong, "—"); const badge = q(".crm-badge", priceCard); if (badge) setRemembered(badge, "CURADORIA HIVE · OWNER"); }
    if (availabilityCard) { const strong = q("strong", availabilityCard); if (strong) setRemembered(strong, `${units.length} ${units.length === 1 ? "unidade" : "unidades"}`); const badge = q(".crm-badge", availabilityCard); if (badge) setRemembered(badge, "CURADORIA HIVE · OWNER"); const small = q("small", availabilityCard); if (small) setRemembered(small, `${availability} unidade${availability === 1 ? "" : "s"} com revisão comercial`); }
    const panel = q(".crm-panel.crm-stack"); if (panel) { panel.dataset.hiveCrm360 = "true"; const values = qa("dd", panel); if (values[0]) setRemembered(values[0], "Curadoria HIVE · owner-only"); if (values[1]) setRemembered(values[1], "Snapshot canônico desta sessão"); if (values[3]) setRemembered(values[3], "Após invalidação/releitura do runtime v24"); }
    return [priceCard, availabilityCard, panel].filter(Boolean);
  }

  function renderDashboard(snapshot) {
    const host = q(".cv-twin-acervo") || q(".cv-hive-info"); if (!host) return [];
    host.dataset.hiveCrm360 = "true"; const count = (snapshot.developments || []).length; const strong = q("span>strong", host); const small = q("span>small", host); const origin = q(".cv-hive-origin");
    if (strong) setRemembered(strong, "Curadoria HIVE"); if (small) setRemembered(small, `${count} ${count === 1 ? "empreendimento" : "empreendimentos"} owner-only`); if (origin) setRemembered(origin, "Fonte: Curadoria HIVE · snapshot canônico");
    return [host];
  }

  function notifyRendered(rendered) {
    const developmentIds = [...new Set(qa("[data-hive-crm360-development-id]").map((item) => item.dataset.hiveCrm360DevelopmentId).filter(Boolean))];
    const unitIds = [...new Set(qa("[data-hive-crm360-unit-id]").map((item) => item.dataset.hiveCrm360UnitId).filter(Boolean))];
    const detail = { consumerId: CONSUMER_ID, route: state.route, count: rendered.length, developmentIds, unitIds };
    const fire = () => { if (!state.authenticated || document.hidden || !rendered.some((item) => item.isConnected)) return; globalThis.dispatchEvent?.(typeof CustomEvent === "function" ? new CustomEvent("ayppa:crm360-rendered", { detail }) : new Event("ayppa:crm360-rendered")); if (typeof globalThis.__AYPPA_HIVE_CURADORIA_CONSUMER_CALLBACK__ === "function") globalThis.__AYPPA_HIVE_CURADORIA_CONSUMER_CALLBACK__(detail); };
    requestAnimationFrame(() => requestAnimationFrame(fire));
  }

  function render() {
    state.frame = 0; if (!state.route || !state.authenticated || !state.snapshot) return;
    const key = snapshotKey(); const host = q(".crm-page"); if (!host) return;
    if (state.appliedKey === key && q("[data-hive-crm360=\"true\"]", host)) return;
    cleanOwn();
    let rendered = [];
    if (state.route === "/crm/imoveis") rendered = renderInventory(state.snapshot);
    else if (state.route === "/crm/dados") rendered = renderDataHub(state.snapshot);
    else if (state.route === "/crm/construtoras") rendered = renderDirectory(state.snapshot);
    else rendered = renderDashboard(state.snapshot);
    host.dataset.hiveCrm360Key = key; state.appliedKey = key; notifyRendered(rendered);
  }
  const schedule = () => { if (!state.frame && state.route) state.frame = requestAnimationFrame(render); };

  function bindAccess() {
    const candidates = qa('button[aria-label*="Perfil"], button[aria-label*="perfil"], [data-hive-owner-access]');
    candidates.forEach((item) => { if (state.accessNodes.has(item)) return; const handler = () => { if (state.accessBusy || !state.runtime || !state.route) return; state.accessBusy = true; Promise.resolve(state.runtime.requestOwnerAccess({ ...runtimeSettings(), route: state.route })).catch(() => { const toast = q(".crm-toast"); if (toast) { setText(toast, "Acesso proprietário indisponível nesta sessão."); toast.setAttribute("aria-live", "polite"); } }).finally(() => { state.accessBusy = false; }); }; item.addEventListener("click", handler); state.accessNodes.set(item, handler); });
    state.accessNodes.forEach((handler, item) => { if (!item.isConnected) { item.removeEventListener("click", handler); state.accessNodes.delete(item); } });
  }

  function onRuntimeEvent(event) {
    if (!state.route) return;
    if (event?.type === "snapshot" && event.status === "ready") { const snapshot = state.runtime.getSnapshot(); if (snapshot) { state.snapshot = state.runtime.sanitizeValue(snapshot); state.authenticated = true; schedule(); } }
    if (event?.type === "session" && ["anonymous", "rejected"].includes(event.status)) { state.snapshot = null; state.authenticated = false; cleanOwn(); }
  }

  function installObserver() {
    if (state.observer || !document.body || typeof MutationObserver !== "function") return;
    state.observer = new MutationObserver(() => { bindAccess(); schedule(); }); state.observer.observe(document.body, { childList: true, subtree: true });
  }

  async function start(route) {
    const runtime = globalThis.AYPPA_HIVE_CURADORIA_RUNTIME;
    if (!runtime || typeof runtime.configure !== "function") return;
    state.route = route; state.runtime = runtime; const generation = ++state.generation;
    runtime.configure(runtimeSettings()); state.unsubscribe = runtime.subscribe(onRuntimeEvent); installObserver(); bindAccess();
    try {
      const result = await runtime.ensureSession(runtimeSettings());
      if (generation !== state.generation || state.route !== route) return;
      if (result.status === "authenticated" && result.snapshot) { state.snapshot = runtime.sanitizeValue(result.snapshot); state.authenticated = true; schedule(); }
    } catch { state.snapshot = null; state.authenticated = false; }
  }

  function syncRoute() { const route = currentRoute(); if (route === state.route) { bindAccess(); schedule(); return; } teardown(); if (route) void start(route); }
  function installLifecycle() {
    if (state.historyInstalled) return; state.historyInstalled = true;
    ["popstate", "hashchange", "pageshow", "focus", "ayppa:route-change"].forEach((event) => globalThis.addEventListener?.(event, syncRoute));
    ["pushState", "replaceState"].forEach((method) => { const history = globalThis.history; const original = history?.[method]; if (typeof original !== "function" || original.__hiveCrm360) return; const wrapped = function (...args) { const result = original.apply(this, args); globalThis.dispatchEvent?.(new Event("ayppa:route-change")); return result; }; wrapped.__hiveCrm360 = true; history[method] = wrapped; });
  }

  function dispose() { teardown(); }
  if (globalThis.__AYPPA_HIVE_CONSUMER_CRM360__?.dispose) globalThis.__AYPPA_HIVE_CONSUMER_CRM360__.dispose();
  globalThis.__AYPPA_HIVE_CONSUMER_CRM360__ = Object.freeze({ version: VERSION, dispose, start: () => syncRoute() });
  installLifecycle();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncRoute, { once: true }); else syncRoute();
})();
