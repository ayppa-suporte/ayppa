// src/construction-live.mjs
import { getSharedClient, connection } from "./ayppa-broker-network-connection-v1.js";

// src/construction-feed.mjs
var OWNER_EMAIL = "adm@ayppa.com";
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var text = (v, max = 180) => typeof v === "string" ? v.trim().slice(0, max) : null;
function safePhoto(value) {
  if (typeof value !== "string") return null;
  if (/^\/assets\/[A-Za-z0-9_./-]+$/.test(value) && !value.includes("..")) return value;
  try {
    const u = new URL(value);
    return u.protocol === "https:" && !u.username && !u.password && !u.port ? u.href : null;
  } catch {
    return null;
  }
}
function publicRecord(row) {
  if (!row || typeof row.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(row.id) || !text(row.title) || !text(row.property_type)) throw Error("public_contract");
  if (row.property_type !== "obra") throw Error("non_construction_record");
  return Object.freeze({ key: `published:${row.id}`, id: row.id, kind: "published", title: text(row.title), developer: text(row.developer_name), city: text(row.city), state: text(row.state), photo: (Array.isArray(row.photo_urls) ? row.photo_urls : []).map(safePhoto).find(Boolean) || null, createdAt: null, progress: null, workers: null, viewers: null, video: null });
}
function draftRecord(row) {
  if (!row || !UUID.test(row.id || "") || !row.data || typeof row.data !== "object" || row.data.recordKind !== "obra") throw Error("private_contract");
  return Object.freeze({ key: `draft:${row.id}`, id: row.id, kind: "draft", title: text(row.data.development) || text(row.data.developer) || "\u2014", developer: text(row.data.developer), unit: text(row.data.unit), block: text(row.data.block), city: null, state: null, photo: null, createdAt: text(row.created_at, 40), progress: null, workers: null, viewers: null, video: null });
}
function createConstructionFeed({ getClient, fetchImpl = globalThis.fetch, visible = () => !globalThis.document || document.visibilityState === "visible", setTimer = setInterval, clearTimer = clearInterval, events = globalThis.window, documentEvents = globalThis.document } = {}) {
  const listeners = /* @__PURE__ */ new Set();
  let snapshot = Object.freeze({ status: "loading", records: [], privateUnavailable: false, hasMore: false, realSeen: false, loadedAt: null });
  let active = false, timer = null, client = null, authSubscription = null, controller = null, generation = 0, busy = null, pages = 1, ownerId = null;
  const emit = (patch) => {
    snapshot = Object.freeze({ ...snapshot, ...patch });
    listeners.forEach((fn) => fn());
  };
  const clearPrivate = () => {
    ownerId = null;
    emit({ records: snapshot.records.filter((r) => r.kind === "published"), privateUnavailable: false });
  };
  async function readPublic(signal) {
    const records = [];
    let more = false;
    for (let page = 0; page < pages; page++) {
      const response = await fetchImpl(`/api/public-listings?kind=obra&limit=50&offset=${page * 50}`, { method: "GET", cache: "no-store", credentials: "omit", redirect: "error", headers: { Accept: "application/json" }, signal });
      if (!response.ok) throw Error("public_unavailable");
      const body = await response.json();
      if (body?.source !== "supabase_public_catalog" || !Array.isArray(body.records) || body.records.length > 50 || body.limit !== 50 || body.offset !== page * 50 || body.nextOffset !== null && body.nextOffset !== (page + 1) * 50) throw Error("public_contract");
      records.push(...body.records.map(publicRecord));
      more = body.nextOffset !== null;
      if (!more) break;
    }
    if (new Set(records.map((r) => r.key)).size !== records.length) throw Error("public_duplicates");
    return { records, more };
  }
  async function readPrivate(signal) {
    if (!getClient) return { records: [], more: false, owner: null };
    client = client || await getClient();
    const sessionResult = await client.auth.getSession(), session = sessionResult.data?.session;
    if (!session?.access_token || !UUID.test(session.user?.id || "") || session.user?.email?.trim().toLowerCase() !== OWNER_EMAIL) return { records: [], more: false, owner: null };
    const userResult = await client.auth.getUser();
    if (userResult.error || userResult.data?.user?.id !== session.user.id || userResult.data.user.email?.trim().toLowerCase() !== OWNER_EMAIL) return { records: [], more: false, owner: null };
    const id = session.user.id, records = [];
    let more = false;
    for (let page = 0; page < pages; page++) {
      const response = await fetchImpl(`/api/private-curation?view=drafts&kind=obra&limit=10&offset=${page * 10}`, { method: "GET", cache: "no-store", credentials: "same-origin", redirect: "error", headers: { Accept: "application/json", Authorization: `Bearer ${session.access_token}` }, signal });
      if (!response.ok) throw Error("owner_source_unavailable");
      const body = await response.json();
      if (body?.view !== "drafts" || !Array.isArray(body.records) || body.records.length > 10 || body.limit !== 10 || body.offset !== page * 10 || body.nextOffset !== null && body.nextOffset !== (page + 1) * 10) throw Error("private_contract");
      records.push(...body.records.map(draftRecord));
      more = body.nextOffset !== null;
      if (!more) break;
    }
    const developers = /* @__PURE__ */ new Map();
    let canonicalMore = false;
    for (let page = 0; page < pages; page++) {
      const res = await client.from("ayppa_curated_developers").select("id,owner_id,display_name").eq("owner_id", id).order("id").range(page * 50, page * 50 + 49).limit(50).abortSignal(signal);
      if (res.error || !Array.isArray(res.data) || res.data.length > 50) throw Error("owner_source_unavailable");
      for (const row of res.data) {
        if (!UUID.test(row.id || "") || row.owner_id !== id || !text(row.display_name)) throw Error("owner_contract");
        developers.set(row.id, text(row.display_name));
      }
      if (res.data.length < 50) break;
    }
    for (let page = 0; page < pages; page++) {
      const res = await client.from("ayppa_curated_developments").select("id,owner_id,developer_id,display_name,city,state_code,created_at").eq("owner_id", id).order("id").range(page * 50, page * 50 + 49).limit(50).abortSignal(signal);
      if (res.error || !Array.isArray(res.data) || res.data.length > 50) throw Error("owner_source_unavailable");
      for (const row of res.data) {
        if (!UUID.test(row.id || "") || row.owner_id !== id || !text(row.display_name)) throw Error("owner_contract");
        records.push(Object.freeze({ key: `canonical:${row.id}`, id: row.id, kind: "canonical", title: text(row.display_name), developer: developers.get(row.developer_id) || null, city: text(row.city), state: text(row.state_code), photo: null, createdAt: text(row.created_at, 40), progress: null, workers: null, viewers: null, video: null }));
      }
      canonicalMore = res.data.length === 50;
      if (!canonicalMore) break;
    }
    const finalSession = (await client.auth.getSession()).data?.session;
    if (finalSession?.user?.id !== id || finalSession?.access_token !== session.access_token) return { records: [], more: false, owner: null };
    if (new Set(records.map((r) => r.key)).size !== records.length) throw Error("owner_duplicates");
    return { records, more: more || canonicalMore, owner: id };
  }
  async function refresh({ more = false } = {}) {
    if (!active || !visible()) return snapshot;
    if (busy) return busy;
    if (more) pages = Math.min(40, pages + 1);
    const run = ++generation;
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal;
    busy = (async () => {
      const [pub, priv] = await Promise.allSettled([readPublic(signal), readPrivate(signal)]);
      if (!active || run !== generation) return snapshot;
      const published = pub.status === "fulfilled" ? pub.value.records : [];
      const privateRows = priv.status === "fulfilled" ? priv.value.records : [];
      ownerId = priv.status === "fulfilled" ? priv.value.owner : null;
      const records = [...privateRows, ...published];
      emit({ status: pub.status === "fulfilled" ? "ready" : "unavailable", records, privateUnavailable: priv.status === "rejected", hasMore: pub.status === "fulfilled" && pub.value.more || priv.status === "fulfilled" && priv.value.more, realSeen: snapshot.realSeen || records.length > 0, loadedAt: (/* @__PURE__ */ new Date()).toISOString() });
      return snapshot;
    })().finally(() => {
      if (run === generation) busy = null;
    });
    return busy;
  }
  const onVisible = () => {
    if (visible()) void refresh();
  };
  const onAuth = () => {
    ++generation;
    controller?.abort();
    busy = null;
    clearPrivate();
    setTimeout(() => {
      if (active) void refresh();
    }, 0);
  };
  function start() {
    active = true;
    pages = 1;
    emit({ status: "loading", records: [], hasMore: false, loadedAt: null });
    events?.addEventListener?.("focus", onVisible);
    documentEvents?.addEventListener?.("visibilitychange", onVisible);
    timer = setTimer(onVisible, 3e4);
    if (getClient) void getClient().then((c) => {
      if (!active) return;
      client = c;
      authSubscription = c.auth.onAuthStateChange(onAuth).data?.subscription;
    }).catch(() => {
    });
    void refresh();
  }
  function stop() {
    active = false;
    ++generation;
    controller?.abort();
    busy = null;
    clearTimer(timer);
    timer = null;
    authSubscription?.unsubscribe();
    authSubscription = null;
    events?.removeEventListener?.("focus", onVisible);
    documentEvents?.removeEventListener?.("visibilitychange", onVisible);
    client = null;
    ownerId = null;
    emit({ status: "loading", records: [], hasMore: false, privateUnavailable: false, loadedAt: null });
  }
  return Object.freeze({ getSnapshot: () => snapshot, subscribe(fn) {
    listeners.add(fn);
    if (!active) start();
    return () => {
      listeners.delete(fn);
      if (!listeners.size) stop();
    };
  }, refresh, getState: () => ({ active, ownerId, pages }) });
}

// src/construction-gallery.mjs
var KEYS = ["works", "progress", "plans", "choose", "plansNote", "noPlans", "catalog", "openCatalog", "information", "informationNote", "closeCatalog", "backInformation", "backWorks", "closePlans"];
var COPY = {
  "pt-BR": ["OBRAS", "Andamento da obra", "Plantas", "Escolha o conte\xFAdo do empreendimento", "Plantas e arquivos j\xE1 vinculados a este empreendimento.", "Planta espec\xEDfica ainda n\xE3o vinculada.", "Cat\xE1logo", "Abrir cat\xE1logo", "Informa\xE7\xF5es", "Escolha um assunto para abrir a leitura.", "Fechar leitor do cat\xE1logo", "Voltar a Informa\xE7\xF5es", "Voltar a OBRAS", "Fechar plantas"],
  "en-US": ["WORKS", "Construction progress", "Floor plans", "Choose the development content", "Floor plans and files already linked to this development.", "No specific floor plan linked yet.", "Catalog", "Open catalog", "Information", "Choose a topic to read.", "Close catalog reader", "Back to Information", "Back to WORKS", "Close floor plans"],
  "es-ES": ["OBRAS", "Avance de la obra", "Planos", "Elija el contenido del proyecto", "Planos y archivos ya vinculados a este proyecto.", "A\xFAn no hay un plano espec\xEDfico vinculado.", "Cat\xE1logo", "Abrir cat\xE1logo", "Informaci\xF3n", "Elija un tema para leer.", "Cerrar lector del cat\xE1logo", "Volver a Informaci\xF3n", "Volver a OBRAS", "Cerrar planos"],
  "fr-FR": ["TRAVAUX", "Avancement du chantier", "Plans", "Choisissez le contenu du projet", "Plans et fichiers d\xE9j\xE0 li\xE9s \xE0 ce projet.", "Aucun plan sp\xE9cifique encore li\xE9.", "Catalogue", "Ouvrir le catalogue", "Informations", "Choisissez un sujet \xE0 lire.", "Fermer le lecteur du catalogue", "Retour aux Informations", "Retour aux TRAVAUX", "Fermer les plans"],
  "de-DE": ["BAU", "Baufortschritt", "Grundrisse", "Inhalte des Bauprojekts ausw\xE4hlen", "Bereits mit diesem Bauprojekt verkn\xFCpfte Grundrisse und Dateien.", "Noch kein spezifischer Grundriss verkn\xFCpft.", "Katalog", "Katalog \xF6ffnen", "Informationen", "W\xE4hlen Sie ein Thema zum Lesen.", "Katalogleser schlie\xDFen", "Zur\xFCck zu Informationen", "Zur\xFCck zu BAU", "Grundrisse schlie\xDFen"],
  "it-IT": ["LAVORI", "Avanzamento dei lavori", "Planimetrie", "Scegli il contenuto del progetto", "Planimetrie e file gi\xE0 collegati a questo progetto.", "Nessuna planimetria specifica ancora collegata.", "Catalogo", "Apri catalogo", "Informazioni", "Scegli un argomento da leggere.", "Chiudi il lettore del catalogo", "Torna a Informazioni", "Torna a LAVORI", "Chiudi planimetrie"],
  "ar-AE": ["\u0627\u0644\u0623\u0639\u0645\u0627\u0644", "\u062A\u0642\u062F\u0645 \u0627\u0644\u0628\u0646\u0627\u0621", "\u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A", "\u0627\u062E\u062A\u0631 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0634\u0631\u0648\u0639", "\u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0648\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639.", "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062E\u0637\u0637 \u0645\u062D\u062F\u062F \u0645\u0631\u062A\u0628\u0637 \u0628\u0639\u062F.", "\u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C", "\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C", "\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A", "\u0627\u062E\u062A\u0631 \u0645\u0648\u0636\u0648\u0639\u064B\u0627 \u0644\u0644\u0642\u0631\u0627\u0621\u0629.", "\u0625\u063A\u0644\u0627\u0642 \u0642\u0627\u0631\u0626 \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0645\u0627\u0644", "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A"],
  "ru-RU": ["\u0420\u0410\u0411\u041E\u0422\u042B", "\u0425\u043E\u0434 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430", "\u041F\u043B\u0430\u043D\u044B", "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430", "\u041F\u043B\u0430\u043D\u044B \u0438 \u0444\u0430\u0439\u043B\u044B, \u0443\u0436\u0435 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u044D\u0442\u0438\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C.", "\u041A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u043F\u043B\u0430\u043D \u043F\u043E\u043A\u0430 \u043D\u0435 \u0441\u0432\u044F\u0437\u0430\u043D.", "\u041A\u0430\u0442\u0430\u043B\u043E\u0433", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0442\u0430\u043B\u043E\u0433", "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F", "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0435\u043C\u0443 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F.", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430", "\u041D\u0430\u0437\u0430\u0434 \u043A \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438", "\u041D\u0430\u0437\u0430\u0434 \u043A \u0420\u0410\u0411\u041E\u0422\u0410\u041C", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0430\u043D\u044B"]
};
var TABLE_COPY = { "pt-BR": ["Tabelas", "Abrir tabela", "Voltar a Tabelas"], "en-US": ["Tables", "Open table", "Back to Tables"], "es-ES": ["Tablas", "Abrir tabla", "Volver a Tablas"], "fr-FR": ["Tableaux", "Ouvrir le tableau", "Retour aux Tableaux"], "de-DE": ["Tabellen", "Tabelle \xF6ffnen", "Zur\xFCck zu Tabellen"], "it-IT": ["Tabelle", "Apri tabella", "Torna alle Tabelle"], "ar-AE": ["\u0627\u0644\u062C\u062F\u0627\u0648\u0644", "\u0641\u062A\u062D \u0627\u0644\u062C\u062F\u0648\u0644", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062C\u062F\u0627\u0648\u0644"], "ru-RU": ["\u0422\u0430\u0431\u043B\u0438\u0446\u044B", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443", "\u041D\u0430\u0437\u0430\u0434 \u043A \u0422\u0430\u0431\u043B\u0438\u0446\u0430\u043C"] };
var CATALOG_COPY = { "pt-BR": ["Consultando o arquivo\u2026", "O arquivo do cat\xE1logo n\xE3o est\xE1 dispon\xEDvel nesta hospedagem. O v\xEDnculo original foi preservado.", "Abrir v\xEDnculo original"], "en-US": ["Checking the file\u2026", "The catalog file is unavailable on this hosting. Its original link was preserved.", "Open original link"], "es-ES": ["Consultando el archivo\u2026", "El archivo del cat\xE1logo no est\xE1 disponible en este alojamiento. Se conserv\xF3 el enlace original.", "Abrir enlace original"], "fr-FR": ["V\xE9rification du fichier\u2026", "Le fichier du catalogue est indisponible sur cet h\xE9bergement. Son lien original a \xE9t\xE9 conserv\xE9.", "Ouvrir le lien original"], "de-DE": ["Datei wird gepr\xFCft\u2026", "Die Katalogdatei ist auf diesem Hosting nicht verf\xFCgbar. Der urspr\xFCngliche Link wurde beibehalten.", "Urspr\xFCnglichen Link \xF6ffnen"], "it-IT": ["Verifica del file\u2026", "Il file del catalogo non \xE8 disponibile su questo hosting. Il collegamento originale \xE8 stato conservato.", "Apri collegamento originale"], "ar-AE": ["\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641\u2026", "\u0645\u0644\u0641 \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0627\u0633\u062A\u0636\u0627\u0641\u0629. \u062A\u0645 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0623\u0635\u0644\u064A.", "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0623\u0635\u0644\u064A"], "ru-RU": ["\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0444\u0430\u0439\u043B\u0430\u2026", "\u0424\u0430\u0439\u043B \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0445\u043E\u0441\u0442\u0438\u043D\u0433\u0435. \u0418\u0441\u0445\u043E\u0434\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443"] };
var constructionGalleryWords = (language) => {
  const v = TABLE_COPY[language] || TABLE_COPY["pt-BR"], c = CATALOG_COPY[language] || CATALOG_COPY["pt-BR"];
  return { ...Object.fromEntries(KEYS.map((k, i) => [k, (COPY[language] || COPY["pt-BR"])[i]])), tables: v[0], openTable: v[1], backTable: v[2], catalogLoading: c[0], catalogUnavailable: c[1], originalLink: c[2] };
};
var languageSnapshot = () => COPY[globalThis.document?.documentElement?.lang] ? document.documentElement.lang : "pt-BR";
function subscribeLanguage(listener) {
  if (!globalThis.document || !globalThis.MutationObserver) return () => {
  };
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}
var useConstructionGalleryLanguage = (React) => React.useSyncExternalStore(subscribeLanguage, languageSnapshot, () => "pt-BR");
function constructionScope(feed, scope, seen = false) {
  if (!scope) return feed;
  const valid = typeof scope.id === "string" && scope.id.length > 0 && scope.id.length <= 128 && ["canonical", "published"].includes(scope.kind);
  const records = valid ? feed.records.filter((r) => r.id === scope.id && r.kind === scope.kind) : [];
  return { ...feed, records, realSeen: seen || records.length > 0 };
}
function createConstructionGalleryAccess({ React, jsx }) {
  return function ConstructionGalleryAccess({ project, language = "pt-BR", onPlans, onProgress }) {
    const t = constructionGalleryWords(language);
    const scope = { id: project.id, kind: project.canonicalPrivate ? "canonical" : "published" };
    return jsx.jsxs(jsx.Fragment, { children: [
      jsx.jsxs("div", { className: "gbv-works-choice", lang: language, dir: language === "ar-AE" ? "rtl" : "ltr", "data-works-target": scope.id, children: [
        jsx.jsx("h2", { children: t.choose }),
        jsx.jsxs("button", { type: "button", className: "gbv-outline gbv-works-option", "data-works-progress": true, onClick: onProgress, children: [jsx.jsx("strong", { children: t.progress }), jsx.jsx("small", { children: "OFF" })] }),
        jsx.jsx("button", { type: "button", className: "gbv-outline gbv-works-option", "data-works-plans": true, onClick: onPlans, children: jsx.jsx("strong", { children: t.plans }) })
      ] })
    ] });
  };
}

// src/construction-live.mjs
var constructionFeed = createConstructionFeed({ getClient: getSharedClient });
var KEYS2 = ["title", "published", "canonical", "draft", "loading", "unavailable", "empty", "refresh", "more", "select", "notInformed", "progress", "workers", "viewers", "photo", "noPhoto", "fullscreen", "source", "privateNote", "publishedNote", "noVideo", "date", "partial", "close"];
var COPY2 = {
  "pt-BR": ["CONSTRUTORA LIVE", "Registro publicado", "Cadastro privado", "Rascunho privado", "Consultando a Curadoria\u2026", "Fonte indispon\xEDvel. Os exemplos n\xE3o substituem dados reais.", "Nenhum registro dispon\xEDvel para este acesso.", "Atualizar", "Carregar mais", "Selecionar registro", "N\xE3o informado", "Progresso da obra", "Trabalhadores", "Espectadores", "Imagem publicada", "Sem imagem autorizada", "Tela inteira", "Fonte", "Vis\xEDvel somente na sess\xE3o da propriet\xE1ria. Nenhum rascunho foi publicado.", "Somente registros j\xE1 aprovados e publicados no cat\xE1logo do Portal.", "Sem v\xEDdeo conectado", "Data do cadastro", "Consulta parcial. H\xE1 mais registros na fonte.", "Fechar"],
  "en-US": ["CONSTRUCTION LIVE", "Published record", "Private record", "Private draft", "Loading curation\u2026", "Source unavailable. Examples do not replace real data.", "No records available for this access.", "Refresh", "Load more", "Select record", "Not provided", "Construction progress", "Workers", "Viewers", "Published image", "No authorized image", "Fullscreen", "Source", "Visible only in the owner session. No draft was published.", "Only records already approved and published in the Portal catalog.", "No video connected", "Record date", "Partial result. More records exist at the source.", "Close"],
  "es-ES": ["CONSTRUCTORA LIVE", "Registro publicado", "Registro privado", "Borrador privado", "Consultando la curadur\xEDa\u2026", "Fuente no disponible. Los ejemplos no sustituyen datos reales.", "No hay registros disponibles para este acceso.", "Actualizar", "Cargar m\xE1s", "Seleccionar registro", "No informado", "Progreso de la obra", "Trabajadores", "Espectadores", "Imagen publicada", "Sin imagen autorizada", "Pantalla completa", "Fuente", "Visible solo en la sesi\xF3n de la propietaria. No se public\xF3 ning\xFAn borrador.", "Solo registros ya aprobados y publicados en el cat\xE1logo del Portal.", "Sin v\xEDdeo conectado", "Fecha del registro", "Consulta parcial. Hay m\xE1s registros en la fuente.", "Cerrar"],
  "fr-FR": ["CONSTRUCTION LIVE", "Fiche publi\xE9e", "Fiche priv\xE9e", "Brouillon priv\xE9", "Chargement de la s\xE9lection\u2026", "Source indisponible. Les exemples ne remplacent pas les donn\xE9es r\xE9elles.", "Aucune fiche disponible pour cet acc\xE8s.", "Actualiser", "Charger plus", "S\xE9lectionner une fiche", "Non renseign\xE9", "Avancement du chantier", "Travailleurs", "Spectateurs", "Image publi\xE9e", "Aucune image autoris\xE9e", "Plein \xE9cran", "Source", "Visible uniquement dans la session de la propri\xE9taire. Aucun brouillon publi\xE9.", "Uniquement les fiches d\xE9j\xE0 approuv\xE9es et publi\xE9es dans le catalogue du Portal.", "Aucune vid\xE9o connect\xE9e", "Date de la fiche", "R\xE9sultat partiel. La source contient davantage de fiches.", "Fermer"],
  "de-DE": ["BAUTR\xC4GER LIVE", "Ver\xF6ffentlichter Datensatz", "Privater Datensatz", "Privater Entwurf", "Kuration wird geladen\u2026", "Quelle nicht verf\xFCgbar. Beispiele ersetzen keine echten Daten.", "Keine Datens\xE4tze f\xFCr diesen Zugriff verf\xFCgbar.", "Aktualisieren", "Mehr laden", "Datensatz ausw\xE4hlen", "Nicht angegeben", "Baufortschritt", "Arbeiter", "Zuschauer", "Ver\xF6ffentlichtes Bild", "Kein freigegebenes Bild", "Vollbild", "Quelle", "Nur in der Sitzung der Eigent\xFCmerin sichtbar. Kein Entwurf wurde ver\xF6ffentlicht.", "Nur bereits freigegebene und ver\xF6ffentlichte Datens\xE4tze im Portal-Katalog.", "Kein Video verbunden", "Erfassungsdatum", "Teilergebnis. Weitere Datens\xE4tze sind in der Quelle vorhanden.", "Schlie\xDFen"],
  "it-IT": ["COSTRUTTORE LIVE", "Scheda pubblicata", "Scheda privata", "Bozza privata", "Caricamento della curatela\u2026", "Fonte non disponibile. Gli esempi non sostituiscono dati reali.", "Nessuna scheda disponibile per questo accesso.", "Aggiorna", "Carica altro", "Seleziona scheda", "Non indicato", "Avanzamento dei lavori", "Lavoratori", "Spettatori", "Immagine pubblicata", "Nessuna immagine autorizzata", "Schermo intero", "Fonte", "Visibile solo nella sessione della proprietaria. Nessuna bozza \xE8 stata pubblicata.", "Solo schede gi\xE0 approvate e pubblicate nel catalogo del Portal.", "Nessun video collegato", "Data della scheda", "Risultato parziale. La fonte contiene altre schede.", "Chiudi"],
  "ar-AE": ["\u0627\u0644\u0645\u0637\u0648\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A LIVE", "\u0633\u062C\u0644 \u0645\u0646\u0634\u0648\u0631", "\u0633\u062C\u0644 \u062E\u0627\u0635", "\u0645\u0633\u0648\u062F\u0629 \u062E\u0627\u0635\u0629", "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0627\u062A\u2026", "\u0627\u0644\u0645\u0635\u062F\u0631 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D. \u0627\u0644\u0623\u0645\u062B\u0644\u0629 \u0644\u0627 \u062A\u062D\u0644 \u0645\u062D\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0639\u0644\u064A\u0629.", "\u0644\u0627 \u062A\u0648\u062C\u062F \u0633\u062C\u0644\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0648\u0635\u0648\u0644.", "\u062A\u062D\u062F\u064A\u062B", "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0632\u064A\u062F", "\u0627\u062E\u062A\u064A\u0627\u0631 \u0633\u062C\u0644", "\u063A\u064A\u0631 \u0645\u0630\u0643\u0648\u0631", "\u062A\u0642\u062F\u0645 \u0627\u0644\u0628\u0646\u0627\u0621", "\u0627\u0644\u0639\u0645\u0627\u0644", "\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0648\u0646", "\u0635\u0648\u0631\u0629 \u0645\u0646\u0634\u0648\u0631\u0629", "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629 \u0645\u0635\u0631\u062D \u0628\u0647\u0627", "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629", "\u0627\u0644\u0645\u0635\u062F\u0631", "\u0645\u0631\u0626\u064A \u0641\u0642\u0637 \u0641\u064A \u062C\u0644\u0633\u0629 \u0627\u0644\u0645\u0627\u0644\u0643\u0629. \u0644\u0645 \u062A\u0646\u0634\u0631 \u0623\u064A \u0645\u0633\u0648\u062F\u0629.", "\u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0645\u0633\u0628\u0642\u064B\u0627 \u0641\u064A \u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0641\u0642\u0637.", "\u0644\u0627 \u064A\u0648\u062C\u062F \u0641\u064A\u062F\u064A\u0648 \u0645\u062A\u0635\u0644", "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0633\u062C\u0644", "\u0646\u062A\u064A\u062C\u0629 \u062C\u0632\u0626\u064A\u0629. \u062A\u0648\u062C\u062F \u0633\u062C\u0644\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0635\u062F\u0631.", "\u0625\u063A\u0644\u0627\u0642"],
  "ru-RU": ["\u0417\u0410\u0421\u0422\u0420\u041E\u0419\u0429\u0418\u041A LIVE", "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C", "\u0427\u0430\u0441\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C", "\u0427\u0430\u0441\u0442\u043D\u044B\u0439 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438\u2026", "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u0438\u043C\u0435\u0440\u044B \u043D\u0435 \u0437\u0430\u043C\u0435\u043D\u044F\u044E\u0442 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435.", "\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u0430.", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0435\u0449\u0451", "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C", "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043E", "\u0425\u043E\u0434 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430", "\u0420\u0430\u0431\u043E\u0442\u043D\u0438\u043A\u0438", "\u0417\u0440\u0438\u0442\u0435\u043B\u0438", "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", "\u041D\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u043E\u0433\u043E \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F", "\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D", "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A", "\u0412\u0438\u0434\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0441\u0435\u0430\u043D\u0441\u0435 \u0432\u043B\u0430\u0434\u0435\u043B\u0438\u0446\u044B. \u041D\u0438 \u043E\u0434\u0438\u043D \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u043D\u0435 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D.", "\u0422\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u0438, \u0443\u0436\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u043D\u044B\u0435 \u0438 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 Portal.", "\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E", "\u0414\u0430\u0442\u0430 \u0437\u0430\u043F\u0438\u0441\u0438", "\u0427\u0430\u0441\u0442\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442. \u0412 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0435 \u0435\u0441\u0442\u044C \u0434\u0440\u0443\u0433\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438.", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"]
};
var constructionWords = (language) => Object.fromEntries(KEYS2.map((key, i) => [key, (COPY2[language] || COPY2["pt-BR"])[i]]));
var sourceName = (r) => r.kind === "published" ? "ayppa_public_listings" : r.kind === "canonical" ? "ayppa_curated_developments" : "ayppa_hive_property_drafts";
var DEMO_COPY = { "pt-BR": "Demonstra\xE7\xE3o", "en-US": "Demonstration", "es-ES": "Demostraci\xF3n", "fr-FR": "D\xE9monstration", "de-DE": "Demonstration", "it-IT": "Dimostrazione", "ar-AE": "\u0639\u0631\u0636 \u062A\u0648\u0636\u064A\u062D\u064A", "ru-RU": "\u0414\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u044F" };
var kindLabel = (t, r, language) => r.kind === "demo" ? DEMO_COPY[language] || DEMO_COPY["pt-BR"] : t[r.kind];
var PLACEHOLDER = Object.freeze({ key: "demo", kind: "demo", title: "XXXXXXXX", developer: "XXXXXXXX", city: null, state: null, photo: null, createdAt: null });
function createConstructionBody({ React, jsx }) {
  return function ConstructionBody({ language = "pt-BR", scope = null, realSeen = false, onReal }) {
    const t = constructionWords(language), rawFeed = React.useSyncExternalStore(constructionFeed.subscribe, constructionFeed.getSnapshot, constructionFeed.getSnapshot), feed = constructionScope(rawFeed, scope, realSeen);
    const [selection, setSelection] = React.useState(""), [busy, setBusy] = React.useState(false), [mediaError, setMediaError] = React.useState(false);
    const surface = React.useRef(null), real = feed.records.find((r) => r.key === selection) || feed.records[0] || null;
    const record = real || (!feed.realSeen ? PLACEHOLDER : null), demo = record?.kind === "demo";
    React.useEffect(() => setMediaError(false), [record?.key, record?.photo]);
    React.useEffect(() => {
      if (real && onReal) onReal();
    }, [real?.key]);
    const update = async (more = false) => {
      setBusy(true);
      try {
        await constructionFeed.refresh({ more });
      } finally {
        setBusy(false);
      }
    };
    return jsx.jsxs("section", { className: "broker-construction-preview broker-construction-connected", lang: language, dir: language === "ar-AE" ? "rtl" : "ltr", "data-construction-target": scope?.id, "data-construction-mode": demo ? "DEMO" : record ? "REAL" : feed.status === "unavailable" ? "UNAVAILABLE" : "EMPTY", children: [
      jsx.jsxs("div", { className: "broker-construction-toolbar", children: [
        jsx.jsx("span", { className: "broker-construction-state", children: record ? kindLabel(t, record, language) : feed.status === "loading" ? t.loading : feed.status === "unavailable" ? t.unavailable : t.empty }),
        jsx.jsx("span", { className: "broker-construction-off", children: "OFF" }),
        jsx.jsx("button", { type: "button", className: "broker-outline-button", disabled: busy, "data-construction-refresh": true, onClick: () => void update(), children: t.refresh }),
        feed.hasMore && jsx.jsx("button", { type: "button", className: "broker-outline-button", disabled: busy || constructionFeed.getState().pages >= 40, "data-construction-more": true, onClick: () => void update(true), children: t.more }),
        feed.hasMore && jsx.jsx("small", { children: t.partial })
      ] }),
      (feed.status === "unavailable" || feed.privateUnavailable) && jsx.jsx("p", { className: "broker-construction-disclosure-card", role: "status", children: t.unavailable }),
      !record ? jsx.jsx("p", { className: "broker-construction-disclosure-card", role: "status", children: feed.status === "loading" ? t.loading : t.empty }) : jsx.jsxs(jsx.Fragment, { children: [
        jsx.jsxs("div", { className: "broker-construction-status-card", children: [
          !demo && !scope && jsx.jsxs("label", { className: "broker-construction-picker", children: [jsx.jsx("span", { children: t.select }), jsx.jsx("select", { "aria-label": t.select, "data-construction-select": true, value: record.key, onChange: (e) => setSelection(e.target.value), children: feed.records.map((r) => jsx.jsx("option", { value: r.key, children: `${r.title}${r.unit ? ` \xB7 ${r.unit}` : ""} \xB7 ${kindLabel(t, r, language)}` }, r.key)) })] }),
          jsx.jsxs("div", { className: "broker-construction-record-title", children: [jsx.jsx("strong", { "data-construction-title": true, children: record.title }), jsx.jsx("span", { children: [record.developer, record.city, record.state, record.unit, record.block].filter(Boolean).join(" \xB7 ") || t.notInformed })] })
        ] }),
        jsx.jsxs("div", { className: "broker-construction-media-card", children: [
          jsx.jsxs("div", { ref: surface, className: "broker-video-surface", children: [record.photo && !mediaError ? jsx.jsx("img", { src: record.photo, alt: record.title, referrerPolicy: "no-referrer", loading: "lazy", onError: () => setMediaError(true) }) : jsx.jsxs("div", { className: "broker-construction-no-media", children: [jsx.jsx("strong", { children: demo ? "XXXXXXXX" : t.noPhoto }), jsx.jsx("span", { children: "OFF" })] }), jsx.jsx("span", { className: "broker-media-status", children: record.photo && !mediaError ? `${t.photo} \xB7 ${t.noVideo}` : t.noVideo })] }),
          jsx.jsx("div", { className: "broker-video-controls", children: jsx.jsx("button", { type: "button", className: "broker-outline-button", disabled: !record.photo || mediaError, "data-construction-fullscreen": true, onClick: () => {
            surface.current?.requestFullscreen?.().catch(() => {
            });
          }, children: t.fullscreen }) })
        ] }),
        jsx.jsx("div", { className: "broker-construction-real-metrics", children: ["progress", "workers", "viewers"].map((key) => jsx.jsxs("div", { children: [jsx.jsx("span", { children: t[key] }), jsx.jsx("strong", { "data-construction-metric": key, children: demo ? "000000" : "\u2014" }), jsx.jsx("small", { children: demo ? "OFF" : t.notInformed })] }, key)) }),
        jsx.jsxs("p", { className: "broker-construction-disclosure-card", children: [jsx.jsx("span", { children: demo ? `${DEMO_COPY[language] || DEMO_COPY["pt-BR"]} \xB7 OFF` : record.kind === "published" ? t.publishedNote : t.privateNote }), !demo && jsx.jsxs("small", { children: [`${t.source}: ${sourceName(record)} \xB7 `, jsx.jsx("code", { children: record.id })] }), !demo && record.createdAt && Number.isFinite(Date.parse(record.createdAt)) && jsx.jsx("small", { children: `${t.date}: ${new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(record.createdAt))}` })] })
      ] })
    ] });
  };
}
function createConstructionDialog({ React, jsx, Dialog }) {
  const Body = createConstructionBody({ React, jsx });
  return function ConstructionDialog({ language = "pt-BR", onClose, scope = null, realSeen = false, onReal }) {
    const t = constructionWords(language);
    return jsx.jsx(Dialog, { className: "broker-dialog broker-construction-dialog", title: t.title, closeLabel: t.close, onClose, children: jsx.jsx(Body, { language, scope, realSeen, onReal }) });
  };
}
function createConstructionHub({ React, jsx }) {
  return function ConstructionHub({ language = "pt-BR", onOpen }) {
    const t = constructionWords(language), feed = React.useSyncExternalStore(constructionFeed.subscribe, constructionFeed.getSnapshot, constructionFeed.getSnapshot), r = feed.records[0] || (!feed.realSeen ? PLACEHOLDER : null);
    return jsx.jsxs("article", { className: "broker-hub broker-construction-hub", "data-hub": "construction", children: [jsx.jsx("h2", { children: t.title }), jsx.jsxs("button", { className: "broker-construction-image broker-hub-image broker-real-hub-state", type: "button", onClick: onOpen, children: [jsx.jsx("span", { "aria-hidden": true, children: "\u25C8" }), jsx.jsx("strong", { children: r ? r.title : feed.status === "loading" ? t.loading : feed.status === "unavailable" ? t.unavailable : t.empty })] }), jsx.jsx("p", { className: "broker-real-hub-note", children: r ? `${kindLabel(t, r, language)} \xB7 OFF` : t.noVideo }), jsx.jsx("button", { type: "button", className: "broker-outline-button", onClick: onOpen, children: t.select })] });
  };
}
export {
  constructionFeed,
  constructionGalleryWords,
  constructionScope,
  constructionWords,
  createConstructionBody,
  createConstructionDialog,
  createConstructionGalleryAccess,
  createConstructionHub,
  useConstructionGalleryLanguage
};
