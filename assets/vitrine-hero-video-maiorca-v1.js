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
.cv-home > .cv-hero .cv-hero-image { position:absolute; inset:0; overflow:hidden; }
.cv-home > .cv-hero .cv-hero-image > video.ayppa-hero-video-maiorca {
  position:absolute; inset:0; width:100%; height:100%;
  object-fit:cover; object-position:50% 60%; z-index:0; pointer-events:none;
  background:#0a1b31;
}
.cv-home > .cv-hero[data-ayppa-hero-video="maiorca"] .cv-hero-image > img { opacity:0 !important; }`;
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
    if (location.pathname !== "/crm") return;
    const hero = document.querySelector(".cv-home > .cv-hero");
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
    apply();
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
