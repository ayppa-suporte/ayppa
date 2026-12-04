(() => {
  "use strict";
  const ROUTES = new Set(["/crm/construtoras/gandim", "/crm/construtoras/gandin"]);
  const DEVELOPMENT_ROUTE_RE = /^\/crm\/construtoras\/(?:gandim|gandin)\/empreendimentos\/([^/]+)$/i;
  const PORTFOLIO_ROUTE = "/crm/construtoras/gandim";
  const SUPABASE_ORIGIN = "https://geihhulnvqzmhzetpbnj.supabase.co";
  const ADM_ORIGIN = "https://ayppa-painel-adm.vercel.app";
  const BRIDGE_ENDPOINT = "/api/hive/owner-session-bridge";
  const OWNER_ID = "632778dc-8a2a-4f8f-9639-535e4f0bdf6b";
  const OWNER_EMAIL = "adm@ayppa.com";
  const DEVELOPER_ID = "a5b2ea51-eff7-4d35-83db-958ed8b54f69";
  const DEVELOPMENT_ID = "8de75f05-1c02-4f8b-867b-e7df4a626f57";
  const DEVELOPER_NAME = "Construtora Gandin";
  const DEVELOPMENT_NAME = "Villa de Mônaco";
  const SOURCE_KIND = "other";
  const SOURCE_SYSTEM = "hive-pdf-registration";
  const SOURCE_SHA256 = "3fd4ca64386e19fea559fa7adf2a5b04c162b302c5edc85af34784e0f599147b";
  // Original private registration proof; current units remain dynamic.
  const HISTORICAL_UNIT_IDS = new Set(["0cf4e278-a37f-4381-862f-893268d04bc0","18c9258b-0b02-4136-8f6a-e92f6e3b57f2","1dc2e139-7df1-4a4e-8a4b-5c49fb67bf2b","23f7152f-61fc-4538-850b-cf11d5a540e7","24be0d46-799b-4729-88e5-30fff93cc0e9","279277ea-4f33-4ee8-8f5a-d0c928cdde36","3363a1f6-69a6-4440-834e-c0b958b2f466","3a4ebbce-8ee5-41ae-886c-bb34cd605ff4","432e58a3-2664-4375-8219-e66a61a059b5","4a030059-6056-4bd6-8d76-f21d223f4762","4a8c892b-80d0-4dad-8ce2-6d69d6d6dd01","4d60780d-ca00-4beb-8249-59f420f46787","5275b909-131f-4256-8885-02251e344103","57a2a8d2-1078-4e50-897d-4f46b57fdec5","5c34a048-0bc7-49ed-85d0-838bbb76125c","5ffd9f5b-fd35-43f3-8081-61b0919b52d6","60314548-99d4-4782-852f-a7b56f4d8b87","635bd8c1-24ab-4987-8d84-290e7d64260d","7d94c81f-e283-4ffd-8e64-9b34b448b318","82d9d18d-6280-4d40-8a33-83af785f2426","89c1dccc-da4d-4d3c-889e-8e5edf2969b0","9c0d2c68-0be4-4984-8965-ece784ec6881","9db0160d-5c57-4416-8d1b-2b9bf2f1864a","a558d550-9793-4be3-8a76-2422cd4b0a7b","a897dc2b-a3ac-4753-8a2a-3953effb1894","aafc2b83-a88a-4a1f-8eeb-af66d76e9fb0","ac5bc393-405b-4955-8c9f-e90314433985","ace6f39c-c5d1-42be-892c-73896c5af74a","ae4571e8-8fe5-4f6d-8022-d15f426e0707","b0177e50-fadc-4f42-8fb3-36f21778d548","b144cae4-6d4e-4907-85dc-91ec666a48d6","b2db8697-d873-47b1-801f-8d3b9d09774e","c0058a43-cba3-41df-8ddd-79d2051d58d8","c102d2b8-c139-486c-8909-2df05b06992f","c19ca03d-ffc5-4bbb-8ee7-28f71024d2bb","c5b26430-5164-4b6f-81b8-c4532ab05103","c86a07d0-7fde-47c5-859d-d024a73e1e7f","c95878cd-ea09-441d-8bc5-3e911e9ecca4","cd2b7525-4e7b-42fa-8a8d-3563ccd6f750","d798d3e2-0866-4f47-87f1-2e26f8b393d4","e750b2e1-baa2-433e-8fdf-b32a655d3099","e75cc589-af68-4721-812a-1a0cac58b0d4","ec45227a-a328-46be-87dc-a0778407a0e9","f2c796c6-231f-4cba-8160-0a95c7f0f29e","f9fd5f54-ec8b-4d91-86fa-33fefc247efc","fac2c8f8-3591-45dd-8eba-4ba3b11292dd"]);
  const PRIVATE_BUCKET = "mago-chat-private";
  const NATIVE_TABLE = "ayppa_hive_curadoria_native_events";
  const PDF_TABLE = "ayppa_hive_pdf_private_drafts";
  const DOCUMENTARY_SUPPLEMENT_TABLE = "ayppa_curated_documentary_supplements";
  const DOCUMENTARY_SUPPLEMENT_SELECT = "id,owner_id,development_id,draft_id,payload_sha256,structured_facts,source_citations,summary,conflicts,applied_at";
  const INVALIDATION_EVENT = "ayppa:curadoria-canonical-applied";
  const INVALIDATION_CHANNEL = "ayppa-curadoria-private-invalidations-v1";
  const TABLES = ["ayppa_curated_developers", "ayppa_curated_developments", "ayppa_curated_units", "ayppa_curated_commercial_versions", "ayppa_curated_assets", "ayppa_curated_asset_links", "ayppa_curated_provenance"];
  const SELECTS = {
    ayppa_curated_developers: "id,owner_id,display_name",
    ayppa_curated_developments: "id,owner_id,developer_id,display_name,property_type,state_code,city,private_address",
    ayppa_curated_units: "id,owner_id,development_id,block_code,unit_code,area_m2,attributes",
    ayppa_curated_commercial_versions: "id,owner_id,development_id,unit_id,revision_no,price_amount,currency_code,availability_code,source_availability_text,offer_details,provenance_id,valid_from,valid_until",
    ayppa_curated_assets: "id,owner_id,bucket_id,storage_path,original_name,mime_type,size_bytes,asset_kind,sha256,curation_state",
    ayppa_curated_asset_links: "id,owner_id,asset_id,developer_id,development_id,unit_id,usage_role,sort_order,caption,alt_text",
    ayppa_curated_provenance: "id,owner_id,target_kind,developer_id,development_id,unit_id,source_kind,source_system,external_id,source_message_id,source_job_id,source_node_id,source_index,source_row_number,source_sha256,captured_at",
  };
  const NATIVE_SELECT = "id,owner_id,node_id,source_table,source_row_id,operation,source_revision,status,result,created_at,processed_at";
  const PDF_SELECT = "id,owner_id,source_message_id,attachment_path,source_sha256,document,status,created_at";
  const PORTAL_PROJECTION_TABLE = "ayppa_hive_portal_catalog_projections";
  const PORTAL_PROJECTION_SELECT = "owner_id,node_id,bot_id,development_id,asset_id,canonical_link_id,draft_id,manifest_sha256,source_sha256,source_size,destination_route,destination_section,presentation_mode,visibility,publication_allowed,status,applied_at";
  const PORTAL_PROJECTION_SOURCE_SHA256 = "2a797f00f656257efac8b827823b3b3097412f0d36cceba2da7d6fecf2ca2a23";
  const PORTAL_PROJECTION_SOURCE_SIZE = 22606003;
  const PORTAL_PROJECTION_SECTION = "Plantas → Catálogo";
  const PORTAL_PROJECTION_MODE = "full_viewport";
  const PORTAL_READER_VERSION = "portal-catalog-full-viewport-v26";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const SHA256 = /^[0-9a-f]{64}$/i;
  const REVISION = /^[0-9a-f]{32}$/i;
  const CONFIG_ACCESS_ERROR = "Não foi possível carregar os empreendimentos. Reabra esta página para tentar novamente.";
  const state = { route:false, config:null, configPromise:null, token:null, expiresAt:0, ownerId:null, snapshot:null, canonical:null, controller:null, loading:false, observer:null, frame:0, mutating:false, realtime:null, invalidationCleanup:null, dialog:null, pageRoot:null, pageCardId:null, pageState:null, dataRevision:0, baseRoot:null, bridgeInstalled:false, historyInstalled:false, callbackHandled:false, callbackPromise:null, redirectPromise:null, ownerAccessFeedback:null };

  const path = () => (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  function developmentRouteId() { const match = DEVELOPMENT_ROUTE_RE.exec(path()); if (!match) return null; try { const id = decodeURIComponent(match[1]); return UUID.test(id) ? id.toLowerCase() : null; } catch { return null; } }
  const isDevelopmentRoute = () => Boolean(developmentRouteId());
  const targetRoute = () => ROUTES.has(path()) || isDevelopmentRoute();
  const developmentHref = (id) => `/crm/construtoras/gandim/empreendimentos/${encodeURIComponent(String(id))}`;
  const num = (value) => value === null || value === undefined || value === "" || !Number.isFinite(Number(value)) ? null : Number(value);
  const tx = (value, fallback = "—") => value === null || value === undefined || String(value).trim() === "" ? fallback : String(value).trim();
  const normalize = (value) => String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const setText = (node, value) => { if (node && node.textContent !== String(value)) node.textContent = String(value); };

  function validConfig(value) {
    if (!value || typeof value !== "object" || value.configured !== true) return null;
    const url = String(value.url || "").trim(); const key = String(value.publishableKey || "").trim();
    try { const parsed = new URL(url); if (parsed.origin !== SUPABASE_ORIGIN || parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== "/") return null; } catch { return null; }
    if (!key || !(key.startsWith("sb_publishable_") || /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(key))) return null;
    return { url: SUPABASE_ORIGIN, key };
  }
  async function readConfig() {
    const injected = validConfig(globalThis.__AYPPA_SUPABASE_CONFIG__); if (injected) return injected;
    try { const response = await fetch("/api/broker-config", { headers:{Accept:"application/json"}, cache:"no-store" }); return response.ok ? validConfig(await response.json()) : null; } catch { return null; }
  }
  async function ensureConfig() {
    if (state.config) return state.config;
    if (!state.configPromise) {
      state.configPromise = readConfig().then((config) => {
        state.config = config;
        if (config && state.ownerAccessFeedback === CONFIG_ACCESS_ERROR) state.ownerAccessFeedback = null;
        return config;
      }).finally(() => { state.configPromise = null; });
    }
    return state.configPromise;
  }
  const headers = (token, extra = {}) => ({ apikey:state.config.key, Authorization:`Bearer ${token}`, Accept:"application/json", ...extra });
  async function ownerFromToken(token) {
    const response = await fetch(`${state.config.url}/auth/v1/user`, { headers:headers(token), cache:"no-store" }); if (!response.ok) throw Error("owner_session_unavailable");
    const user = await response.json(); const id = String(user?.id || "").toLowerCase(); const email = String(user?.email || "").toLowerCase();
    if (id !== OWNER_ID || email !== OWNER_EMAIL) throw Error("owner_session_required"); return id;
  }
  const validOwnerRow = (row, ownerId) => row && typeof row === "object" && !Array.isArray(row) && UUID.test(String(row.id || "")) && String(row.owner_id || "").toLowerCase() === ownerId;
  async function readTable(table, select, ownerId, signal, extra = {}) {
    const rows = []; const seen = new Set();
    for (let pageNo = 0; pageNo < 100; pageNo += 1) {
      const url = new URL(`${state.config.url}/rest/v1/${table}`); url.searchParams.set("select", select); url.searchParams.set("owner_id", `eq.${ownerId}`); url.searchParams.set("order", "id.asc"); url.searchParams.set("limit", "100"); url.searchParams.set("offset", String(pageNo * 100));
      for (const [key, value] of Object.entries(extra)) url.searchParams.set(key, value);
      const response = await fetch(url, { headers:headers(state.token), cache:"no-store", signal }); if (!response.ok) throw Error(`${table}_unavailable`); const pageRows = await response.json();
      if (!Array.isArray(pageRows) || pageRows.length > 100) throw Error(`${table}_invalid`);
      for (const row of pageRows) { if (!validOwnerRow(row, ownerId) || seen.has(row.id)) throw Error(`${table}_owner_or_id_invalid`); seen.add(row.id); rows.push(row); }
      if (pageRows.length < 100) return rows;
    }
    throw Error(`${table}_page_limit`);
  }
  async function latestNative(ownerId, signal) {
    const url = new URL(`${state.config.url}/rest/v1/${NATIVE_TABLE}`); url.searchParams.set("select", NATIVE_SELECT); url.searchParams.set("owner_id", `eq.${ownerId}`); url.searchParams.set("node_id", "eq.EARTH-01"); url.searchParams.set("status", "eq.succeeded"); url.searchParams.set("order", "created_at.desc,id.desc"); url.searchParams.set("limit", "1");
    const response = await fetch(url, { headers:headers(state.token), cache:"no-store", signal }); if (!response.ok) throw Error("native_event_unavailable"); const row = (await response.json())?.[0];
    if (!validOwnerRow(row, ownerId) || row.node_id !== "EARTH-01" || row.status !== "succeeded" || !REVISION.test(String(row.source_revision || ""))) throw Error("native_event_stale"); return row;
  }
  async function privatePdfs(ownerId, signal) {
    try { const rows = await readTable(PDF_TABLE, PDF_SELECT, ownerId, signal); return rows.filter((row) => String(row.attachment_path || "").startsWith(`${ownerId}/chat/`) && String(row.attachment_path || "").endsWith(".pdf") && String(row.document?.mime || "application/pdf") === "application/pdf").sort((a,b) => String(a.created_at || "").localeCompare(String(b.created_at || ""))).slice(-2).map((row) => ({ id:row.id, owner_id:row.owner_id, storage_path:row.attachment_path, original_name:tx(row.document?.name,"Documento PDF"), mime_type:"application/pdf", size_bytes:num(row.document?.size), source_sha256:String(row.source_sha256 || "").toLowerCase() })); } catch { return []; }
  }
  async function readDocumentarySupplements(ownerId, developmentId, signal) {
    const result = { rows:[], readError:false };
    if (!UUID.test(String(developmentId || ""))) return result;
    const url = new URL(`${state.config.url}/rest/v1/${DOCUMENTARY_SUPPLEMENT_TABLE}`);
    url.searchParams.set("select", DOCUMENTARY_SUPPLEMENT_SELECT);
    url.searchParams.set("owner_id", `eq.${ownerId}`);
    url.searchParams.set("development_id", `eq.${developmentId}`);
    url.searchParams.set("applied_at", "not.is.null");
    url.searchParams.set("order", "applied_at.desc,id.asc");
    url.searchParams.set("limit", "3");
    url.searchParams.set("offset", "0");
    try {
      const response = await fetch(url, { headers:headers(state.token), cache:"no-store", signal });
      if (!response.ok) { if (response.status === 404 || response.status === 406) return result; result.readError = true; return result; }
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length > 3) { result.readError = true; return result; }
      for (const row of rows) {
        const valid = validOwnerRow(row, ownerId) && String(row.development_id || "").toLowerCase() === String(developmentId).toLowerCase() && UUID.test(String(row.draft_id || "")) && SHA256.test(String(row.payload_sha256 || "")) && Number.isFinite(Date.parse(String(row.applied_at || ""))) && row.structured_facts && typeof row.structured_facts === "object" && !Array.isArray(row.structured_facts) && row.source_citations && typeof row.source_citations === "object" && !Array.isArray(row.source_citations) && Array.isArray(row.source_citations.sources) && Array.isArray(row.source_citations.facts);
        if (valid) result.rows.push(row); else result.readError = true;
      }
      return result;
    } catch (error) {
      if (signal?.aborted) throw error;
      result.readError = true;
      return result;
    }
  }
  async function readPortalProjection(ownerId, signal) {
    const result = { row:null, readError:false };
    const url = new URL(`${state.config.url}/rest/v1/${PORTAL_PROJECTION_TABLE}`);
    url.searchParams.set("select", PORTAL_PROJECTION_SELECT);
    url.searchParams.set("owner_id", `eq.${ownerId}`);
    url.searchParams.set("node_id", "eq.EARTH-01");
    url.searchParams.set("bot_id", "eq.portal");
    url.searchParams.set("development_id", `eq.${DEVELOPMENT_ID}`);
    url.searchParams.set("asset_id", "eq.a01aa673-c344-47f8-8333-c6a47b9e4d81");
    url.searchParams.set("canonical_link_id", "eq.83963b33-1982-4158-8d76-5f101d493185");
    url.searchParams.set("destination_route", `eq.${developmentHref(DEVELOPMENT_ID)}`);
    url.searchParams.set("destination_section", `eq.${PORTAL_PROJECTION_SECTION}`);
    url.searchParams.set("presentation_mode", `eq.${PORTAL_PROJECTION_MODE}`);
    url.searchParams.set("visibility", "eq.private");
    url.searchParams.set("publication_allowed", "eq.false");
    url.searchParams.set("status", "eq.applied");
    url.searchParams.set("order", "applied_at.desc");
    url.searchParams.set("limit", "1");
    url.searchParams.set("offset", "0");
    try {
      const response = await fetch(url, { headers:headers(state.token), cache:"no-store", signal });
      if (!response.ok) { result.readError = true; return result; }
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length > 1) { result.readError = true; return result; }
      const row = rows[0];
      if (!row) return result;
      const valid = String(row.owner_id || "").toLowerCase() === String(ownerId).toLowerCase() && row.node_id === "EARTH-01" && row.bot_id === "portal" && String(row.development_id || "").toLowerCase() === DEVELOPMENT_ID && String(row.asset_id || "").toLowerCase() === "a01aa673-c344-47f8-8333-c6a47b9e4d81" && String(row.canonical_link_id || "").toLowerCase() === "83963b33-1982-4158-8d76-5f101d493185" && UUID.test(String(row.draft_id || "")) && SHA256.test(String(row.manifest_sha256 || "")) && String(row.source_sha256 || "").toLowerCase() === PORTAL_PROJECTION_SOURCE_SHA256 && Number(row.source_size) === PORTAL_PROJECTION_SOURCE_SIZE && row.destination_route === developmentHref(DEVELOPMENT_ID) && row.destination_section === PORTAL_PROJECTION_SECTION && row.presentation_mode === PORTAL_PROJECTION_MODE && row.visibility === "private" && row.publication_allowed === false && row.status === "applied" && Number.isFinite(Date.parse(String(row.applied_at || "")));
      if (!valid) { result.readError = true; return result; }
      const draftUrl = new URL(`${state.config.url}/rest/v1/ayppa_hive_portal_catalog_drafts`);
      draftUrl.searchParams.set("select", "id,owner_id,status,manifest_text,manifest_sha256,asset_id,development_id,canonical_link_id");
      draftUrl.searchParams.set("owner_id", `eq.${ownerId}`); draftUrl.searchParams.set("id", `eq.${row.draft_id}`);
      draftUrl.searchParams.set("limit", "1"); draftUrl.searchParams.set("offset", "0");
      const draftResponse = await fetch(draftUrl, {headers:headers(state.token),cache:"no-store",signal});
      if (!draftResponse.ok) { result.readError = true; return result; }
      const drafts = await draftResponse.json(); const draft = Array.isArray(drafts) && drafts.length === 1 ? drafts[0] : null;
      if (!draft || draft.id !== row.draft_id || draft.owner_id !== ownerId || draft.status !== "applied" || draft.manifest_sha256 !== row.manifest_sha256 || draft.asset_id !== row.asset_id || draft.development_id !== row.development_id || draft.canonical_link_id !== row.canonical_link_id || typeof draft.manifest_text !== "string" || draft.manifest_text.length > 65536) { result.readError = true; return result; }
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(draft.manifest_text));
      const actualSha = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2,"0")).join("");
      const manifest = JSON.parse(draft.manifest_text);
      if (actualSha !== row.manifest_sha256 || manifest.schemaVersion !== "hive-portal-catalog-v26" || manifest.ownerId !== ownerId || manifest.botId !== "portal" || manifest.draftId !== row.draft_id || manifest.consumerContract !== PORTAL_READER_VERSION || manifest.readerVersion !== PORTAL_READER_VERSION || manifest.source?.assetId !== row.asset_id || manifest.source?.sha256 !== row.source_sha256 || manifest.destination?.presentationMode !== PORTAL_PROJECTION_MODE || manifest.destination?.route !== row.destination_route || manifest.publicationAllowed !== false) { result.readError = true; return result; }
      result.row = Object.freeze({ ...row, manifest_sha256:String(row.manifest_sha256).toLowerCase(), source_sha256:PORTAL_PROJECTION_SOURCE_SHA256, source_size:PORTAL_PROJECTION_SOURCE_SIZE, reader_version:manifest.readerVersion });
      return result;
    } catch (error) {
      if (signal?.aborted) throw error;
      result.readError = true;
      return result;
    }
  }
  function validateReferences(snapshot) {
    const devs = new Set(snapshot.developments.map((row) => row.id)); const units = new Set(snapshot.units.map((row) => row.id)); const assets = new Set(snapshot.assets.map((row) => row.id));
    snapshot.units.forEach((row) => { if (!devs.has(row.development_id)) throw Error("unit_reference_invalid"); });
    snapshot.commercialVersions.forEach((row) => { if (row.development_id && !devs.has(row.development_id)) throw Error("commercial_development_invalid"); if (row.unit_id && !units.has(row.unit_id)) throw Error("commercial_unit_invalid"); });
    snapshot.assetLinks.forEach((row) => { if (!assets.has(row.asset_id)) throw Error("asset_reference_invalid"); if (row.development_id && !devs.has(row.development_id)) throw Error("asset_development_invalid"); if (row.unit_id && !units.has(row.unit_id)) throw Error("asset_unit_invalid"); });
  }
  function selectCanonical(snapshot) {
    const developer = snapshot.developers.find((row) => row.id.toLowerCase() === DEVELOPER_ID && normalize(row.display_name) === normalize("Construtora Gandin")); if (!developer) throw Error("gandin_not_found");
    const developments = snapshot.developments.filter((row) => row.developer_id === developer.id); const villa = developments.find((row) => row.id.toLowerCase() === DEVELOPMENT_ID && row.display_name === DEVELOPMENT_NAME); if (!villa) throw Error("villa_de_monaco_not_found");
    const villaUnitIds = new Set(snapshot.units.filter((row) => row.development_id === villa.id).map((row) => row.id));
    const historicalIds = [...new Set(snapshot.provenance.filter((row) => (row.development_id === DEVELOPMENT_ID || row.development_id === null) && row.unit_id && villaUnitIds.has(row.unit_id) && HISTORICAL_UNIT_IDS.has(row.unit_id) && row.source_kind === SOURCE_KIND && row.source_system === SOURCE_SYSTEM && String(row.source_sha256 || "").toLowerCase() === SOURCE_SHA256).map((row) => row.unit_id))].sort();
    if (historicalIds.length !== 46) throw Error("villa_historical_46_unproved");
    const cards = developments.map((development) => {
      const units = snapshot.units.filter((row) => row.development_id === development.id); const unitIds = new Set(units.map((row) => row.id));
      const commercialVersions = snapshot.commercialVersions.filter((row) => row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id)));
      const assetLinks = snapshot.assetLinks.filter((row) => row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id))); const assetIds = new Set(assetLinks.map((row) => row.asset_id));
      const assets = snapshot.assets.filter((row) => assetIds.has(row.id)); const images = assets.filter((row) => row.bucket_id === PRIVATE_BUCKET && String(row.storage_path || "").startsWith(`${snapshot.ownerId}/chat/`) && /^image\/(jpeg|png|webp)$/i.test(String(row.mime_type || "")));
      const provenance = snapshot.provenance.filter((row) => row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id)) || row.developer_id === developer.id); if (!provenance.some((row) => (row.development_id === development.id || (row.unit_id && unitIds.has(row.unit_id))) && row.source_sha256 && row.source_system)) throw Error("document_source_missing");
      return { developer, development, units, commercialVersions, assetLinks, assets, images, provenance, pdfs:snapshot.pdfs.filter((asset) => assetIds.has(asset.id)), documentarySupplements:(snapshot.documentarySupplements || []).filter((item) => item.development_id === development.id), documentarySupplementReadError:snapshot.documentarySupplementReadError === true && development.id === DEVELOPMENT_ID, portalProjection:snapshot.portalProjection && development.id === DEVELOPMENT_ID ? snapshot.portalProjection : null, cataloguePages:(snapshot.cataloguePages || []).filter((page) => page.development_id === development.id), catalogueReadError:snapshot.catalogueReadError === true };
    }).sort((a,b) => a.development.display_name.localeCompare(b.development.display_name));
    return { developer, developments, cards, villa:cards.find((card) => card.development.id === DEVELOPMENT_ID), historical:{ developmentId:DEVELOPMENT_ID, sourceKind:SOURCE_KIND, sourceSystem:SOURCE_SYSTEM, sourceSha256:SOURCE_SHA256, unitIds:historicalIds, unitCount:historicalIds.length } };
  }
  async function loadCanonical(signal) {
    if (!state.config) throw Error("config_unavailable"); if (!state.token || (state.expiresAt && state.expiresAt <= Date.now() + 5000)) throw Error("owner_session_required"); state.ownerId = await ownerFromToken(state.token);
    const values = await Promise.all(TABLES.map((table) => readTable(table, SELECTS[table], state.ownerId, signal))); const nativeEvent = await latestNative(state.ownerId, signal); const pdfs = values[4].filter((asset) => asset.mime_type === "application/pdf" && asset.bucket_id === PRIVATE_BUCKET && String(asset.storage_path || "").startsWith(`${state.ownerId}/chat/`) && values[5].some((link) => link.asset_id === asset.id)).map((asset) => ({ ...asset, source_sha256: asset.sha256 }));
    const [documentaryResult, projectionResult] = await Promise.all([readDocumentarySupplements(state.ownerId, DEVELOPMENT_ID, signal), readPortalProjection(state.ownerId, signal)]);
    const snapshot = { ownerId:state.ownerId, developers:values[0], developments:values[1], units:values[2], commercialVersions:values[3], assets:values[4], assetLinks:values[5], provenance:values[6], nativeEvent, pdfs, documentarySupplements:documentaryResult.rows, documentarySupplementReadError:documentaryResult.readError, portalProjection:projectionResult.row, portalProjectionReadError:projectionResult.readError, cataloguePages:[], catalogueReadError:false }; validateReferences(snapshot);
    try { snapshot.cataloguePages = await readCataloguePages(snapshot,signal); } catch { snapshot.catalogueReadError = true; }
    if (!state.route || state.ownerId !== snapshot.ownerId || signal?.aborted) throw Error("owner_snapshot_cancelled");
    state.snapshot = snapshot; state.canonical = selectCanonical(snapshot); return state.canonical;
  }
  async function readCataloguePages(snapshot, signal) {
    const developmentIds = snapshot.developments.filter((development) => development.developer_id === DEVELOPER_ID).map((development) => development.id);
    if (!developmentIds.length || developmentIds.some((id) => !UUID.test(id))) return [];
    const links = await readTable("ayppa_hive_pdf_catalog_links", "id,owner_id,draft_id,asset_id,development_id", snapshot.ownerId, signal, {development_id:`in.(${developmentIds.join(",")})`});
    const validLinks = links.filter((link) => UUID.test(String(link.draft_id || "")) && snapshot.pdfs.some((asset) => asset.id === link.asset_id && SHA256.test(String(asset.sha256 || ""))) && snapshot.assetLinks.some((assetLink) => assetLink.asset_id === link.asset_id && assetLink.development_id === link.development_id));
    if (!validLinks.length) return [];
    const drafts = [...new Set(validLinks.map((link) => link.draft_id))];
    const pages = await readTable("ayppa_hive_pdf_catalog_pages", "id,owner_id,draft_id,page_number,source_sha256,text,text_sha256,text_bytes,structured", snapshot.ownerId, signal, {draft_id:`in.(${drafts.join(",")})`});
    return pages.map((page) => {
      const link = validLinks.find((item) => item.draft_id === page.draft_id && snapshot.pdfs.some((asset) => asset.id === item.asset_id && asset.sha256 === page.source_sha256));
      if (!link || !Number.isSafeInteger(page.page_number) || page.page_number < 1 || typeof page.text !== "string" || page.text.length > 262144 || !SHA256.test(String(page.text_sha256 || ""))) throw Error("catalogue_page_source_invalid");
      const asset = snapshot.pdfs.find((item) => item.id === link.asset_id);
      return {...page,development_id:link.development_id,asset_id:link.asset_id,sourceName:displayAssetName(asset,0,"Catálogo")};
    }).sort((a,b) => a.page_number-b.page_number);
  }
  const money = (value, currency) => { const amount = num(value); if (amount === null || !currency) return "Preço sob consulta"; try { return new Intl.NumberFormat("pt-BR", { style:"currency", currency }).format(amount); } catch { return "Preço sob consulta"; } };
  const price = (card) => { const ids = new Set(card.units.map((row) => row.id)); const rows = card.commercialVersions.filter((row) => row.price_amount !== null && (row.development_id === card.development.id || (row.unit_id && ids.has(row.unit_id)))).sort((a,b) => Number(b.revision_no) - Number(a.revision_no)); return rows.length ? money(rows[0].price_amount, rows[0].currency_code) : "Preço sob consulta"; };

  const assetLinksFor = (card, asset) => card.assetLinks.filter((link) => link.asset_id === asset.id);
  const assetRoles = (card, asset) => assetLinksFor(card, asset).map((link) => normalize(link.usage_role)).filter(Boolean);
  function sortedAssets(card, assets) {
    return [...assets].sort((a, b) => {
      const order = (asset) => { const values = assetLinksFor(card, asset).map((link) => num(link.sort_order)).filter((value) => value !== null); return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY; };
      const delta = order(a) - order(b); return delta || String(a.original_name || a.id).localeCompare(String(b.original_name || b.id));
    });
  }
  function assetUsesPlan(card, asset) { const roles = assetRoles(card, asset); return roles.some((role) => /(planta|floor|layout|blueprint|implant|pavimento)/.test(role)); }
  function assetUsesTour(card, asset) { return /^video\//i.test(String(asset.mime_type || "")) && assetRoles(card, asset).some((role) => /(tour|video|visita)/.test(role)); }
  function displayAssetName(asset, index, kind) {
    let raw = String(asset?.original_name || "").split(/[\\/]/).pop(); try { raw = decodeURIComponent(raw); } catch {} raw = raw.replace(/\.pdf-name-[a-f0-9]{64}\.pdf$/i, ".pdf");
    const extension = (raw.match(/\.[a-z0-9]{1,6}$/i) || [""])[0].toLowerCase(); let base = raw.replace(/\.[^.]+$/, "").replace(/^[a-f0-9]{16,}[-_]?/i, "").replace(/^[0-9]{10,}[-_]?/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
    if (!base || /^(?:[a-f0-9]{12,}|[a-z0-9]{24,})$/i.test(base)) base = `${kind} ${String(index + 1).padStart(2, "0")}`;
    return `${base}${extension}`;
  }
  function developmentLocation(development) { return [development?.city, development?.state_code].map((value) => String(value || "").trim()).filter(Boolean).join(" · "); }
  function latestUnitCommercial(card, unit) { return card.commercialVersions.filter((item) => item.unit_id === unit.id).sort((a, b) => Number(b.revision_no) - Number(a.revision_no))[0] || null; }
  function unitSituation(commercial) {
    if (!commercial) return "Situação não cadastrada";
    const code = String(commercial.availability_code || "").trim();
    const labels = { available:"Disponível", sold:"Vendida", reserved:"Reservada" };
    if (code) return labels[code.toLowerCase()] || code;
    return tx(commercial.source_availability_text,"Situação não cadastrada");
  }
  function unitArea(unit) { return unit.area_m2 === null || unit.area_m2 === undefined ? "Área não cadastrada" : `${num(unit.area_m2) ?? tx(unit.area_m2)} m²`; }
  function unitPrice(commercial) { return commercial && commercial.price_amount !== null && commercial.price_amount !== undefined ? money(commercial.price_amount,commercial.currency_code) : "Preço não cadastrado"; }
  function canonicalDevelopmentCount(developer) {
    return new Set(state.canonical.developments.filter((item) => item.owner_id === state.ownerId && item.developer_id === developer.id).map((item) => item.id)).size;
  }
  function portfolioCardKey(node) {
    if (!node || typeof node.matches !== "function" || !node.matches(".csp-project-card,[data-gandin-building],[data-p2-canonical-development]")) return null;
    const canonicalId = String(node.dataset?.p2CanonicalDevelopment || "").trim(); if (canonicalId) return `canonical:${canonicalId}`;
    const legacyId = String(node.dataset?.buildingKey || node.dataset?.gandinBuilding || "").trim(); return legacyId ? `legacy:${legacyId}` : null;
  }
  function portfolioCounts(cards, canonicalCount) {
    const seen = new Set(); for (const node of cards || []) { const key = portfolioCardKey(node); if (key) seen.add(key); }
    const total = seen.size; const numericCanonicalCount = Number(canonicalCount); const privateCount = Number.isFinite(numericCanonicalCount) ? Math.max(0, Math.min(total, Math.trunc(numericCanonicalCount))) : 0;
    return { total, privateCount, legacyCount:total - privateCount };
  }
  function updateCollectionHeader(grid) {
    const summary = document.querySelector(".csp-page.is-gandim.is-projects .csp-heading .csp-heading-copy > p:last-child"); if (!summary) return;
    const canonicalCount = state.canonical?.developer ? canonicalDevelopmentCount(state.canonical.developer) : 0; const counts = portfolioCounts(grid?.children, canonicalCount);
    const totalLabel = `${counts.total} ${counts.total === 1 ? "empreendimento" : "empreendimentos"} no portfólio`; setText(summary, ownerSessionReady() && state.canonical ? `${totalLabel} • escolha para explorar as unidades` : (state.ownerAccessFeedback || "Carregando empreendimentos…"));
  }
  const OWNER_ACCESS_ERROR = "Não foi possível validar o acesso. Tente novamente pelo perfil.";
  function setOwnerAccessFeedback(message) { state.ownerAccessFeedback = message || null; if (typeof scheduleDom === "function") scheduleDom(); }
  function installOwnerAccessNotice(grid) {
    const page = grid?.closest(".csp-page.is-gandim.is-projects") || document.querySelector(".csp-page.is-gandim.is-projects");
    const copy = page?.querySelector(".csp-heading .csp-heading-copy"); if (!copy) return;
    copy.querySelector("[data-p2-owner-access]")?.remove();
    const ready = ownerSessionReady() && Boolean(state.canonical);
    grid?.setAttribute("aria-busy", ready ? "false" : "true");
    if (!ready) setText(copy.querySelector("p:last-child"), state.ownerAccessFeedback || "Carregando empreendimentos…");
  }
  function mediaSets(card) {
    const images = sortedAssets(card, card.images); const imagePlans = images.filter((asset) => assetUsesPlan(card, asset)); const documentPlans = sortedAssets(card, card.pdfs.filter((asset) => assetUsesPlan(card, asset))); const plans = [...imagePlans, ...documentPlans.filter((asset) => !imagePlans.some((item) => item.id === asset.id))];
    return { gallery:images.filter((asset) => !assetUsesPlan(card, asset)), plans, tours:sortedAssets(card, card.assets.filter((asset) => asset.bucket_id === PRIVATE_BUCKET && String(asset.storage_path || "").startsWith(`${state.ownerId}/chat/`) && assetUsesTour(card, asset))) };
  }
  function emptyPanel(text) { const node = document.createElement("p"); node.className = "p2-detail-empty"; node.textContent = text; return node; }
  function observeSignedImage(asset, image, loading) {
    const load = async () => {
      if (image.dataset.p2Loaded === "true" || image.dataset.p2Loading === "true") return;
      image.dataset.p2Loading = "true"; loading.textContent = "Carregando imagem…";
      try { image.src = await signedUrl(asset); image.dataset.p2Loaded = "true"; image.addEventListener("load", () => { image.classList.add("is-loaded"); loading.hidden = true; }, { once:true }); image.addEventListener("error", () => { image.removeAttribute("src"); loading.hidden = false; loading.textContent = "Imagem indisponível nesta sessão."; }, { once:true }); } catch { loading.textContent = "Imagem indisponível nesta sessão."; }
    };
    if (!state.dialogImageObserver || typeof IntersectionObserver === "undefined") { void load(); return; }
    state.dialogImageObserver.observe(image); image.__p2LoadSigned = load;
  }
  function createMediaFigure(card, asset, index, kind = "Imagem") {
    const figure = document.createElement("figure"); figure.className = "p2-media-figure"; figure.dataset.p2AssetId = asset.id;
    const frame = document.createElement("div"); frame.className = "p2-media-frame"; const loading = document.createElement("span"); loading.className = "p2-image-loading"; loading.textContent = "Carregando imagem…";
    const image = document.createElement("img"); image.loading = "lazy"; image.decoding = "async"; image.alt = `${card.development.display_name} · ${kind.toLowerCase()} ${index + 1}`; image.dataset.p2AssetId = asset.id; frame.append(image, loading);
    const caption = document.createElement("figcaption"); caption.textContent = displayAssetName(asset, index, kind); caption.title = caption.textContent; figure.append(frame, caption); observeSignedImage(asset, image, loading); return figure;
  }

  function openDevelopmentRoute(card) { if (!card?.development?.id || !UUID.test(String(card.development.id))) return; const href = developmentHref(card.development.id); if (path() === href) return; history.pushState({ ...(history.state || {}), p2DevelopmentId:card.development.id }, "", href); window.dispatchEvent(new Event("ayppa:route-change")); }
  function buildCard(card) {
    const id = String(card?.development?.id || ""); const name = tx(card?.development?.display_name, "Empreendimento"); const link = document.createElement("a"); link.className = "csp-project-card premium-gold-host"; link.dataset.buildingKey = `gandim:${id}`; link.dataset.p2CanonicalDevelopment = id; link.href = developmentHref(id); link.setAttribute("aria-label", `Ver unidades de ${name}`);
    const photo = document.createElement("div"); photo.className = "csp-project-photo"; const coverAsset = mediaSets(card).gallery[0] || card.images[0]; const coverLink = coverAsset ? assetLinksFor(card, coverAsset).find((item) => String(item.alt_text || item.caption || "").trim()) : null; const image = coverAsset ? document.createElement("img") : null;
    if (image) { image.loading = "lazy"; image.dataset.p2AssetId = coverAsset.id; const alt = tx(coverLink?.alt_text, `${name} · imagem principal`); image.alt = alt; photo.append(image); void preview(coverAsset, image).then(() => { image.alt = alt; }); if (coverLink?.caption) { const caption = document.createElement("small"); caption.className = "csp-photo-caption"; caption.textContent = coverLink.caption; photo.append(caption); } } else { const empty = document.createElement("div"); empty.className = "csp-no-photo"; empty.setAttribute("aria-label", "Imagem não cadastrada"); const emptyLabel = document.createElement("small"); emptyLabel.textContent = "Imagem não cadastrada"; empty.append(emptyLabel); photo.append(empty); }
    const logo = document.createElement("div"); logo.className = "premium-store-badge csp-project-brand"; logo.dataset.logoOnDark = "false"; const logoImage = document.createElement("img"); logoImage.alt = "Logo GANDIN"; logoImage.loading = "lazy"; logoImage.src = "/assets/crm/stores/gandim/logo.webp"; logo.append(logoImage); photo.append(logo);
    const cta = document.createElement("span"); cta.className = "csp-project-cta premium-gold-action"; cta.append(document.createTextNode("VER UNIDADES ")); const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg"); arrow.setAttribute("xmlns", "http://www.w3.org/2000/svg"); arrow.setAttribute("width", "13"); arrow.setAttribute("height", "13"); arrow.setAttribute("viewBox", "0 0 24 24"); arrow.setAttribute("fill", "none"); arrow.setAttribute("stroke", "currentColor"); arrow.setAttribute("stroke-width", "2"); arrow.setAttribute("stroke-linecap", "round"); arrow.setAttribute("stroke-linejoin", "round"); arrow.setAttribute("class", "lucide lucide-arrow-right premium-gold-arrow"); const shaft = document.createElementNS("http://www.w3.org/2000/svg", "path"); shaft.setAttribute("d", "M5 12h14"); const head = document.createElementNS("http://www.w3.org/2000/svg", "path"); head.setAttribute("d", "m12 5 7 7-7 7"); arrow.append(shaft, head); cta.append(arrow);
    const body = document.createElement("div"); body.className = "csp-project-body"; body.dataset.approved = "false"; const title = document.createElement("h2"); const units = document.createElement("strong"); body.append(title, units); link.append(photo, cta, body); const click = (event) => { event.preventDefault(); const current = state.canonical?.cards.find((item) => item.development.id === id); if (current) openDevelopmentRoute(current); }; link.addEventListener("click", click); updateCard(link, card); return link;
  }
  function updateCard(element, card) {
    const id = String(card?.development?.id || ""); const name = tx(card?.development?.display_name, "Empreendimento"); element.className = "csp-project-card premium-gold-host"; element.dataset.buildingKey = `gandim:${id}`; element.dataset.p2CanonicalDevelopment = id; element.href = developmentHref(id); element.setAttribute("aria-label", `Ver unidades de ${name}`); setText(element.querySelector(".csp-project-body h2"), name); setText(element.querySelector(".csp-project-body>strong"), `${card.units.length} ${card.units.length === 1 ? "unidade" : "unidades"}`);
    const coverAsset = mediaSets(card).gallery[0] || card.images[0]; const image = element.querySelector(".csp-project-photo>img"); if (image && coverAsset && image.dataset.p2AssetId !== coverAsset.id) { image.dataset.p2AssetId = coverAsset.id; image.removeAttribute("src"); void preview(coverAsset, image); }
  }
  function installEntry(grid) { grid?.parentElement?.querySelector("[data-p2-private-entry]")?.remove(); installOwnerAccessNotice(grid); }
  function installCards(grid) {
    if (!state.canonical) { for (const node of grid.querySelectorAll("[data-p2-canonical-development]")) node.remove(); state.dialog?.remove(); state.dialog = null; return; } grid.parentElement?.querySelector("[data-p2-private-entry]")?.remove(); const wanted = new Map(state.canonical.cards.map((card) => [card.development.id, card])); for (const node of [...grid.querySelectorAll("[data-p2-canonical-development]")]) if (!wanted.has(node.dataset.p2CanonicalDevelopment)) node.remove();
    for (const card of state.canonical.cards) { let node = grid.querySelector(`[data-p2-canonical-development="${card.development.id}"]`); if (!node) { node = buildCard(card); grid.appendChild(node); } updateCard(node, card); }
  }
  function withMutation(callback) { if (state.mutating) return; state.mutating = true; state.observer?.disconnect(); try { callback(); } finally { state.mutating = false; if (state.route && state.observer && document.body) state.observer.observe(document.body, { childList:true, subtree:true }); } }
  function syncDom() { state.frame = 0; if (!state.route || state.mutating) return; if (isDevelopmentRoute()) { withMutation(() => { const id = developmentRouteId(); const card = state.canonical?.cards.find((item) => item.development.id.toLowerCase() === id); if (card) renderDevelopmentPage(card); else renderLockedDevelopmentPage(); }); return; } removeDevelopmentPage(); const grid = document.querySelector(".csp-page.is-gandim.is-projects .csp-project-grid, .gandin-collection-grid"); if (!grid) return; withMutation(() => { installEntry(grid); installCards(grid); updateCollectionHeader(grid); }); }
  const scheduleDom = () => { if (!state.frame && state.route) state.frame = requestAnimationFrame(syncDom); };

  function stable(value) { if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`; if (value && typeof value === "object") return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable(value[key])}`).join(",")}}`; return JSON.stringify(value); }
  function row(row, columns) { return Object.fromEntries(columns.map(([out, input, kind]) => [out, kind === "number" ? num(row?.[input]) : (row?.[input] ?? null)])); }
  function evidence(card, render) {
    const developmentIds = new Set(state.canonical.developments.map((item) => item.id)); const unitIds = new Set(state.snapshot.units.filter((item) => developmentIds.has(item.development_id)).map((item) => item.id)); const links = state.snapshot.assetLinks.filter((item) => developmentIds.has(item.development_id) || (item.unit_id && unitIds.has(item.unit_id))); const assets = state.snapshot.assets.filter((item) => links.some((link) => link.asset_id === item.id)); const cvs = state.snapshot.commercialVersions.filter((item) => developmentIds.has(item.development_id) || (item.unit_id && unitIds.has(item.unit_id))); const provenance = state.snapshot.provenance.filter((item) => developmentIds.has(item.development_id) || (item.unit_id && unitIds.has(item.unit_id)) || item.developer_id === DEVELOPER_ID);
    return { schemaVersion:"curadoria-consumer-evidence-v2", ownerId:state.ownerId, developer:row(card.developer, [["id","id"],["displayName","display_name"]]), developments:state.canonical.developments.map((item) => row(item, [["id","id"],["developerId","developer_id"],["displayName","display_name"],["propertyType","property_type"],["stateCode","state_code"],["city","city"]])), units:state.snapshot.units.filter((item) => developmentIds.has(item.development_id)).map((item) => row(item, [["id","id"],["developmentId","development_id"],["blockCode","block_code"],["unitCode","unit_code"],["areaM2","area_m2","number"]])), commercialVersions:cvs.map((item) => row(item, [["id","id"],["developmentId","development_id"],["unitId","unit_id"],["revisionNo","revision_no","number"],["priceAmount","price_amount","number"],["currencyCode","currency_code"],["availabilityCode","availability_code"],["sourceAvailabilityText","source_availability_text"],["offerDetails","offer_details"],["provenanceId","provenance_id"],["validFrom","valid_from"],["validUntil","valid_until"]])), assets:assets.map((item) => row(item, [["id","id"],["bucketId","bucket_id"],["storagePath","storage_path"],["originalName","original_name"],["mimeType","mime_type"],["sizeBytes","size_bytes","number"],["assetKind","asset_kind"],["sha256","sha256"],["curationState","curation_state"]])), assetLinks:links.map((item) => row(item, [["id","id"],["assetId","asset_id"],["developerId","developer_id"],["developmentId","development_id"],["unitId","unit_id"],["usageRole","usage_role"],["sortOrder","sort_order","number"],["caption","caption"],["altText","alt_text"]])), provenance:provenance.map((item) => row(item, [["id","id"],["targetKind","target_kind"],["developerId","developer_id"],["developmentId","development_id"],["unitId","unit_id"],["sourceKind","source_kind"],["sourceSystem","source_system"],["externalId","external_id"],["sourceMessageId","source_message_id"],["sourceJobId","source_job_id"],["sourceNodeId","source_node_id"],["sourceIndex","source_index","number"],["sourceRowNumber","source_row_number","number"],["sourceSha256","source_sha256"],["capturedAt","captured_at"]])), villaHistorical:state.canonical.historical, nativeEvent:row(state.snapshot.nativeEvent, [["id","id"],["nodeId","node_id"],["sourceTable","source_table"],["sourceRowId","source_row_id"],["operation","operation"],["sourceRevision","source_revision"],["status","status"],["result","result"],["createdAt","created_at"],["processedAt","processed_at"]]), privatePdfs:state.snapshot.pdfs.map((item) => row(item, [["id","id"],["storagePath","storage_path"],["originalName","original_name"],["mimeType","mime_type"],["sizeBytes","size_bytes","number"],["sourceSha256","source_sha256"]])), render:{ consumerId:"portal", developmentId:card.development.id, route:path(), visible:render.visible, online:navigator.onLine, connected:render.connected, cardCount:render.cardCount, unitCount:card.units.length, assetCount:card.assets.length, clientAttestation:true }, serverDeliveryProof:false };
  }
  async function hash(value) { const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(stable(value))); return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2,"0")).join(""); }
  function signedPath(value) { const url = new URL(String(value || ""), state.config.url); if (url.origin !== state.config.url) throw Error("asset_origin"); if (url.pathname.startsWith("/object/sign/")) url.pathname = `/storage/v1${url.pathname}`; if (!url.pathname.startsWith("/storage/v1/object/sign/")) throw Error("asset_path"); return url.toString(); }
  async function signedUrl(asset, expiresIn = 120) { if (!state.config || !state.token || asset.bucket_id !== PRIVATE_BUCKET || !String(asset.storage_path || "").startsWith(`${state.ownerId}/chat/`)) throw Error("asset_not_allowed"); const pathValue = String(asset.storage_path).split("/").map(encodeURIComponent).join("/"); const response = await fetch(`${state.config.url}/storage/v1/object/sign/${encodeURIComponent(PRIVATE_BUCKET)}/${pathValue}`, { method:"POST", headers:headers(state.token,{"Content-Type":"application/json"}), body:JSON.stringify({expiresIn}), cache:"no-store" }); const result = await response.json().catch(() => null); if (!response.ok) throw Error("asset_unavailable"); return signedPath(result?.signedURL || result?.signedUrl); }
  async function openPdf(asset, button) { const label = button.dataset.p2Label || "Documento"; const popup = window.open("", "_blank"); if (popup) popup.opener = null; if (!popup) { button.textContent = `${label} · permita pop-ups`; return; } button.disabled = true; try { const response = await fetch(await signedUrl(asset,180), { headers:{Accept:"application/pdf"}, cache:"no-store" }); if (!response.ok) throw Error("pdf_unavailable"); const blobUrl = URL.createObjectURL(new Blob([await response.blob()], {type:"application/pdf"})); popup.location.href = blobUrl; setTimeout(() => URL.revokeObjectURL(blobUrl),120000); } catch { popup.close(); const url = await signedUrl(asset).catch(() => null); if (url) { const anchor = document.createElement("a"); anchor.href = url; anchor.download = tx(asset.original_name,"documento.pdf"); anchor.rel = "noreferrer"; anchor.click(); } else button.textContent = `${label} · indisponível`; } finally { button.disabled = false; } }
  async function preview(asset, image) { try { image.src = await signedUrl(asset); image.alt = "Imagem da galeria"; } catch { image.removeAttribute("src"); } }
  function unitDisplay(card, unit) {
    const commercial = latestUnitCommercial(card, unit); const code = normalize(commercial?.availability_code || ""); const source = normalize(commercial?.source_availability_text || ""); const joined = `${code} ${source}`;
    const sold = code === "sold" || /vendid|sold/.test(joined); const notAvailable = /not[\s_-]*available|unknown|indispon/.test(joined); const available = !notAvailable && (code === "available" || /disponiv|available/.test(joined)); const reserved = code === "reserved" || /reserv/.test(joined); const tone = sold ? "sold" : available ? "available" : reserved ? "reserved" : "unknown";
    const status = sold ? "Vendida" : available ? "Disponível" : reserved ? "Reservada" : "Não informada";
    const area = unit.area_m2 === null || unit.area_m2 === undefined || num(unit.area_m2) === null ? "Não informada" : `${num(unit.area_m2).toLocaleString("pt-BR")} m²`;
    const value = tone === "sold" ? "Não informado" : commercial?.price_amount === null || commercial?.price_amount === undefined ? "Não informado" : money(commercial.price_amount, commercial.currency_code);
    return { commercial, tone, status, area, value };
  }
  function catalogueUnitDetails(card, unit) {
    const details = unit?.attributes?.catalogue_details;
    if (!details || typeof details !== "object" || Array.isArray(details) || details.version !== "catalogue-unit-details-v1") return null;
    const assetId = String(details.asset_id || ""); const sourceSha256 = String(details.source_sha256 || "").toLowerCase(); const pageNumber = details.page_number;
    if (!UUID.test(assetId) || !SHA256.test(sourceSha256) || !Number.isSafeInteger(pageNumber) || pageNumber < 1) return null;
    if (details.typology !== "Apartamento tipo" && details.typology !== "Penthouse") return null;
    if (details.suites !== 4 && details.suites !== 5) return null;
    if (details.parking !== null && details.parking !== 3) return null;
    const citations = details.citations;
    if (!citations || typeof citations !== "object" || Array.isArray(citations) || typeof citations.suites !== "string" || !citations.suites.trim() || (citations.parking !== null && (typeof citations.parking !== "string" || !citations.parking.trim()))) return null;
    const page = (card.cataloguePages || []).find((item) => String(item.development_id || "") === String(card.development?.id || "") && String(item.asset_id || "") === assetId && String(item.source_sha256 || "").toLowerCase() === sourceSha256 && Number(item.page_number) === pageNumber);
    if (!page) return null;
    return { suites:details.suites, parking:details.parking, typology:details.typology, pageNumber };
  }
  function documentaryFactCandidates(supplement) {
    const structured = supplement?.structured_facts;
    const factMuse = Array.isArray(structured) ? structured : structured?.factMuse ?? structured?.fact_muse ?? structured?.facts ?? [];
    const facts = Array.isArray(factMuse) ? factMuse : (factMuse && typeof factMuse === "object" ? [factMuse] : []);
    const conflicts = Array.isArray(supplement?.conflicts) ? supplement.conflicts : [];
    return [...facts, ...conflicts.map((item) => item && typeof item === "object" ? { ...item, section:item.section || "Ressalvas documentais" } : null).filter(Boolean)];
  }
  function documentaryInformation(card) {
    return (card.documentarySupplements || []).flatMap((supplement) => documentaryFactCandidates(supplement).flatMap((fact, index) => {
      const section = typeof fact.section === "string" ? fact.section.trim() : ""; const label = typeof fact.label === "string" ? fact.label.trim() : ""; const sourceId = typeof fact.sourceId === "string" ? fact.sourceId.trim() : ""; const quote = typeof fact.quote === "string" ? fact.quote.trim() : ""; const value = fact.value === null || fact.value === undefined ? "" : String(fact.value).trim(); const page = Number.isSafeInteger(Number(fact.page)) && Number(fact.page) > 0 ? Number(fact.page) : null;
      if ((!section && !label) || !value || !sourceId || !quote) return [];
      return [{ id:`documentary-${supplement.id}-${index}`, title:[section,label].filter(Boolean).join(" · "), canonicalPrivate:true, projectName:card.development.display_name, text:value, sourceLabel:`Fonte ${sourceId} · ${quote}`, ...(page ? {pageNumber:page} : {}) }];
    }));
  }
  function catalogueInformationBlocks(card, urls) {
    const pages = (card.cataloguePages || []).filter(page => typeof page.text === "string" && page.text.trim());
    const output = [];
    const clean = text => text.trim().replace(/[ \t]+/g," ").replace(/([^\n])\n([^\n])/g,"$1 $2");
    const between = (text, start, end) => { const a=start.exec(text); if(!a)return ""; const rest=text.slice(a.index+a[0].length); const b=end.exec(rest); return b ? rest.slice(0,b.index).trim() : ""; };
    const items = text => text.split(/\n\s*\n|\n(?=\s*•)/).map(clean).filter(Boolean).map(line => line.replace(/^•\s*/,""));
    for (const page of pages) {
      const text = page.text.replace(/\r/g,"");
      const introduction = between(text,/Inspirado em Mônaco,/i,/CARACTERÍSTICAS\s+GERAIS/i);
      const leisure = between(text,/Área total de Lazer\s*:/i,/\n\s*APARTAMENTOS\s+TIPO\s*\n/i);
      const residences = between(text,/\n\s*APARTAMENTOS\s+TIPO\s*\n/i,/\n\s*LIVING\s*\n/);
      const notice = /PRÉ-LANÇAMENTO\s+2026:[\s\S]*$/i.exec(text)?.[0]?.trim();
      const sourceLabel = `${page.sourceName} · página ${page.page_number}`;
      const make = (key,title,photoIndex,canonicalPage) => ({id:`catalogue-${page.page_number}-${key}`,title,photoIndex,canonicalPrivate:true,projectName:card.development.display_name,sourceLabel,pageNumber:page.page_number,sourceUrl:urls.get(page.asset_id),canonicalPage:{key,title:title.toUpperCase(),eyebrow:card.development.display_name,source:`Fonte: ${sourceLabel}`,notice,...canonicalPage}});
      if (introduction && leisure && residences) {
        output.push(make("empreendimento","O empreendimento",0,{lead:clean(`Inspirado em Mônaco, ${introduction}`)}));
        const rooftop = between(leisure,/Rooftop\s*:/i,/\n\s*Lazer\s*:/i);
        const lower = between(leisure,/\n\s*Lazer\s*:/i,/\n\s*PISCINA\s+ADULTO/i);
        const total = leisure.split(/\n/)[0].trim();
        output.push(make("lazer","Lazer e rooftop",3,{lead:`Área total de Lazer: ${total}`,secondaryTitle:"ROOFTOP",secondaryItems:items(rooftop),tertiaryTitle:"LAZER",tertiaryItems:items(lower)}));
        const penthouse = /\n\s*PENTHOUSE\s*\n/i.exec(residences);
        const typical = penthouse ? residences.slice(0,penthouse.index) : residences;
        const top = penthouse ? residences.slice(penthouse.index+penthouse[0].length) : "";
        output.push(make("residencias","Características da residência",2,{lead:"Características descritas no catálogo do empreendimento. A tipologia de cada unidade segue a tabela cadastrada.",secondaryTitle:"APARTAMENTOS TIPO",secondaryItems:items(typical),...(top ? {tertiaryTitle:"PENTHOUSE",tertiaryItems:items(top)} : {})}));
      } else {
        output.push({id:`catalogue-${page.page_number}`,title:"Catálogo do empreendimento",canonicalPrivate:true,projectName:card.development.display_name,text:page.text,sourceLabel,pageNumber:page.page_number,sourceUrl:urls.get(page.asset_id)});
      }
    }
    return [...output, ...documentaryInformation(card)];
  }
  function catalogueAmenities(card) {
    const features = (card.cataloguePages || []).flatMap((page) => {
      const text = typeof page.text === "string" ? page.text : "";
      const start = text.search(/área\s+total\s+de\s+lazer\s*:/i);
      if (start < 0) return [];
      const section = text.slice(start).split(/\n\s*APARTAMENTOS\s+TIPO\b/i)[0];
      return section.split(/\n+/).map((line) => line.trim()).filter((line) => /^•\s*\S/.test(line)).map((line) => line.replace(/^•\s*/, ""));
    });
    return [...new Set(features)];
  }
  async function catalogueBrand(card) {
    for (const page of card.cataloguePages || []) {
      const brand = page.structured?.brand_mark;
      if (!brand || brand.version !== "catalogue-brand-v11" || brand.development_id !== card.development.id || brand.asset_id !== page.asset_id || brand.source_sha256 !== page.source_sha256 || brand.page_number !== page.page_number || brand.mime_type !== "image/png" || !SHA256.test(String(brand.sha256 || ""))) continue;
      if (typeof brand.data_uri !== "string" || brand.data_uri.length > 500000 || !/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(brand.data_uri)) continue;
      try {
        const bytes = Uint8Array.from(atob(brand.data_uri.split(",")[1]), (character) => character.charCodeAt(0));
        if (bytes.length < 8 || ![137,80,78,71,13,10,26,10].every((byte,index) => bytes[index] === byte)) continue;
        const digest = await crypto.subtle.digest("SHA-256", bytes);
        const sha = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2,"0")).join("");
        if (sha !== brand.sha256) continue;
        const src = URL.createObjectURL(new Blob([bytes], {type:"image/png"}));
        return {src,alt:card.development.display_name,sourceSha256:brand.source_sha256,sha256:sha,assetId:page.asset_id,pageNumber:page.page_number};
      } catch {}
    }
    return null;
  }
  // Owner-only, hash-validated presentation media; never document facts or model instructions.
  async function presentationPanorama(card) {
    if (card.development.id !== DEVELOPMENT_ID || state.ownerId !== OWNER_ID) return null;
    const sourceAsset = card.assets.find((asset) => asset.id === "92a65c77-7b89-4ee9-8366-f5642a9bd856" && asset.size_bytes === 259910);
    if (!sourceAsset) return null;
    try {
      const url = new URL(`${state.config.url}/rest/v1/ayppa_hive_production_installations`);
      url.searchParams.set("select", "owner_id,source_version,result");
      url.searchParams.set("owner_id", `eq.${state.ownerId}`);
      url.searchParams.set("source_version", "eq.integration-total-v1-villa-panorama-v15-gandin-media");
      url.searchParams.set("limit", "1"); url.searchParams.set("offset", "0");
      const response = await fetch(url, {headers:headers(state.token),cache:"no-store"});
      if (!response.ok) return null;
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length !== 1 || rows[0].owner_id !== OWNER_ID || rows[0].source_version !== "integration-total-v1-villa-panorama-v15-gandin-media") return null;
      const image = rows[0].result?.panorama;
      if (!image || image.version !== "villa-panorama-v15" || image.developmentId !== card.development.id || image.sourceAssetId !== sourceAsset.id || image.sourceSha256 !== "a82c5786688a4ebefdcf835abe3759d14a21c2c1632a01b9bb652e5a4c2d081f" || image.displayForAssetId !== "2cc9d099-dfed-44d9-8953-138a7d2a6627" || image.generatedUsingAI !== true || image.purpose !== "private_presentation_only" || image.mimeType !== "image/jpeg" || image.width !== 3136 || image.height !== 1344 || image.sha256 !== "762b47e5aed738d964391536c5771fdd94b35ccef143623dbfd580cea3e306c7") return null;
      if (typeof image.dataUri !== "string" || image.dataUri.length > 1500000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image.dataUri)) return null;
      const bytes = Uint8Array.from(atob(image.dataUri.split(",")[1]), (character) => character.charCodeAt(0));
      if (bytes[0] !== 255 || bytes[1] !== 216) return null;
      const digest = await crypto.subtle.digest("SHA-256",bytes);
      const actualSha = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2,"0")).join("");
      if (actualSha !== image.sha256) return null;
      return {src:URL.createObjectURL(new Blob([bytes],{type:"image/jpeg"})),sha256:actualSha,sourceAssetId:sourceAsset.id,displayForAssetId:image.displayForAssetId};
    } catch { return null; }
  }
  const PRIVATE_GALLERY_V16 = [{"assetId":"92a65c77-7b89-4ee9-8366-f5642a9bd856","sha256":"27245461bc66bff7e37f9e592c74c04e32899a977f47b925d2170de9253ef45c","sourceSha256":"a82c5786688a4ebefdcf835abe3759d14a21c2c1632a01b9bb652e5a4c2d081f","sourceByteLength":259910,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-02","payloadSha256":"31d550868bdca1c3022403e882ee0639735965abc3340a9ebbf43260f980e221"},{"assetId":"a00954eb-031c-4f0a-8cb8-902cbdfed500","sha256":"ea4d5c56ff45f8502be987fd54ff81e81ccb3a733edc9a8c3338b4be1e61d31a","sourceSha256":"01f13ee36e3f1fdb4cfbe1c5b095cb34bf0efe4af1aa5f4965e2d50109a07506","sourceByteLength":243983,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-03","payloadSha256":"12f495cda96db636b27238c13f2a116bdd615b25cf28fca6e9ba716c7523141f"},{"assetId":"4c2a3f95-63af-46a6-8ed3-66178953a046","sha256":"16c4bb680baa8248ff40f0eeca94ae477330f0d660d127cab43e9d6e37d70a6f","sourceSha256":"57413ee2d86475adb4cb6c319dcfa40c96a6a066fc06e4d08601939c4bb86cf2","sourceByteLength":344301,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-04","payloadSha256":"3bc22178eab9212177dfe24faf19b92d9270d0627feeb56e9fae5c89f02fb299"},{"assetId":"0d352e88-4ecc-4898-8bec-be4b19944985","sha256":"9b0157d18a8c92ec2c0418432b54f9048e0506e7be8b87bbe55d426c7d25f474","sourceSha256":"37ad5268773080776d745bac2fd547003ea99b2c2c14014c94675179cbd19664","sourceByteLength":279588,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-05","payloadSha256":"c33f60527f622f9017462f8aced642e624edda26c815aea1ba47b9f61646e901"},{"assetId":"766888c9-b57a-4517-8b14-0fc63713186b","sha256":"f76cfaf6bba1027e77f206c0e4a419b94a6f31ec5f075961c57bdefc7c04d3b2","sourceSha256":"4142d80358e692ddb5af12fa820f35d5b83bc946d006be6c60953f3ded958cbb","sourceByteLength":294949,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-06","payloadSha256":"8ba7830404f0bbc5c67f4513050c580939bbf558579351071e6995e8c91d4b0a"},{"assetId":"25416da9-431a-40ee-812f-faf08f585213","sha256":"e362eb781f3c01d51e7b918c4632b2f26873d17cf552dae37914f0aabd9a01bc","sourceSha256":"652c3ea7cb7d530672e7a6697af923b5933c59b801ad8387cd1922161030eacc","sourceByteLength":319276,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-07","payloadSha256":"523caebe3c20695d92d238bf3b3da79f152faf43f0ecb254d35a71988f32c948"},{"assetId":"2e748b07-4645-44f5-829f-7de13baad077","sha256":"ec92cbbe312b43f82bbf6f410e8a442c621fd131abbe490302638577d71a1dc7","sourceSha256":"28a0e0289c2ad4664c48cc1bfa41728d5736c03d7da48dd9329dc4bd933d896c","sourceByteLength":241278,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-08","payloadSha256":"0527ae1ae81e6be0669e602be817698b1e8235d32b8ca6a71b95fdfd04c8a4e1"},{"assetId":"3b0af26f-2949-4022-8817-1a0e26f09e66","sha256":"d36e25a8c801b9e01b3c78093022d1e7428ee4bafe22b3fd8e3ea1bcf22a99b0","sourceSha256":"079cb45ec736d0939feb56f00565f4ee6917fc0a0c6bcb95be7639c9e3750549","sourceByteLength":257282,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-09","payloadSha256":"34880b39d6c9df5a4914d1708e3c7cb436e95745bc1fc0e8a19c5f8a1261d885"},{"assetId":"8edf32ea-8e95-45a2-8f3b-472a413c2457","sha256":"26fa353e496be9257d159affc7c1929e8c939c5fd095d4fb8960f64c2a46aa8d","sourceSha256":"27ef1fe0fbb1fff67f4dc90725df0c47f8b98b4c2170d14cab506fe80540f94b","sourceByteLength":286620,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-10","payloadSha256":"6cffc6d6cb0bb95e8ab0bae51c3ec234afe7e296718958e8c1b927f154c2da83"},{"assetId":"e257f29e-a2db-4994-8ad1-0edcd2048547","sha256":"0ae4d7e7c3b919a059cdd26deafb45e83ef99a1829927d4e05ec2ede6edf099d","sourceSha256":"5d1eef6190df26962a3f7e376779fa991de3c540da1e4090e9a03e6805cb1853","sourceByteLength":214449,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-11","payloadSha256":"7db1ce9315b2ee67517487eb690b706193713bce3a850624158bd1a9dabfa379"},{"assetId":"368619cc-fefa-4db3-89cc-3e3ff91297c1","sha256":"9bca163f8ddbc2ec85aa53218b7397001da58f9df48b9c286e6133d964d33efc","sourceSha256":"6cb5ad359f37264b1df8c25a7012711ef10451186ba429d49cbb38f09095b6b6","sourceByteLength":193318,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-12","payloadSha256":"215749bebf1d7db6eeeb7d32c4b300cb702aa3f9cf0ae0bd3e02494819be191e"},{"assetId":"9b46af84-92f2-4771-85e3-c76313cb7470","sha256":"336a2c0479cbb48fa7bfb08948ff0f3e2085dca181a8f9f6f20d84fa7fde98fc","sourceSha256":"1e457c4735f4b99670ba449e434526ff9a2a4ff71e227735b2b938a18c25bcda","sourceByteLength":196960,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-13","payloadSha256":"277742d5a35bdf78e234878bb88a60909ca8dd0809ddaafb26235d49b49b8b64"},{"assetId":"6c8b67d2-75cd-47f6-8e00-c60cedf711c1","sha256":"2fd64fada12d8eba528505aa7732797fea8f954bd0216565493a349e732d2637","sourceSha256":"18b68a53b1ebc26099d90fcc98cb6ab42f1173290e564703523c44bcdbc6d891","sourceByteLength":222468,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-14","payloadSha256":"85d4b821b3a1f80f3154fe7d206bff6bf12aeddf2a7ef91b243153ed42dd41a4"},{"assetId":"d41fb205-9424-4c67-8330-062148a37389","sha256":"1a0e552820394938f44dbf1dd2ac792991b2731c8fbb6272c23b37d395296230","sourceSha256":"08aa212e2de26cecd30f329a49c94659ea6896a7ad4871b6170b9a7ea75db496","sourceByteLength":214193,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-15","payloadSha256":"c514aa0a8b5b4748aed75fa84e2750b0ab4486b5408430a59e20a3a47340d998"},{"assetId":"855b0413-7f0e-4ae3-8f2d-f7c947387cfd","sha256":"d387e88d4b1102128d91920974d89e7281eea72a0f6b8527b1317819a05e80d4","sourceSha256":"1c5dd8ccc5117b6a5c7f55451380a8d160856d253d696209c55c60147c986551","sourceByteLength":349520,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-16","payloadSha256":"08e4d162c1c0a05dc0460989dad35cabdd4cc58fa538aa07d75a9d64bb8a8b67"},{"assetId":"0171fffe-ffde-4b5e-809d-386836ece8c5","sha256":"d8c5f3cb88e559ccf15a7f982daaf9ced0712626ac70cd5d87a50b98ac9bc4b0","sourceSha256":"eae949a7656bc63aaee3d551a17e6ef4bbf0388d64e86b2852945a86f4a656fe","sourceByteLength":208402,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-17","payloadSha256":"010d9fd5621496657ddc841d7fadf1d366cd4a99e7b0b6807442843af7475be8"},{"assetId":"6e7faa99-4365-4bd2-8b54-eb945cfa64cd","sha256":"15fb7e8b35cf973c5c195790d560e78ca905a4bba13736d3ebd7f18b39234c8e","sourceSha256":"23b4b04992e3fbc5067f46f2f3a73e7dd4cfce046fbecb113fbeef33684f9cb3","sourceByteLength":133568,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-18","payloadSha256":"f7d0e92ca9c9cc654f675e000f9f9e177e3831ba539a49720f66a61d57c0a48a"},{"assetId":"02b2af60-1235-4cb9-8fc3-e47c158aa188","sha256":"f38eaa6ea33558c9465ac35fd543df9f303346fe2b4515003ddbba56937e7b88","sourceSha256":"6641bdeeb83fe85af072add0726c38e48c6a709f6ce32d755bcb552f382aa4e0","sourceByteLength":257093,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-19","payloadSha256":"8f7720ee6479cb11a9ccb7ceee4917df0c89dddcb5273fb5fc219e2a65f83e71"},{"assetId":"464fd01f-d5ed-41f0-8368-17f8d71758b4","sha256":"1de761d732c89daf2b0878679959f1f80a15e5da21d472f4f1b70ac8ef7d2b08","sourceSha256":"76334dfd64be6684ed5018141064b5de44aa0063e1a1279cf90a92dba1c3ea75","sourceByteLength":222422,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-20","payloadSha256":"472df1150585d1f198f66d16c37487ca86f467548a57cab7672e834d41fd4e5f"},{"assetId":"e84faf99-eeed-423f-8dd6-4fae860de6cd","sha256":"a900f36a1a44b57b2baed97e1acdcc991059feb5cb7c7125ff22e8fd4a9ebc16","sourceSha256":"172b41fe49bdf82c13787580a1cec952f71936f971a34941be1a6356207f20eb","sourceByteLength":259926,"sourceVersion":"integration-total-v1-villa-gallery-panorama-v16-media-21","payloadSha256":"b92c8c3bc9f36583507b10d45ce0e39d9a4da0e208f3504f7df36f7174243b20"}];
  // v16: derived panoramic presentations are private HIVE records, not property evidence.
  async function presentationGallery(card, signal) {
    const result = new Map();
    if (card.development.id !== DEVELOPMENT_ID || state.ownerId !== OWNER_ID) return result;
    const ownerToken = state.token;
    const queue = [...PRIVATE_GALLERY_V16];
    const worker = async () => {
      while (queue.length && !signal?.aborted && state.token === ownerToken) {
        const expected = queue.shift();
        const sourceAsset = card.assets.find((asset) => asset.id === expected.assetId && asset.size_bytes === expected.sourceByteLength && (!asset.sha256 || asset.sha256 === expected.sourceSha256));
        if (!sourceAsset) continue;
        try {
          const url = new URL(`${state.config.url}/rest/v1/ayppa_hive_production_installations`);
          url.searchParams.set('select', 'owner_id,source_version,source_sha256,result');
          url.searchParams.set('owner_id', `eq.${state.ownerId}`);
          url.searchParams.set('node_id', 'eq.EARTH-01');
          url.searchParams.set('source_version', `eq.${expected.sourceVersion}`);
          url.searchParams.set('limit', '1');
          url.searchParams.set('offset', '0');
          const response = await fetch(url, {headers:headers(ownerToken), cache:'no-store', signal});
          if (!response.ok) continue;
          const rows = await response.json();
          if (!Array.isArray(rows) || rows.length !== 1 || rows[0].owner_id !== OWNER_ID || rows[0].source_version !== expected.sourceVersion || rows[0].source_sha256 !== expected.payloadSha256) continue;
          const image = rows[0].result?.panorama;
          if (!image || image.version !== 'villa-gallery-panorama-v16' || image.developmentId !== card.development.id || image.sourceAssetId !== sourceAsset.id || image.displayForAssetId !== sourceAsset.id || image.sourceSha256 !== expected.sourceSha256 || image.generatedUsingAI !== true || image.purpose !== 'private_presentation_only' || image.mimeType !== 'image/jpeg' || image.width !== 3136 || image.height !== 1344 || image.sha256 !== expected.sha256) continue;
          if (typeof image.dataUri !== 'string' || image.dataUri.length > 1500000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image.dataUri)) continue;
          const bytes = Uint8Array.from(atob(image.dataUri.split(',')[1]), (character) => character.charCodeAt(0));
          if (bytes[0] !== 255 || bytes[1] !== 216) continue;
          const digest = await crypto.subtle.digest('SHA-256', bytes);
          const actualSha = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2,'0')).join('');
          if (actualSha !== expected.sha256 || signal?.aborted || state.token !== ownerToken) continue;
          result.set(sourceAsset.id, {src:URL.createObjectURL(new Blob([bytes], {type:'image/jpeg'})), sha256:actualSha, sourceAssetId:sourceAsset.id, displayForAssetId:sourceAsset.id});
        } catch { if (signal?.aborted) break; }
      }
    };
    await Promise.all(Array.from({length:Math.min(4,queue.length)}, worker));
    return result;
  }
  function keepBaseRootHidden(hidden) { const root = document.getElementById("root"); if (!root) return; if (hidden) { if (!state.baseRoot) state.baseRoot = { node:root, hidden:root.hidden }; root.hidden = true; } else if (state.baseRoot?.node === root) { root.hidden = state.baseRoot.hidden; state.baseRoot = null; } }
  function removeDevelopmentPage() { state.pageGalleryAbort?.abort(); state.pageGalleryAbort=null; for (const src of state.pageGalleryUrls || []) URL.revokeObjectURL(src); state.pageGalleryUrls=[]; state.originalPageMount?.unmount?.(); state.originalPageMount = null; if (state.pageBrandUrl) URL.revokeObjectURL(state.pageBrandUrl); state.pageBrandUrl = null; if (state.pagePanoramaUrl) URL.revokeObjectURL(state.pagePanoramaUrl); state.pagePanoramaUrl = null; state.pageRoot?.remove(); state.pageRoot = null; state.pageCardId = null; state.pageState = null; state.dialogImageObserver?.disconnect(); state.dialogImageObserver = null; keepBaseRootHidden(false); }
  function makePageButton(label, className = "") { const button = document.createElement("button"); button.type = "button"; button.className = className; button.textContent = label; return button; }
  function renderLockedDevelopmentPage() {
    if (state.pageRoot?.dataset.p2Locked === "true") return; removeDevelopmentPage(); keepBaseRootHidden(true); const host = document.createElement("main"); host.className = "p2-monaco-page p2-monaco-locked"; host.dataset.p2Locked = "true"; host.setAttribute("aria-labelledby", "p2-locked-title"); const card = document.createElement("section"); card.className = "p2-monaco-locked-card"; const profile = makePageButton("Acesso proprietário · perfil", "p2-monaco-profile"); profile.addEventListener("click", () => void requestOwnerAccess().catch(() => setOwnerAccessFeedback(OWNER_ACCESS_ERROR))); const title = document.createElement("h1"); title.id = "p2-locked-title"; title.textContent = "Acesso restrito"; const copy = document.createElement("p"); copy.textContent = "Autentique-se pelo perfil proprietário para abrir este empreendimento."; const back = makePageButton("Retorno", "p2-monaco-return"); back.addEventListener("click", () => { history.pushState({}, "", PORTFOLIO_ROUTE); window.dispatchEvent(new Event("ayppa:route-change")); }); card.append(title, copy, profile, back); host.append(card); document.body.append(host); state.pageRoot = host; state.pageCardId = "locked";
  }
  function portalFeedMetadata(card, catalogue) {
    const projection = card?.portalProjection;
    const asset = catalogue?.asset;
    const targetLink = asset ? card.assetLinks.find((link) => link.id === projection?.canonical_link_id && link.owner_id === state.ownerId && link.asset_id === asset.id && link.development_id === card.development.id) : null;
    if (!projection || projection.reader_version !== PORTAL_READER_VERSION || !catalogue?.source || !asset || !targetLink || asset.owner_id !== state.ownerId || asset.id !== projection.asset_id || String(asset.sha256 || "").toLowerCase() !== projection.source_sha256 || num(asset.size_bytes) !== projection.source_size || String(asset.mime_type || "").toLowerCase() !== "application/pdf") return null;
    return Object.freeze({ projectionDraftId:String(projection.draft_id).toLowerCase(), manifestSha256:String(projection.manifest_sha256).toLowerCase(), sourceAssetId:asset.id, sourceSha256:projection.source_sha256, sourceSize:projection.source_size, canonicalLinkId:targetLink.id, destinationRoute:projection.destination_route, destinationSection:projection.destination_section, presentationMode:projection.presentation_mode, visibility:projection.visibility, publicationAllowed:false, status:projection.status, appliedAt:projection.applied_at, readerVersion:projection.reader_version });
  }
  function renderDevelopmentPage(card) {
    if (state.pageRoot?.dataset.p2Development === card.development.id && state.pageRoot.dataset.p2Version === String(state.dataRevision)) return;
    removeDevelopmentPage();
    const host = document.createElement("section");
    host.dataset.p2Page = "true";
    host.dataset.p2Development = card.development.id;
    host.dataset.p2Version = String(state.dataRevision);
    host.dataset.p2Route = path();
    host.dataset.p2OriginalTemplate = "true";
    document.body.append(host);
    state.pageRoot = host;
    state.pageCardId = card.development.id;
    const back = () => { history.pushState({}, "", PORTFOLIO_ROUTE); window.dispatchEvent(new Event("ayppa:route-change")); };
    const media = mediaSets(card);
    const images = media.gallery;
    const assets = [...new Map([...media.gallery, ...media.plans, ...media.tours, ...card.pdfs].map((asset) => [asset.id, asset])).values()];
    const urls = new Map();
    const queue = [...assets];
    const worker = async () => { while (queue.length && host.isConnected) { const asset = queue.shift(); try { urls.set(asset.id,await signedUrl(asset,600)); } catch { urls.set(asset.id,null); } } };
    void Promise.all(Array.from({length:Math.min(6,queue.length)},worker)).then(async () => {
      if (!host.isConnected || state.pageRoot !== host || !state.token) return;
      const galleryAbort=new AbortController(); state.pageGalleryAbort=galleryAbort; const [canonicalBrand,panorama,gallery] = await Promise.all([catalogueBrand(card),presentationPanorama(card),presentationGallery(card,galleryAbort.signal)]);
      if (!host.isConnected || state.pageRoot !== host || !state.token) { if (canonicalBrand?.src) URL.revokeObjectURL(canonicalBrand.src); if (panorama?.src) URL.revokeObjectURL(panorama.src); for (const image of gallery.values()) URL.revokeObjectURL(image.src); return; }
      state.pageBrandUrl = canonicalBrand?.src || null;
      state.pagePanoramaUrl = panorama?.src || null;
      state.pageGalleryUrls=[...gallery.values()].map((image) => image.src);
      const docs = card.pdfs.map((asset,index) => ({asset,label:displayAssetName(asset,index,"Documento"),source:urls.get(asset.id)})).filter((doc) => doc.source);
      const catalogue = docs.find((doc) => assetRoles(card,doc.asset).includes("document") || /catalog/i.test(doc.label));
      const table = docs.find((doc) => !assetUsesPlan(card,doc.asset) && (assetRoles(card,doc.asset).includes("price table") || doc.asset.id !== catalogue?.asset.id));
      const canonicalInformation = catalogueInformationBlocks(card, urls);
      const features = catalogueAmenities(card);
      const units = [...card.units].sort((a,b) => String(a.unit_code).localeCompare(String(b.unit_code),undefined,{numeric:true})).map((unit) => {
        const detail = unitDisplay(card,unit);
        const offer = detail.commercial?.offer_details;
        const title = typeof offer === "string" ? offer : tx(offer?.title,"");
        const catalogueDetails = catalogueUnitDetails(card,unit);
        const catalogueSource = catalogueDetails ? `Catálogo · página ${catalogueDetails.pageNumber} · tipologia ${catalogueDetails.typology}` : null;
        const suites = catalogueDetails?.suites ?? null;
        const parking = catalogueDetails?.parking ?? null;
        const unitFields = [{label:"Unidade",value:tx(unit.unit_code)},{label:"Área privativa",value:detail.area},{label:"Situação na fonte",value:detail.status},{label:"Preço da unidade",value:detail.value}];
        if (title) unitFields.splice(1,0,{label:"Tipologia na tabela",value:title});
        if (catalogueDetails) unitFields.push({label:"Suítes",value:String(suites)},{label:"Vagas de garagem",value:parking === null ? "Não informadas no catálogo" : String(parking)},{label:"Origem catálogo",value:catalogueSource});
        return {id:unit.id,unit:tx(unit.unit_code),tower:tx(unit.block_code,""),floor:"",area:num(unit.area_m2),suites,parking,priceBRL:detail.tone === "sold" ? null : num(detail.commercial?.price_amount),status:detail.status,basis:catalogueSource ? `Tabela cadastrada · Características: ${catalogueSource}` : "Curadoria privada · tabela cadastrada",canonicalStatus:{tone:detail.tone,label:detail.status},currentTableUnit:title ? {status:detail.status,type:/\bpenthouse\b/i.test(title)?"Penthouse":title} : undefined,canonicalDetails:{unitFields,projectFields:[{label:"Empreendimento",value:card.development.display_name},{label:"Localização",value:developmentLocation(card.development)},{label:"Endereço",value:tx(card.development.private_address,"Endereço não cadastrado")}],features,paymentFields:[],paymentNotes:[],paymentAvailable:false,unitSource:catalogueSource ? `Área, valor e situação: tabela cadastrada · Características: ${catalogueSource}` : "Tabela cadastrada na Curadoria privada",projectSource:"Catálogo privado indexado no HIVE",projectSourceHref:catalogue?.source || null}};
      });
      const planDocuments = media.plans.map((asset,index) => ({label:displayAssetName(asset,index,"Planta"),source:urls.get(asset.id),mimeType:asset.mime_type,canonicalPrivate:true})).filter((plan) => plan.source);
      const portalFeed = portalFeedMetadata(card, catalogue);
      const tourAsset = media.tours[0]; const tourSource = tourAsset ? urls.get(tourAsset.id) : null; const canonicalTour = tourAsset && tourSource ? {id:tourAsset.id,title:displayAssetName(tourAsset,0,"Tour"),channel:card.developer.display_name,source:tourSource,embed:tourSource,mimeType:tourAsset.mime_type,scope:"building-presentation",canonicalPrivate:true} : null;
      const project = {id:card.development.id,storeId:"gandim",catalogId:card.development.id,name:card.development.display_name,canonicalPrivate:true,canonicalBrand,canonicalUnits:units,canonicalPhotos:images.map((asset,index) => { const presentation=panorama && asset.id === panorama.displayForAssetId ? panorama : gallery.get(asset.id); return {source:urls.get(asset.id),presentationSource:presentation?.src,originalSource:urls.get(asset.id),label:`${card.development.display_name} · Imagem ${String(index + 1).padStart(2,"0")}`,scope:"building-common",kind:"photo",fit:presentation ? "panoramic-complete" : "complete",backdrop:presentation ? "none" : "same-photo",presentationGenerated:Boolean(presentation),presentationSourceAssetId:presentation?.sourceAssetId,presentationNotice:presentation ? "Enquadramento ampliado por IA para apresentação. O arquivo original está preservado; a extensão não comprova características do imóvel." : undefined,assetId:asset.id}; }).filter((photo) => photo.source),canonicalDocuments:{catalog:catalogue ? {label:catalogue.label,source:catalogue.source,...(portalFeed ? {portalFeed} : {})}:null,plans:planDocuments,table:table?{label:table.label,source:table.source,price:true}:null},canonicalInformation,canonicalTour,canonicalSourceError:card.catalogueReadError || card.documentarySupplementReadError,documentarySupplementReadError:card.documentarySupplementReadError === true,city:developmentLocation(card.development),address:card.development.private_address || "",basis:"Curadoria privada autenticada · fontes do empreendimento",rows:[]};
      if (typeof globalThis.__AYPPA_MOUNT_CANONICAL_BUILDING__ !== "function") throw Error("original_building_component_unavailable");
      keepBaseRootHidden(true);
      state.pageState = {tab:"tables",originalTemplate:true};
      state.originalPageMount = globalThis.__AYPPA_MOUNT_CANONICAL_BUILDING__(host,{project,units,store:{id:"gandim",slug:"gandim",name:"GANDIN"},onClose:back});
      host.dataset.p2OriginalMounted = "true";
    }).catch(() => {
      if (!host.isConnected) return;
      const note = document.createElement("p"); note.textContent = "Não foi possível abrir a ficha privada nesta sessão.";
      const button = makePageButton("Retorno"); button.addEventListener("click",back); host.append(note,button);
    });
  }
  function renderDialog(card) {
    state.dialog?.remove(); state.dialogImageObserver?.disconnect();
    const media = mediaSets(card); state.dialogImageObserver = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries,observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.__p2LoadSigned?.(); observer.unobserve(entry.target); } }), { rootMargin:"240px" }); const dialog = document.createElement("dialog"); dialog.className = "p2-canonical-dialog"; dialog.dataset.p2Rendered = "true"; dialog.dataset.p2Development = card.development.id;
    const shell = document.createElement("div"); shell.className = "p2-canonical-dialog-shell"; const heading = document.createElement("header"); heading.className = "p2-detail-heading"; const title = document.createElement("h2"); title.textContent = card.development.display_name; const subtitle = document.createElement("p"); subtitle.textContent = `${card.developer.display_name} · ${tx(card.development.property_type,"Empreendimento")}`; const location = document.createElement("small"); location.textContent = developmentLocation(card.development) || "Localização não cadastrada"; heading.append(title,subtitle,location);
    const tabs = document.createElement("nav"); tabs.className = "p2-detail-tabs"; tabs.setAttribute("aria-label", "Detalhes do empreendimento"); const panels = new Map();
    const makePanel = (key, label) => { const panel = document.createElement("section"); panel.className = "p2-detail-panel"; panel.dataset.p2Panel = key; panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-label", label); panels.set(key,panel); return panel; };
    const gallery = makePanel("gallery", "Fotos"); const galleryHeading = document.createElement("div"); galleryHeading.className = "p2-detail-panel-heading"; const galleryTitle = document.createElement("h3"); galleryTitle.textContent = "Fotos"; const galleryCount = document.createElement("small"); galleryCount.textContent = `${media.gallery.length} imagens`; galleryHeading.append(galleryTitle,galleryCount); gallery.appendChild(galleryHeading); const galleryGrid = document.createElement("div"); galleryGrid.className = "p2-gallery-grid"; media.gallery.forEach((asset,index) => galleryGrid.appendChild(createMediaFigure(card,asset,index))); gallery.appendChild(media.gallery.length ? galleryGrid : emptyPanel("Imagens não cadastradas nesta ficha."));
    const tour = makePanel("tour", "Tour"); const tourTitle = document.createElement("h3"); tourTitle.textContent = "Tour"; tour.appendChild(tourTitle); if (media.tours.length) { media.tours.forEach((asset,index) => { const video = document.createElement("video"); video.className = "p2-tour-video"; video.controls = true; video.preload = "metadata"; video.dataset.p2AssetId = asset.id; video.setAttribute("aria-label", `${card.development.display_name} · tour ${index + 1}`); const source = document.createElement("source"); source.type = asset.mime_type; video.appendChild(source); void signedUrl(asset).then((url) => { source.src = url; video.load(); }).catch(() => {}); tour.appendChild(video); }); } else tour.appendChild(emptyPanel("Tour não cadastrado nesta ficha."));
    const plants = makePanel("plans", "Plantas"); const plantsTitle = document.createElement("h3"); plantsTitle.textContent = "Plantas"; plants.appendChild(plantsTitle); if (media.plans.length) { const plansGrid = document.createElement("div"); plansGrid.className = "p2-gallery-grid"; media.plans.forEach((asset,index) => plansGrid.appendChild(createMediaFigure(card,asset,index,"Planta"))); plants.appendChild(plansGrid); } else plants.appendChild(emptyPanel("Plantas não cadastradas nesta ficha."));
    const information = makePanel("information", "Informações"); const informationTitle = document.createElement("h3"); informationTitle.textContent = "Informações"; information.appendChild(informationTitle); const facts = document.createElement("dl"); facts.className = "p2-detail-facts"; const addFact = (label,value) => { if (!value) return; const term = document.createElement("dt"); term.textContent = label; const detail = document.createElement("dd"); detail.textContent = value; facts.append(term,detail); }; addFact("Construtora",card.developer.display_name); addFact("Tipologia",card.development.property_type); addFact("Localização",developmentLocation(card.development)); addFact("Unidades cadastradas",String(card.units.length)); information.appendChild(facts); const gaps = []; if (!card.development.property_type) gaps.push("tipologia"); if (!developmentLocation(card.development)) gaps.push("localização"); if (!media.plans.length) gaps.push("plantas"); if (!media.tours.length) gaps.push("tour"); if (!card.pdfs.length) gaps.push("PDF original"); if (gaps.length) { const gapNote = document.createElement("p"); gapNote.className = "p2-detail-gaps"; gapNote.textContent = `Dados ainda não cadastrados: ${gaps.join(", ")}.`; information.appendChild(gapNote); }
    const tables = makePanel("tables", "Tabela"); const tableTitle = document.createElement("h3"); tableTitle.textContent = "Tabela"; const tableIntro = document.createElement("p"); tableIntro.textContent = `${card.units.length} unidades cadastradas`; tables.append(tableTitle,tableIntro); const tableWrap = document.createElement("div"); tableWrap.className = "p2-detail-table-wrap"; const table = document.createElement("table"); table.className = "p2-detail-table"; const caption = document.createElement("caption"); caption.textContent = "Dados comerciais cadastrados"; const thead = document.createElement("thead"); const headRow = document.createElement("tr"); ["Unidade","Área","Preço registrado","Situação registrada"].forEach((label) => { const cell = document.createElement("th"); cell.scope = "col"; cell.textContent = label; headRow.appendChild(cell); }); thead.appendChild(headRow); const tbody = document.createElement("tbody"); [...card.units].sort((a,b) => String(a.unit_code || a.id).localeCompare(String(b.unit_code || b.id),undefined,{numeric:true})).forEach((unit) => { const rowNode = document.createElement("tr"); rowNode.dataset.p2UnitId = unit.id; const current = latestUnitCommercial(card,unit); const values = [tx(unit.unit_code,"Unidade"),unit.area_m2 === null || unit.area_m2 === undefined ? "Não cadastrada" : `${num(unit.area_m2) ?? tx(unit.area_m2)} m²`,current && current.price_amount !== null ? money(current.price_amount,current.currency_code) : "Preço não cadastrado",current?.availability_code ? ({available:"Disponível na tabela",sold:"Vendida na tabela",reserved:"Reservada na tabela"}[current.availability_code] || current.availability_code) : "Não cadastrada"]; values.forEach((value) => { const cell = document.createElement("td"); cell.textContent = value; rowNode.appendChild(cell); }); tbody.appendChild(rowNode); }); table.append(caption,thead,tbody); tableWrap.appendChild(table); tables.appendChild(tableWrap);
    const pdfHeading = document.createElement("h4"); pdfHeading.textContent = "Documentos"; tables.appendChild(pdfHeading); const pdfList = document.createElement("div"); pdfList.className = "p2-pdf-list"; sortedAssets(card,card.pdfs).forEach((asset,index) => { const button = document.createElement("button"); button.type = "button"; button.className = "p2-detail-pdf"; button.dataset.p2AssetId = asset.id; button.dataset.p2Label = displayAssetName(asset,index,"Documento"); button.textContent = `Abrir ${button.dataset.p2Label}`; button.addEventListener("click", () => void openPdf(asset,button)); pdfList.appendChild(button); }); tables.appendChild(pdfList); if (!card.pdfs.length) tables.appendChild(emptyPanel("PDF original não cadastrado nesta ficha."));
    const unitsPanel = makePanel("units", "Unidades"); const unitsTitle = document.createElement("h3"); unitsTitle.textContent = "Unidades"; const unitsIntro = document.createElement("p"); unitsIntro.textContent = "Unidades cadastradas nesta ficha"; unitsPanel.append(unitsTitle,unitsIntro); const unitGrid = document.createElement("div"); unitGrid.className = "p2-unit-card-grid"; [...card.units].sort((a,b) => String(a.unit_code || a.id).localeCompare(String(b.unit_code || b.id),undefined,{numeric:true})).forEach((unit) => { const commercial = latestUnitCommercial(card,unit); const unitCard = document.createElement("article"); unitCard.className = "p2-unit-card"; unitCard.dataset.p2UnitCardId = unit.id; const unitTitle = document.createElement("h4"); unitTitle.textContent = tx(unit.unit_code,"Unidade"); const unitFacts = document.createElement("dl"); const addUnitFact = (label,value) => { const term = document.createElement("dt"); term.textContent = label; const detail = document.createElement("dd"); detail.textContent = value; unitFacts.append(term,detail); }; addUnitFact("Situação",unitSituation(commercial)); addUnitFact("Área",unitArea(unit)); addUnitFact("Preço",unitPrice(commercial)); unitCard.append(unitTitle,unitFacts); unitGrid.appendChild(unitCard); }); unitsPanel.appendChild(card.units.length ? unitGrid : emptyPanel("Unidades não cadastradas nesta ficha."));
    const ayppaCardPanel = makePanel("ayppa-card", "AYPPA Card"); const ayppaCardTitle = document.createElement("h3"); ayppaCardTitle.textContent = "AYPPA Card"; const ayppaCard = document.createElement("article"); ayppaCard.className = "p2-ayppa-card"; ayppaCard.dataset.p2AyppaCard = "true"; const ayppaCardLabel = document.createElement("small"); ayppaCardLabel.textContent = "Ficha do empreendimento · na Curadoria"; const ayppaCardName = document.createElement("h4"); ayppaCardName.textContent = card.development.display_name; const ayppaCardFacts = document.createElement("dl"); const addAyppaFact = (label,value) => { if (!value) return; const term = document.createElement("dt"); term.textContent = label; const detail = document.createElement("dd"); detail.textContent = value; ayppaCardFacts.append(term,detail); }; addAyppaFact("Construtora",card.developer.display_name); addAyppaFact("Tipologia",tx(card.development.property_type,"Empreendimento")); addAyppaFact("Localização",developmentLocation(card.development) || "Localização não cadastrada"); addAyppaFact("Preço",price(card)); addAyppaFact("Unidades",String(card.units.length)); addAyppaFact("Empreendimentos na Curadoria",String(canonicalDevelopmentCount(card.developer))); const ayppaCardSource = document.createElement("p"); ayppaCardSource.textContent = "Derivado do snapshot canônico desta sessão."; ayppaCard.append(ayppaCardLabel,ayppaCardName,ayppaCardFacts,ayppaCardSource); ayppaCardPanel.append(ayppaCardTitle,ayppaCard);
    const tabSpecs = [{key:"gallery",label:"Fotos"},{key:"tour",label:"Tour",disabled:!media.tours.length},{key:"plans",label:"Plantas"},{key:"information",label:"Informações"},{key:"tables",label:"Tabela"},{key:"units",label:"Unidades"},{key:"ayppa-card",label:"AYPPA Card"}]; const selectTab = (key) => { tabSpecs.forEach((spec) => { const button = tabs.querySelector(`[data-p2-tab="${spec.key}"]`); const panel = panels.get(spec.key); const selected = spec.key === key; if (button) { button.setAttribute("aria-selected",String(selected)); button.tabIndex = selected ? 0 : -1; } if (panel) panel.hidden = !selected; }); }; tabSpecs.forEach((spec) => { const button = document.createElement("button"); button.type = "button"; button.dataset.p2Tab = spec.key; button.textContent = spec.label; button.disabled = Boolean(spec.disabled); button.setAttribute("aria-selected","false"); button.addEventListener("click", () => { if (!spec.disabled) selectTab(spec.key); }); tabs.appendChild(button); });
    const status = document.createElement("p"); status.className = "p2-ack-status"; status.setAttribute("aria-live","polite"); const close = document.createElement("button"); close.type = "button"; close.className = "p2-canonical-close"; close.textContent = "Fechar"; close.addEventListener("click", () => dialog.close());
    state.dialogImageObserver = state.dialogImageObserver || (typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries,observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.__p2LoadSigned?.(); observer.unobserve(entry.target); } }), { rootMargin:"240px" }));
    shell.append(heading,tabs,gallery,tour,plants,information,tables,unitsPanel,ayppaCardPanel,status,close); selectTab("gallery"); dialog.appendChild(shell); document.body.appendChild(dialog); state.dialog = dialog; dialog.addEventListener("close",() => { state.dialogImageObserver?.disconnect(); state.dialogImageObserver = null; if (state.dialog === dialog) state.dialog = null; dialog.remove(); },{once:true}); dialog.showModal(); void ack(dialog,card,status);
  }
  async function ack(dialog, card, status) {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))); const sameIds = (nodes,items,attribute) => { const ids = [...nodes].map((node) => node.dataset[attribute]); return ids.length === items.length && new Set(ids).size === items.length && items.every((item) => ids.includes(item.id)); }; const actualUnits = dialog.querySelectorAll(".p2-detail-table tbody tr[data-p2-unit-id]"); const actualImages = dialog.querySelectorAll(".p2-media-frame img[data-p2-asset-id]"); const actualPdfs = dialog.querySelectorAll(".p2-detail-pdf[data-p2-asset-id]"); const isDialog = typeof dialog.matches === "function" && dialog.matches("dialog"); const render = { visible:document.visibilityState === "visible", connected:dialog.isConnected && (!isDialog || dialog.open), cardCount:dialog.dataset?.p2Page === "true" ? document.querySelectorAll("[data-p2-page=true][data-p2-development]").length : document.querySelectorAll("[data-p2-canonical-development]").length };
    if (!render.visible || !navigator.onLine || !render.connected || [...actualUnits].some((row) => row.hidden) || (dialog.dataset?.p2Page === "true" && (state.pageState?.tab !== "tables" || developmentRouteId() !== card.development.id)) || !sameIds(actualUnits,card.units,"p2UnitId") || !sameIds(actualImages,card.images,"p2AssetId") || !sameIds(actualPdfs,card.pdfs,"p2AssetId")) { status.textContent = "Confirmação da ficha indisponível no momento."; return; }
    try { const input = evidence(card,render); const inputHash = await hash(input); const response = await fetch(`${state.config.url}/rest/v1/rpc/ayppa_curadoria_consumer_ack`, { method:"POST", headers:headers(state.token,{"Content-Type":"application/json"}), body:JSON.stringify({p_consumer_id:"portal",p_route:path(),p_owner_id:state.ownerId,p_input_hash:inputHash,p_provenance:{schemaVersion:"curadoria-consumer-ack-v2",source:"supabase_rls",sourceKind:SOURCE_KIND,sourceSystem:SOURCE_SYSTEM,sourceSha256:SOURCE_SHA256,ownerId:state.ownerId,developerId:DEVELOPER_ID,developmentIds:state.canonical.developments.map((item) => item.id),latestNativeEventId:state.snapshot.nativeEvent.id,latestSourceRevision:state.snapshot.nativeEvent.source_revision,route:path()},p_evidence:input}),cache:"no-store" }); if (!response.ok) throw Error("ack_rpc_unavailable"); status.textContent = "Ficha confirmada nesta sessão."; } catch { status.textContent = "Confirmação pendente; os dados continuam protegidos."; }
  }

  function stopRealtime() { if (!state.realtime) return; try { state.realtime.socket.close(); } catch {} if (state.realtime.heartbeat) clearInterval(state.realtime.heartbeat); if (state.realtime.timer) clearTimeout(state.realtime.timer); document.removeEventListener("visibilitychange",state.realtime.visibility); state.realtime = null; }
  function startRealtime() { stopRealtime(); if (!state.route || !state.config || !state.token || !state.ownerId || !globalThis.WebSocket) return; const url = new URL(`${state.config.url.replace(/^http/,"ws")}/realtime/v1/websocket`); url.searchParams.set("apikey",state.config.key); url.searchParams.set("vsn","1.0.0"); const socket = new WebSocket(url.toString()); const connection = {socket,heartbeat:null,timer:null,visibility:null}; state.realtime = connection; let ref=0; const reload = () => { if (connection.timer || document.hidden || !navigator.onLine) return; connection.timer=setTimeout(() => { connection.timer=null; void loadOwnerData(); },160); }; socket.addEventListener("open",() => { socket.send(JSON.stringify({topic:`realtime:ayppa-curadoria-owner-${state.ownerId}`,event:"phx_join",payload:{config:{broadcast:{self:false},presence:{key:""},postgres_changes:[...TABLES,NATIVE_TABLE].map((table) => ({event:"*",schema:"public",table,filter:`owner_id=eq.${state.ownerId}`}))},access_token:state.token},ref:String(++ref)})); connection.heartbeat=setInterval(() => { if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({topic:"phoenix",event:"heartbeat",payload:{},ref:String(++ref)})); },25000); }); socket.addEventListener("message",(event) => { try { if (JSON.parse(event.data).event === "postgres_changes") reload(); } catch {} }); connection.visibility=() => { if (document.hidden) socket.close(); else if (state.route && state.canonical) startRealtime(); }; document.addEventListener("visibilitychange",connection.visibility); }
  function setupInvalidation() { if (state.invalidationCleanup) return; let timer=null; const seen=new Set(); const accept=(value) => { if (!value || typeof value !== "object" || value.schemaVersion !== "curadoria-read-invalidation-v1" || value.ownerId !== state.ownerId || !UUID.test(String(value.draftId || "")) || !SHA256.test(String(value.applicationPayloadSha256 || "")) || !Number.isFinite(Date.parse(value.appliedAt || ""))) return; const key=`${value.draftId}:${value.applicationPayloadSha256}:${value.appliedAt}`; if (seen.has(key)) return; seen.add(key); if (timer || document.hidden || !navigator.onLine) return; timer=setTimeout(() => { timer=null; void loadOwnerData(); },120); }; const local=(event) => accept(event.detail); window.addEventListener(INVALIDATION_EVENT,local); let channel=null; try { if (typeof BroadcastChannel !== "undefined") { channel=new BroadcastChannel(INVALIDATION_CHANNEL); channel.onmessage=(event) => accept(event.data); } } catch {} state.invalidationCleanup=() => { window.removeEventListener(INVALIDATION_EVENT,local); if (channel) { channel.onmessage=null; channel.close(); } if (timer) clearTimeout(timer); seen.clear(); state.invalidationCleanup=null; }; }

  const PENDING_STORAGE_KEY="ayppa:curadoria-owner-pending-v1"; const RETURN_STORAGE_KEY="ayppa:curadoria-owner-return-v1"; const PENDING_TTL_MS=180000; const HEX32=/^[0-9a-f]{32}$/; const HEX64=/^[0-9a-f]{64}$/; const JWT=/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
  function randomHex(byteLength) { const bytes=new Uint8Array(byteLength); crypto.getRandomValues(bytes); return [...bytes].map((byte) => byte.toString(16).padStart(2,"0")).join(""); }
  function consumerContext() { const origin=window.location.origin; const route=path(); return new Set(["https://ayppa-portal-novo.vercel.app", "https://ayppa-portal-novo-git-preview-40bd2a-gilsonsilveiraduarte-9309.vercel.app"]).has(origin) && (ROUTES.has(route) || isDevelopmentRoute()) ? {origin,route:ROUTES.has(route) ? route : PORTFOLIO_ROUTE} : null; }
  async function sha256Text(value) { const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)); return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2,"0")).join(""); }
  function removePending() { try { sessionStorage.removeItem(PENDING_STORAGE_KEY); } catch {} }
  function clearCallbackQuery() { const clean=new URL(window.location.href); clean.searchParams.delete("ayppaOwnerCode"); clean.searchParams.delete("ayppaOwnerState"); window.history.replaceState(window.history.state,"",`${clean.pathname}${clean.search}${clean.hash}`); }
  function decodeJwtPayload(token) { try { const encoded=token.split(".")[1]; const base64=encoded.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(encoded.length/4)*4,"="); return JSON.parse(atob(base64)); } catch { return null; } }
  function validSessionResponse(value,pending) { if (!value || typeof value !== "object" || Array.isArray(value)) return null; const result=value; const token=result.accessToken; const expiresAt=result.expiresAt; if (Object.keys(result).length !== 5 || result.status !== "session" || result.nonce !== pending.nonce || result.ownerId !== OWNER_ID || typeof token !== "string" || !JWT.test(token) || typeof expiresAt !== "number" || !Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now()/1000)+5) return null; const payload=decodeJwtPayload(token); if (!payload || payload.sub !== OWNER_ID || payload.exp !== expiresAt) return null; return {token,expiresAt}; }
  function ownerAccessFailure(message = OWNER_ACCESS_ERROR) { state.token=null; state.expiresAt=0; state.ownerId=null; state.snapshot=null; state.canonical=null; setOwnerAccessFeedback(message); return false; }
  async function exchangeOwnerCallback() { const query=new URLSearchParams(window.location.search); const codes=query.getAll("ayppaOwnerCode"); const states=query.getAll("ayppaOwnerState"); if (!codes.length && !states.length) return false; try { clearCallbackQuery(); } catch { removePending(); return ownerAccessFailure(); } if (codes.length !== 1 || states.length !== 1 || !HEX64.test(codes[0]) || !HEX32.test(states[0])) { removePending(); return ownerAccessFailure(); } const context=consumerContext(); if (!context) { removePending(); return ownerAccessFailure(); } let pending=null; try { const raw=sessionStorage.getItem(PENDING_STORAGE_KEY); const parsed=raw ? JSON.parse(raw) : null; const keys=parsed && typeof parsed === "object" && !Array.isArray(parsed) ? Object.keys(parsed).sort().join(",") : ""; if (keys !== "codeVerifier,createdAt,nonce,origin,route" || parsed.origin !== context.origin || parsed.route !== context.route || parsed.nonce !== states[0] || !HEX32.test(parsed.nonce) || !HEX64.test(parsed.codeVerifier) || !Number.isSafeInteger(parsed.createdAt) || parsed.createdAt > Date.now() || Date.now()-parsed.createdAt > PENDING_TTL_MS) throw Error("owner_pending_invalid"); pending=parsed; sessionStorage.removeItem(PENDING_STORAGE_KEY); } catch { removePending(); return ownerAccessFailure(); } try { const response=await fetch(`${ADM_ORIGIN}${BRIDGE_ENDPOINT}`,{method:"POST",credentials:"omit",redirect:"error",cache:"no-store",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({operation:"exchange",consumerOrigin:pending.origin,route:pending.route,nonce:pending.nonce,code:codes[0],codeVerifier:pending.codeVerifier})}); const result=await response.json().catch(() => null); const session=validSessionResponse(result,pending); if (!response.ok || !session || !state.config || !state.route) throw Error("owner_session_exchange_rejected"); const ownerId=await ownerFromToken(session.token); if (ownerId !== OWNER_ID || !state.route) throw Error("owner_session_owner_rejected"); state.token=session.token; state.expiresAt=session.expiresAt*1000; state.ownerId=ownerId; state.ownerAccessFeedback=null; const returnPath=sessionStorage.getItem(RETURN_STORAGE_KEY); sessionStorage.removeItem(RETURN_STORAGE_KEY); if (returnPath && DEVELOPMENT_ROUTE_RE.test(returnPath)) { try { const parsed=new URL(returnPath,window.location.origin); const id=decodeURIComponent(parsed.pathname.split("/").pop() || ""); if (parsed.origin===window.location.origin && parsed.pathname.match(DEVELOPMENT_ROUTE_RE) && UUID.test(id)) history.replaceState(history.state,"",parsed.pathname); } catch {} } return true; } catch { return ownerAccessFailure(); } }
  async function ensureOwnerCallback() { if (state.callbackHandled) return; if (!state.callbackPromise) state.callbackPromise=Promise.resolve().then(() => exchangeOwnerCallback()).finally(() => { state.callbackHandled=true; state.callbackPromise=null; }); await state.callbackPromise; }
  async function requestOwnerAccess(automatic = false) { if (!state.route) return Promise.reject(Error("consumer_route_required")); const context=consumerContext(); if (!context) return Promise.reject(Error("consumer_origin_or_route_rejected")); if (state.redirectPromise) return state.redirectPromise; if (isDevelopmentRoute()) sessionStorage.setItem(RETURN_STORAGE_KEY,path()); else sessionStorage.removeItem(RETURN_STORAGE_KEY); state.redirectPromise=(async () => { const requestNonce=randomHex(16); const codeVerifier=randomHex(32); const codeChallenge=await sha256Text(codeVerifier); sessionStorage.setItem(PENDING_STORAGE_KEY,JSON.stringify({nonce:requestNonce,codeVerifier,origin:context.origin,route:context.route,createdAt:Date.now()})); const destination=new URL("/painel-unico/",ADM_ORIGIN); destination.searchParams.set("curadoriaBridgeMode","redirect"); destination.searchParams.set("curadoriaConsumerOrigin",context.origin); destination.searchParams.set("curadoriaConsumerRoute",context.route); destination.searchParams.set("curadoriaConsumerNonce",requestNonce); destination.searchParams.set("curadoriaCodeChallenge",codeChallenge); (automatic ? window.location.replace : window.location.assign).call(window.location, destination.toString()); return await new Promise(() => {}); })(); state.redirectPromise.catch(() => { state.redirectPromise=null; }); return state.redirectPromise; }
  function ownerSessionReady() {
    return state.ownerId === OWNER_ID && typeof state.token === "string" && JWT.test(state.token) && state.expiresAt > Date.now() + 5000;
  }
  function connectOwnerSessionAutomatically() {
    // Reuse the existing authenticated top-level SSO. Never persist a JWT or
    // infer a session from a flag, cached card, URL, or filename.
    if (!state.route || !state.config || ownerSessionReady() || state.redirectPromise || state.ownerAccessFeedback) return false;
    const context = consumerContext();
    if (!context) return false;
    try {
      const raw = sessionStorage.getItem(PENDING_STORAGE_KEY);
      if (raw) {
        let pending = null;
        try { pending = JSON.parse(raw); } catch {}
        const age = pending && Number.isSafeInteger(pending.createdAt) ? Date.now() - pending.createdAt : -1;
        if (pending && pending.origin === context.origin && pending.route === context.route && HEX32.test(String(pending.nonce || "")) && HEX64.test(String(pending.codeVerifier || "")) && age >= 0 && age <= PENDING_TTL_MS) {
          // A cancelled/back navigation must not become a redirect loop.
          setOwnerAccessFeedback("A conexão não foi concluída. Use o perfil para reconectar.");
          return false;
        }
        removePending();
      }
      void requestOwnerAccess(true).catch(() => ownerAccessFailure());
      return true;
    } catch {
      ownerAccessFailure();
      return false;
    }
  }
  function installBridge() {
    if (state.bridgeInstalled) return;
    state.bridgeInstalled=true;
    globalThis.__AYPPA_CURADORIA_CONSUMER__={requestOwnerAccess};
    document.addEventListener("click", (event) => {
      const profile = event.target instanceof Element ? event.target.closest('button.cv-header-icon[aria-label="Perfil visitante"]') : null;
      if (!profile || !targetRoute() || (state.ownerId === OWNER_ID && state.expiresAt > Date.now() + 5000)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      void requestOwnerAccess().catch(() => { profile.title = "Conexão owner indisponível nesta sessão."; setOwnerAccessFeedback(OWNER_ACCESS_ERROR); });
    }, true);
  }
  function loadOwnerData() { if (!state.route || state.loading || !state.config) return Promise.resolve(); if (!ownerSessionReady()) { state.snapshot=null; state.canonical=null; connectOwnerSessionAutomatically(); scheduleDom(); return Promise.resolve(); } state.loading=true; state.controller?.abort(); state.controller=new AbortController(); return loadCanonical(state.controller.signal).then(() => { state.dataRevision += 1; state.ownerAccessFeedback=null; setupInvalidation(); scheduleDom(); startRealtime(); }).catch(() => { const ownerSession = state.ownerId === OWNER_ID && state.expiresAt > Date.now() + 5000; state.snapshot=null; state.canonical=null; if (ownerSession && !state.ownerAccessFeedback) state.ownerAccessFeedback=OWNER_ACCESS_ERROR; scheduleDom(); }).finally(() => { state.loading=false; }); }
  function disposeRoute() { state.controller?.abort(); stopRealtime(); state.invalidationCleanup?.(); state.dialog?.remove(); removeDevelopmentPage(); if (state.frame) cancelAnimationFrame(state.frame); state.observer?.disconnect(); for (const node of document.querySelectorAll("[data-p2-canonical-development],[data-p2-private-entry],[data-p2-owner-access]")) node.remove(); state.route=false; state.snapshot=null; state.canonical=null; state.token=null; state.expiresAt=0; state.ownerId=null; state.ownerAccessFeedback=null; state.controller=null; state.dataRevision=0; state.frame=0; state.callbackHandled=false; state.callbackPromise=null; state.redirectPromise=null; }
  async function syncRoute() {
    const next = targetRoute();
    if (!next) { if (state.route) disposeRoute(); return; }
    if (!state.route) {
      state.route = true;
      installStyles(); installBridge();
      state.observer = new MutationObserver(() => { if (!state.mutating) scheduleDom(); });
      if (document.body) state.observer.observe(document.body, {childList:true, subtree:true});
    }
    scheduleDom();
    await ensureConfig();
    if (!state.route || !targetRoute()) return;
    if (state.config && !state.callbackHandled) await ensureOwnerCallback();
    if (!state.route) return;
    if (!state.config) {
      setOwnerAccessFeedback(CONFIG_ACCESS_ERROR);
      return;
    }
    if (!ownerSessionReady()) {
      state.snapshot = null; state.canonical = null;
      connectOwnerSessionAutomatically();
      scheduleDom();
      return;
    }
    if (!state.canonical && !state.loading) void loadOwnerData();
  }
  function installHistory() { if (state.historyInstalled) return; state.historyInstalled=true; for (const method of ["pushState","replaceState"]) { const original=history[method]; history[method]=function(...args) { const result=original.apply(this,args); window.dispatchEvent(new Event("ayppa:route-change")); return result; }; } ["popstate","hashchange","ayppa:route-change","pageshow","focus"].forEach((event) => window.addEventListener(event,() => void syncRoute())); }
  function installStyles() { if (document.getElementById("p2-canonical-gandim-style")) return; const style=document.createElement("style"); style.id="p2-canonical-gandim-style"; style.textContent=`.p2-owner-access{display:grid;gap:3px;max-width:100%;margin:11px 0 0;padding:8px 10px;border:1px solid rgba(201,168,106,.35);border-left:3px solid #c9a86a;background:rgba(10,25,49,.72);color:#e8dcc6;font-size:11px;line-height:1.4;overflow-wrap:anywhere}.p2-owner-access strong{color:#d4af37;font-size:11px;letter-spacing:.04em}.p2-owner-access span{color:#d8cba9}.p2-private-entry{margin:16px 0;padding:12px;border:1px solid rgba(201,168,106,.35);color:#d8cba9;text-align:center}.p2-private-entry button{border:1px solid #c9a86a;background:#0a0c10;color:#e8d5b5;padding:9px 14px;cursor:pointer}.p2-private-entry small{display:block;margin-top:7px;font-size:11px}.p2-canonical-dialog{position:fixed;inset:0;margin:auto;width:min(92vw,980px);max-width:calc(100vw - 32px);height:min(84vh,calc(100vh - 32px));max-height:calc(100vh - 32px);box-sizing:border-box;border:1px solid #c9a86a;background:#0a0c10;color:#f5f1eb;padding:0}.p2-canonical-dialog::backdrop{background:rgba(0,0,0,.82)}.p2-canonical-dialog-shell{box-sizing:border-box;height:100%;max-height:none;padding:24px;overflow:auto}.p2-canonical-dialog h2{color:#d4af37;margin:0 0 10px}.p2-private-disclosure,.p2-private-provenance{color:#d8cba9;font-size:12px;line-height:1.5}.p2-private-section{border-top:1px solid rgba(201,168,106,.3);margin-top:18px;padding-top:14px}.p2-private-section h3{color:#d4af37;font-size:14px;margin:0 0 9px}.p2-private-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:7px;list-style:none;padding:0;margin:0}.p2-private-list li{border:1px solid rgba(201,168,106,.25);padding:8px;color:#eee9dd;font-size:11px}.p2-private-photo{display:flex;align-items:center;gap:8px;border:0;background:transparent;color:#eee9dd;text-align:left;padding:0;cursor:pointer;font:inherit;width:100%}.p2-private-photo img{width:74px;height:54px;object-fit:cover;background:#17191f;border:1px solid rgba(201,168,106,.35)}.p2-private-pdf{border:0;background:transparent;color:#eee9dd;text-align:left;padding:0;cursor:pointer;font:inherit}.p2-ack-status{font-size:11px;color:#b8af9e}.p2-canonical-close{margin-top:18px;border:1px solid #c9a86a;background:transparent;color:#e8d5b5;padding:8px 14px;cursor:pointer}`; document.head.appendChild(style); }
  function installCanonicalCardLayoutStyles() {}
  function installPresentationStyles() {
    if (document.getElementById("p2-canonical-presentational-style")) return;
    const style = document.createElement("style"); style.id = "p2-canonical-presentational-style"; style.textContent = `
      .p2-image-loading[hidden]{display:none!important}
      .p2-canonical-dialog{width:min(96vw,1180px);height:min(90vh,900px);max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);border:1px solid #c9a86a;background:#0a0c10;color:#f5f1eb;padding:0}
      .p2-canonical-dialog::backdrop{background:rgba(0,0,0,.82)}
      .p2-canonical-dialog-shell{height:100%;box-sizing:border-box;overflow:auto;padding:26px}
      .p2-detail-heading{border-bottom:1px solid rgba(201,168,106,.3);padding-bottom:16px}.p2-detail-heading h2{margin:0;color:#d4af37;font-size:clamp(23px,3vw,34px);line-height:1.1}.p2-detail-heading p{margin:7px 0 2px;color:#e8dcc6;font-size:13px}.p2-detail-heading small{color:#b8af9e;font-size:11px}
      .p2-detail-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:16px 0;border-bottom:1px solid rgba(201,168,106,.28);padding-bottom:10px}.p2-detail-tabs button{border:1px solid rgba(201,168,106,.55);background:#0a1931;color:#e8dcc6;padding:9px 13px;cursor:pointer;font:600 11px/1.2 Arial,sans-serif;letter-spacing:.04em}.p2-detail-tabs button[aria-selected=true]{background:linear-gradient(110deg,#f1dfa9,#d4b774 38%,#a98240 68%,#ead69d);color:#10263f;border-color:#f0d89b}.p2-detail-tabs button:disabled{cursor:not-allowed;opacity:.48}
      .p2-detail-panel[hidden]{display:none}.p2-detail-panel{min-height:250px}.p2-detail-panel h3{margin:0;color:#d4af37;font-size:16px}.p2-detail-panel>p{color:#d8cba9;font-size:12px;line-height:1.5}.p2-detail-panel-heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.p2-detail-panel-heading small{color:#b8af9e;font-size:11px}.p2-detail-empty{border:1px dashed rgba(201,168,106,.4);padding:22px;color:#b8af9e;text-align:center}.p2-detail-gaps{border-left:2px solid #c9a86a;margin-top:22px;padding:9px 12px;background:rgba(10,25,49,.8);color:#d8cba9}
      .p2-gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}.p2-media-figure{margin:0;min-width:0;border:1px solid rgba(201,168,106,.3);background:#0a1931;overflow:hidden}.p2-media-frame{position:relative;display:grid;place-items:center;aspect-ratio:16/10;min-width:0;min-height:0;overflow:hidden;background:#09111f}.p2-media-frame img{position:absolute;inset:0;display:block;width:100%;height:100%;min-width:0;min-height:0;object-fit:cover;opacity:0;transition:opacity .18s ease}.p2-media-frame img.is-loaded{opacity:1}.p2-image-loading{position:absolute;inset:0;display:grid;place-items:center;padding:12px;color:#b8af9e;text-align:center;font-size:11px}.p2-media-figure figcaption{padding:8px 9px;color:#e8dcc6;font-size:11px;line-height:1.35;overflow-wrap:anywhere}
      .p2-tour-video{display:block;width:100%;max-height:560px;background:#05080d;border:1px solid rgba(201,168,106,.3)}
      .p2-detail-facts{display:grid;grid-template-columns:minmax(130px,180px) minmax(0,1fr);margin:14px 0;border-top:1px solid rgba(201,168,106,.25)}.p2-detail-facts dt,.p2-detail-facts dd{margin:0;padding:11px 10px;border-bottom:1px solid rgba(201,168,106,.2);font-size:12px}.p2-detail-facts dt{color:#b8af9e}.p2-detail-facts dd{color:#f5f1eb}
      .p2-detail-table-wrap{overflow:auto;border:1px solid rgba(201,168,106,.3);background:#0a1931}.p2-detail-table{width:100%;border-collapse:collapse;min-width:520px}.p2-detail-table caption{text-align:left;padding:12px;color:#d8cba9;font-size:11px}.p2-detail-table th,.p2-detail-table td{padding:9px 10px;border-top:1px solid rgba(201,168,106,.2);text-align:left;font-size:11px;white-space:nowrap}.p2-detail-table th{color:#d4af37;font-weight:700}.p2-detail-table td{color:#e8dcc6}.p2-detail-table tr:nth-child(even){background:rgba(10,12,16,.3)}.p2-detail-panel h4{margin:22px 0 10px;color:#d4af37;font-size:14px}.p2-pdf-list{display:flex;flex-wrap:wrap;gap:8px}.p2-detail-pdf{border:1px solid rgba(201,168,106,.55);background:#0a1931;color:#e8dcc6;padding:10px 12px;cursor:pointer;text-align:left;font:500 11px/1.3 Arial,sans-serif}.p2-detail-pdf:hover,.p2-detail-pdf:focus-visible{border-color:#f0d89b;color:#fff4d1}.p2-ack-status{margin:20px 0 0;color:#8f897c;font-size:10px;line-height:1.4}.p2-canonical-close{margin-top:13px;border:1px solid #c9a86a;background:transparent;color:#e8d5b5;padding:8px 14px;cursor:pointer}
      @media (max-width:700px){.p2-owner-access{font-size:10px;padding:7px 8px}.p2-canonical-dialog-shell{padding:17px}.p2-detail-tabs{gap:5px}.p2-detail-tabs button{flex:1 1 auto;padding:9px 8px}.p2-gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.p2-media-figure figcaption{font-size:10px}.p2-detail-facts{grid-template-columns:1fr}.p2-detail-facts dt{padding-bottom:3px;border-bottom:0}.p2-detail-facts dd{padding-top:3px}}
    `;
    style.textContent += `.p2-unit-card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.p2-unit-card{border:1px solid rgba(201,168,106,.3);background:#0a1931;padding:12px;min-width:0}.p2-unit-card h4,.p2-ayppa-card h4{margin:0 0 10px;color:#d4af37;font-size:14px;overflow-wrap:anywhere}.p2-unit-card dl,.p2-ayppa-card dl{display:grid;grid-template-columns:minmax(72px,auto) minmax(0,1fr);gap:5px 9px;margin:0}.p2-unit-card dt,.p2-unit-card dd,.p2-ayppa-card dt,.p2-ayppa-card dd{margin:0;font-size:11px;line-height:1.35;overflow-wrap:anywhere}.p2-unit-card dt,.p2-ayppa-card dt{color:#b8af9e}.p2-unit-card dd,.p2-ayppa-card dd{color:#f5f1eb}.p2-ayppa-card{border:1px solid rgba(201,168,106,.4);background:linear-gradient(145deg,#0a1931,#0a0c10);padding:18px;max-width:680px}.p2-ayppa-card>small{display:block;color:#d8cba9;font-size:10px;letter-spacing:.04em;text-transform:uppercase}.p2-ayppa-card>p{margin:16px 0 0;color:#8f897c;font-size:11px;line-height:1.45}`;
    document.head.appendChild(style);
  }
  function installDevelopmentPageStyles() {
    if (document.getElementById("p2-monaco-page-style")) return;
    const style = document.createElement("style");
    style.id = "p2-monaco-page-style";
    const cloneRules = (rules) => {
      let output = "";
      for (const rule of rules) {
        if (rule.selectorText?.includes("data-building-view")) {
          const selector = rule.selectorText.replace(/\[data-building-view=(?:"villa-maiorca"|'villa-maiorca'|villa-maiorca)\]/g,'[data-canonical-building-template="maiorca"]');
          if (selector !== rule.selectorText) output += `${selector}{${rule.style.cssText}}`;
        } else if (rule.cssRules) {
          const children = cloneRules(rule.cssRules);
          if (children) output += `${rule.cssText.slice(0,rule.cssText.indexOf("{"))}{${children}}`;
        }
      }
      return output;
    };
    style.textContent = [...document.styleSheets].map((sheet) => { try { return cloneRules(sheet.cssRules); } catch { return ""; } }).join("\n");
    document.head.append(style);
  }
  async function boot() { installHistory(); installBridge(); await syncRoute(); installPresentationStyles(); installCanonicalCardLayoutStyles(); installDevelopmentPageStyles(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",() => void boot(),{once:true}); else void boot();
})();
