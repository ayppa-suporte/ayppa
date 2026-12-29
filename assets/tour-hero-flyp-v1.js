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
  function tourActive() {
    const txt = document.body?.innerText || "";
    if (/Tour\s*[•·-]\s*Villa Maiorca/i.test(txt)) return true;
    const tabs=[...document.querySelectorAll("button,a,[role='tab'],[role='button']")].filter(e=>["fotos","tour","obras","informações","tabelas"].includes(norm(e.textContent)));
    const tour=tabs.find(e=>norm(e.textContent)==="tour");
    if(!tour) return false;
    if(tour.getAttribute("aria-selected")==="true"||/(^|\s)(active|selected|ativo)(\s|$)/i.test(tour.className||"")) return true;
    const bg=getComputedStyle(tour).backgroundColor;
    const others=tabs.filter(e=>e!==tour).map(e=>getComputedStyle(e).backgroundColor);
    return others.length>0 && others.every(x=>x!==bg);
  }
  function ensureButtons() {
    if (!onMaiorca() || !tourActive()) {
      document.querySelectorAll("[data-ayppa-thf-bottom],[data-ayppa-hero-btn],[data-ayppa-flyp-btn]").forEach(b=>b.remove());
      return;
    }
    document.querySelectorAll("[data-ayppa-hero-btn],[data-ayppa-flyp-btn]").forEach(b=>{ if(!b.closest("[data-ayppa-thf-bottom]")) b.remove(); });
    if (document.querySelector("[data-ayppa-thf-bottom]")) return;
    const els=[...document.querySelectorAll("button,a,[role='button']")];
    const criar=els.find(e=>norm(e.textContent).includes("criar ayppa"));
    const compartilhar=els.find(e=>norm(e.textContent).includes("compartilhar"));
    const anchor=criar||compartilhar;
    if(!anchor||!anchor.parentElement) return;
    const row=document.createElement("span");
    row.setAttribute("data-ayppa-thf-bottom","1");
    row.style.cssText="display:inline-flex;gap:8px;flex-wrap:wrap;align-items:stretch";
    [["HERO","hero","data-ayppa-hero-btn"],["FLYP°","flyp","data-ayppa-flyp-btn"]].forEach(([label,kind,attr])=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=label; b.setAttribute(attr,"1");
      b.className=anchor.className||""; b.style.cssText=anchor.style?.cssText||"";
      b.style.setProperty("pointer-events","auto","important"); b.style.setProperty("position","relative","important"); b.style.setProperty("z-index","10","important"); b.style.cursor="pointer"; b.style.color="#e8c766"; b.style.fontWeight="700"; b.style.minWidth="92px";
      b.dataset.thfKind=kind; b.onclick=e=>{e.preventDefault();e.stopPropagation();open(null,kind);};
      row.appendChild(b);
    });
    anchor.after(row);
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
