// AYPPA Navy Estate v1 (27/12/2026) — padrao do dono: todo o azul de fundo
// do portal vira Navy Estate #051120, couro mesmo (leather-navy-estate.webp,
// ja existente no repo). ADM/painel e outro repo: nao entra aqui.
// Ouro, creme, fotos e textos nao sao tocados: so fundo azul-escuro
// (background-color) e textura de couro azul (background-image).
(() => {
  "use strict";
  const NAVY = "#051120";
  const LEATHER = "/assets/leather-navy-estate.webp";
  window.__ayppaNavyEstate = "v1";

  const style = document.createElement("style");
  style.id = "ayppa-navy-estate-v1";
  style.textContent =
    ":root{--ayppa-leather:url(" + LEATHER + ");--ayppa-navy:" + NAVY + "}" +
    "html,body,#root{background-color:" + NAVY + "!important;" +
    "background-image:linear-gradient(rgba(5,17,32,.6),rgba(5,17,32,.6)),url(" + LEATHER + ")!important;" +
    "background-size:auto,920px 920px!important;background-repeat:repeat!important}";
  (document.head || document.documentElement).appendChild(style);
  document.documentElement.style.setProperty("--ayppa-leather", "url(" + LEATHER + ")");
  document.documentElement.style.setProperty("--ayppa-navy", NAVY);

  // Azuis escuros conhecidos do bundle -> Navy Estate (mesma alfa).
  const BLUE_STOPS = [
    [10, 25, 49], [16, 38, 63], [23, 52, 81], [35, 68, 99],
    [15, 23, 42], [20, 40, 60], [10, 12, 16], [8, 10, 14],
    [22, 32, 52], [18, 37, 59], [14, 22, 37], [24, 37, 59],
  ];

  function isDarkBlue(r, g, b) {
    return r < 64 && b < 118 && b >= r + 5 && b >= g;
  }

  function recolor(el) {
    if (!el || el.nodeType !== 1) return;
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor || "";
    const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (m) {
      const r = +m[1], g = +m[2], b = +m[3];
      const a = m[4] === undefined ? 1 : parseFloat(m[4]);
      if (a > 0 && isDarkBlue(r, g, b) && !(r === 5 && g === 17 && b === 32)) {
        el.style.setProperty(
          "background-color",
          a >= 1 ? NAVY : "rgba(5,17,32," + a + ")",
          "important"
        );
      }
    }
    const img = cs.backgroundImage || "";
    if (img && img !== "none" && /leather-navy-fine|leather-fine-pebbled/.test(img)) {
      let next = img
        .replace(/leather-navy-fine\.webp/g, "leather-navy-estate.webp")
        .replace(/leather-fine-pebbled\.webp/g, "leather-navy-estate.webp");
      for (const [r, g, b] of BLUE_STOPS) {
        next = next
          .split("rgb(" + r + ", " + g + ", " + b + ")").join("rgb(5, 17, 32)")
          .split("rgba(" + r + ", " + g + ", " + b + ",").join("rgba(5, 17, 32,");
      }
      if (next !== img) el.style.setProperty("background-image", next, "important");
    }
  }

  let busy = false, queued = false;
  function scan() {
    if (busy) { queued = true; return; }
    if (!document.body) return;
    busy = true;
    try {
      recolor(document.documentElement);
      recolor(document.body);
      for (const el of document.body.querySelectorAll("*")) recolor(el);
      document.documentElement.dataset.navyEstate = "v1";
    } catch (e) { /* nunca quebrar a vitrine por cor */ }
    busy = false;
    if (queued) { queued = false; requestAnimationFrame(scan); }
  }

  function start() {
    scan();
    let t = null;
    new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(scan, 120);
    }).observe(document.body, { childList: true, subtree: true });
    addEventListener("popstate", () => setTimeout(scan, 80));
    setInterval(scan, 1500);
  }
  if (document.body) start();
  else addEventListener("DOMContentLoaded", start);
})();
