// v7 unificado: vitrine /crm + Tour HERO/FLYP, carregado nos dois index
// Vitrine /crm — vídeo limpo MAGI-2 01 fachada Villa Maiorca no lugar da foto
// do Hero principal. Texto neon projetado e botões são camada separada por cima,
// preservados; vídeo sem texto queimado roda por baixo, mudo, loop 6s.
(() => {
  "use strict";
  if (window.__AYPPA_VITRINE_HERO_VIDEO_MAIORCA__) return;
  window.__AYPPA_VITRINE_HERO_VIDEO_MAIORCA__ = "v1";
  const SRC = "/assets/tour-hero-flyp/villa-maiorca/01-fachada-hero-6s.mp4.b64";
  let blobUrl = null, loading = null;

  function style() {
    if (document.getElementById("ayppa-vitrine-hero-video-style")) return;
    const s = document.createElement("style");
    s.id = "ayppa-vitrine-hero-video-style";
    s.textContent = `
.cv-hero .cv-hero-image { position:absolute; inset:0; overflow:hidden; }
.cv-hero .cv-hero-image > video.ayppa-hero-video-maiorca {
  position:absolute; inset:0; width:100%; height:100%;
  object-fit:cover; object-position:50% 60%; z-index:0; pointer-events:none;
  background:#0a1b31;
}
.cv-hero[data-ayppa-hero-video="maiorca"] .cv-hero-image > img { opacity:0 !important; }`;
    document.head.appendChild(s);
  }

  function loadBlob() {
    if (blobUrl) return Promise.resolve(blobUrl);
    if (!loading) loading = fetch(SRC).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      const b64 = (await r.text()).trim();
      const bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      blobUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
      return blobUrl;
    }).catch(() => { loading = null; return null; });
    return loading;
  }

  function apply() {
    if (!/^\/crm\/?$/.test(location.pathname)) return;
    const hero = document.querySelector(".cv-hero");
    const anchor = hero && hero.querySelector(".cv-hero-image");
    if (!hero || !anchor) return;
    style();
    let video = anchor.querySelector("video.ayppa-hero-video-maiorca");
    if (!video) {
      video = document.createElement("video");
      video.className = "ayppa-hero-video-maiorca";
      video.muted = true; video.loop = true; video.autoplay = true;
      video.playsInline = true; video.preload = "auto";
      video.setAttribute("muted", ""); video.setAttribute("loop", "");
      video.setAttribute("autoplay", ""); video.setAttribute("playsinline", "");
      video.setAttribute("aria-hidden", "true");
      anchor.insertBefore(video, anchor.firstChild);
      loadBlob().then((url) => {
        if (!url || !video.isConnected) return;
        video.src = url;
        hero.dataset.ayppaHeroVideo = "maiorca";
        video.play().catch(() => {});
      });
    } else if (video.paused && video.src) {
      video.play().catch(() => {});
    }
  }

  const observer = new MutationObserver(() => apply());
  function start() {
    observer.observe(document.getElementById("root") || document.body,
      { childList: true, subtree: true });
    apply(); setInterval(apply,500);
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();

// Tour / HERO / FLYP - Villa Maiorca. Tour original preservado; HERO horizontal e FLYP vertical separados.
(() => {
  "use strict";
  const BASE = "/assets/tour-hero-flyp/villa-maiorca/";
  const ITEMS = [
    ["01-fachada", "Fachada"],
    ["02-aerea", "Vista aérea"],
    ["03-orla", "Vista da orla"],
  ];
  let panel = null, originalTour = null, bypass = false;
  const urls = [];
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim().toLowerCase();
  const onMaiorca = () => {
    let p = location.pathname || "";
    try { p = decodeURIComponent(p); } catch (_) {}
    return /villa[- ]maiorca/i.test(p) || (/empreendimento/i.test(p) && /villa maiorca/i.test(document.body?.innerText || ""));
  };
  function style() {
    if (document.getElementById("ayppa-thf-style")) return;
    const s = document.createElement("style"); s.id = "ayppa-thf-style";
    s.textContent = `
#ayppa-thf{position:fixed!important;display:flex!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;inset:0;z-index:2147483000;background:rgba(3,8,18,.94);color:#fff;font-family:inherit;display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) 16px 18px;box-sizing:border-box}
#ayppa-thf *{box-sizing:border-box}
.ayppa-thf-top{display:flex;align-items:center;gap:12px;max-width:1280px;width:100%;margin:0 auto}
.ayppa-thf-title{font-size:clamp(20px,3vw,34px);font-weight:700;letter-spacing:.04em;color:#e8c766;margin-right:auto}
.ayppa-thf-tabs{display:flex;gap:8px;justify-content:center;margin:16px auto;width:100%;max-width:640px}
.ayppa-thf button{appearance:none;border:1px solid rgba(232,199,102,.85);background:#0a1b31;color:#fff;border-radius:999px;padding:11px 24px;font:inherit;font-weight:700;cursor:pointer}
.ayppa-thf button[aria-selected="true"]{background:linear-gradient(180deg,#f3d98b,#c9a227);color:#081426}
.ayppa-thf-close{width:44px;height:44px;padding:0!important;font-size:22px}
.ayppa-thf-body{overflow:auto;width:100%;max-width:1280px;margin:0 auto;padding-bottom:12px}
.ayppa-thf-grid{display:grid;gap:16px}
.ayppa-thf-grid.hero{grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr))}
.ayppa-thf-grid.flyp{grid-template-columns:repeat(auto-fit,minmax(min(240px,72vw),300px));justify-content:center}
.ayppa-thf-card{margin:0;background:#071426;border:1px solid rgba(232,199,102,.55);border-radius:18px;overflow:hidden}
.ayppa-thf-card video{display:block;width:100%;background:#000;object-fit:cover}
.ayppa-thf-grid.hero video{aspect-ratio:16/9}.ayppa-thf-grid.flyp video{aspect-ratio:9/16}
.ayppa-thf-card figcaption{padding:10px 14px;color:#f5e7bd;font-weight:650}
.ayppa-thf-tour{min-height:46dvh;display:grid;place-items:center;text-align:center}
.ayppa-thf-tour button{font-size:20px;padding:16px 42px}
.ayppa-thf-note{opacity:.82;margin:14px auto 0;max-width:560px;line-height:1.45}
@media(max-width:560px){.ayppa-thf-tabs button{flex:1;padding:11px 8px}.ayppa-thf-title{font-size:20px}}`;
    document.head.appendChild(s);
  }
  function stopVideos() {
    panel?.querySelectorAll("video").forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); });
    while (urls.length) URL.revokeObjectURL(urls.pop());
  }
  function close() { stopVideos(); panel?.remove(); panel = null; }
  async function loadVideo(video, path) {
    try {
      const r = await fetch(path); if (!r.ok) throw new Error(String(r.status));
      const b64 = (await r.text()).trim();
      const bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
      urls.push(url); video.src = url; await video.play().catch(() => {});
    } catch (_) { video.poster = ""; video.setAttribute("aria-label", "Vídeo indisponível"); }
  }
  function show(kind) {
    if (!panel) return;
    stopVideos();
    panel.querySelectorAll("[data-thf-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.thfTab === kind)));
    const body = panel.querySelector(".ayppa-thf-body");
    if (kind === "tour") {
      body.innerHTML = `<div class="ayppa-thf-tour"><div><button type="button" data-thf-open-tour>Tour</button><p class="ayppa-thf-note">Vídeo do empreendimento, no espaço original do Tour.</p></div></div>`;
      body.querySelector("[data-thf-open-tour]").onclick = () => {
        const target = originalTour; close();
        if (target?.isConnected) { bypass = true; target.click(); setTimeout(() => bypass = false, 0); }
      };
      return;
    }
    const suffix = kind === "hero" ? "hero" : "flyp";
    body.innerHTML = `<div class="ayppa-thf-grid ${suffix}">${ITEMS.map(([id,label]) =>
      `<figure class="ayppa-thf-card"><video muted loop playsinline controls preload="metadata" aria-label="${label}"></video><figcaption>${label} · 6s</figcaption></figure>`).join("")}</div>`;
    body.querySelectorAll("video").forEach((video, i) => {
      video.addEventListener("click", () => video.requestFullscreen?.().catch(() => {}));
      loadVideo(video, `${BASE}${ITEMS[i][0]}-${suffix}-6s.mp4.b64`);
    });
  }
  function open(target, kind="hero") {
    style(); close(); originalTour = target;
    panel = document.createElement("section");
    panel.id = "ayppa-thf"; panel.className = "ayppa-thf"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Tour, HERO e FLYP do Villa Maiorca");
    panel.innerHTML = `<div class="ayppa-thf-top"><div class="ayppa-thf-title">Villa Maiorca</div><button type="button" class="ayppa-thf-close" aria-label="Fechar">×</button></div>
      <nav class="ayppa-thf-tabs" aria-label="Espaços de vídeo">
        <button type="button" data-thf-tab="tour" aria-selected="true">Tour</button>
        <button type="button" data-thf-tab="hero" aria-selected="false">HERO</button>
        <button type="button" data-thf-tab="flyp" aria-selected="false">FLYP</button>
      </nav><div class="ayppa-thf-body"></div>`;
    document.body.appendChild(panel);
    panel.querySelector(".ayppa-thf-close").onclick = close;
    panel.querySelectorAll("[data-thf-tab]").forEach(b => b.onclick = () => show(b.dataset.thfTab));
    show(kind);
  }
  let tabState = null;
  document.addEventListener("click", e => {
    const t = e.target.closest?.("button,a,[role='tab']");
    const label = norm(t?.textContent);
    if (["fotos","tour","obras","informações","tabelas"].includes(label)) tabState = label;
  }, true);
  function tourActive() {
    // Heading manda: tabState pode ficar preso na ultima aba clicada
    // (ex.: Tabelas) mesmo com o painel Tour aberto de volta.
    if (/Tour\s*[•·-]\s*Villa Maiorca/i.test(document.body?.innerText || "")) return true;
    return tabState === "tour";
  }
  function ensureButtons() {
    let dock = document.getElementById("ayppa-thf-dock");
    if (!onMaiorca() || !tourActive()) { dock?.remove(); return; }
    if (dock) return;
    dock = document.createElement("div");
    dock.id = "ayppa-thf-dock";
    dock.style.cssText = "position:fixed!important;right:11vw;bottom:3.2vh;z-index:2147482000;display:flex!important;gap:8px;visibility:visible!important;opacity:1!important;pointer-events:auto!important";
    [["HERO","hero"],["FLYP°","flyp"]].forEach(([label,kind]) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = label; b.dataset.thfKind = kind;
      b.setAttribute(kind === "hero" ? "data-ayppa-hero-btn" : "data-ayppa-flyp-btn", "1");
      b.style.cssText = "pointer-events:auto!important;cursor:pointer;min-width:104px;min-height:52px;padding:10px 18px;border-radius:8px;border:1px solid rgba(232,199,102,.75);background:rgba(18,52,96,.96);color:#e8c766;font:inherit;font-weight:700;letter-spacing:.04em;box-shadow:0 4px 18px rgba(0,0,0,.35)";
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); open(null, kind); };
      dock.appendChild(b);
    });
    document.body.appendChild(dock);
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest?.("[data-ayppa-hero-btn],[data-ayppa-flyp-btn]");
    if(!b) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    open(null,b.dataset.thfKind||(b.hasAttribute("data-ayppa-flyp-btn")?"flyp":"hero"));
  },true);
  new MutationObserver(ensureButtons).observe(document.documentElement,{childList:true,subtree:true});
  setInterval(ensureButtons,300); ensureButtons();
  document.addEventListener("keydown", e => { if (e.key === "Escape" && panel) close(); });
})();
