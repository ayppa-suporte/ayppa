// VILLA-MAIORCA-CORRECAO-v1 (video do dono, 23/12/2026)
// Modelo da ficha do empreendimento (replicar p/ todos):
// 1) imagem principal no fundo, tamanho da tela, empreendimento inteiro;
// 2) logo do empreendimento branca no canto superior esquerdo (troca por ficha);
// 3) Plantas: sem card/botao "abrir arquivo original"; so as plantas no card,
//    clicar na planta abre a planta dentro do proprio card;
// 4) Informacoes: catalogo fica em Informacoes; detalhe no card padrao
//    (cantos arredondados + filete dourado), tudo dentro da sub-tela, sem rolar.
// Tabela aprovada pelo dono: nao mexer.
(() => {
  "use strict";
  const ROUTE_RE = /\/empreendimentos\//;
  const onRoute = () => ROUTE_RE.test(window.location.pathname || "");
  let mutating = false;

  const style = document.createElement("style");
  style.id = "villa-maiorca-correcao-v1";
  style.textContent = `
    .vmc-hero{width:100%!important;height:100%!important;min-height:calc(100dvh - 120px)!important;object-fit:cover!important;object-position:center!important}
    .vmc-logo-branca{filter:brightness(0) invert(1)!important}
    .vmc-oculto{display:none!important}
    .vmc-info-card{border-radius:18px!important;border:1px solid rgba(212,175,55,.85)!important;box-shadow:0 0 0 1px rgba(212,175,55,.35),0 18px 40px rgba(0,0,0,.45)!important;overflow:hidden!important;max-height:calc(100dvh - 150px)!important}
    .vmc-info-card *{scrollbar-width:none}
    .vmc-info-compacto{overflow:hidden!important;font-size:.92em!important;line-height:1.35!important}
    .vmc-planta-aberta{position:relative!important;z-index:5}
    .vmc-planta-aberta img{width:100%!important;height:auto!important;max-height:calc(100dvh - 180px)!important;object-fit:contain!important;background:#fff;border-radius:14px}
  `;
  const ensureStyle = () => { if (!document.getElementById(style.id)) document.head.appendChild(style); };

  const text = (el) => (el?.textContent || "").replace(/\s+/g, " ").trim();

  function fixHeroAndLogo() {
    const imgs = [...document.querySelectorAll("main img, #root img")].filter((i) => i.naturalWidth > 600 || /fachada/i.test(i.alt || ""));
    const hero = imgs.sort((a, b) => (b.clientWidth * b.clientHeight) - (a.clientWidth * a.clientHeight))[0];
    if (hero && hero.clientWidth > 300) hero.classList.add("vmc-hero");
    for (const img of document.querySelectorAll("img[src*='logo'], img[alt*='logo' i]")) {
      const r = img.getBoundingClientRect();
      if (r.top < 260 && r.left < window.innerWidth / 2 && r.width > 20 && r.width < 320) img.classList.add("vmc-logo-branca");
    }
  }

  function hideOpenOriginal() {
    for (const el of document.querySelectorAll("a,button,[role='button']")) {
      if (/abrir\s+(o\s+)?(arquivo\s+)?original/i.test(text(el))) {
        el.classList.add("vmc-oculto");
        const card = el.closest("figure,li,article,div");
        if (card && text(card).length < 80 && !card.querySelector("img")) card.classList.add("vmc-oculto");
      }
    }
  }

  function fixInfoCards() {
    // Detalhe de Informacoes: stats brancos (43 / ~160 m / 72) fora do padrao.
    for (const el of document.querySelectorAll("div,section,article")) {
      const t = text(el);
      if (t.length > 900) continue;
      if (/\b43\b/.test(t) && /160\s*m/.test(t) && /\b72\b/.test(t) && el.querySelectorAll("*").length < 80) {
        el.classList.add("vmc-info-card", "vmc-info-compacto");
      }
    }
    // Qualquer painel de detalhe aberto dentro da sub-tela: padrao arredondado/dourado.
    for (const el of document.querySelectorAll("[class*='detail'],[class*='info-panel'],[class*='information']")) {
      if (el.clientHeight > 180) el.classList.add("vmc-info-card");
    }
  }

  function plantClick(e) {
    if (!onRoute()) return;
    const link = e.target.closest?.("a,button,[role='button']");
    const img = e.target.closest?.("img");
    const href = link?.getAttribute?.("href") || "";
    const label = text(link) + " " + (img?.alt || "");
    const isPlant = /planta/i.test(label) || /planta|plant|original/i.test(href);
    if (!isPlant) return;
    if (link && (/original/i.test(label) || /\.(pdf|jpe?g|png|webp)(\?|$)/i.test(href))) {
      e.preventDefault(); e.stopPropagation();
      const host = link.closest("figure,li,article,div") || link;
      host.classList.toggle("vmc-planta-aberta");
      if (img) { img.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      else if (/\.(jpe?g|png|webp)(\?|$)/i.test(href)) {
        const big = document.createElement("img"); big.src = href; big.alt = "Planta do empreendimento";
        host.appendChild(big);
      }
    }
  }

  function sync() {
    if (mutating || !onRoute()) return;
    mutating = true;
    try { ensureStyle(); fixHeroAndLogo(); hideOpenOriginal(); fixInfoCards(); }
    finally { mutating = false; }
  }
  document.addEventListener("click", plantClick, true);
  new MutationObserver(() => requestAnimationFrame(sync)).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("popstate", sync);
  sync();
})();
