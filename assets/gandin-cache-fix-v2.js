// GANDIN-CACHE-FIX-v2 (23/12/2026): o index.html antigo ficava em cache no
// navegador do dono e os scripts de correcao (gandin-six / i18n-contador-card)
// nem entravam na pagina: contador 5, 5 linguas desabilitadas, card quadrado.
// Esta camada roda cedo, observa + repete (polling), e garante no fluxo
// Painel > State(Estate) > CRM > Construtoras > Gandin > empreendimentos >
// empreendimento > unidade: contador 6, 8 linguas habilitadas no relogio e
// card de descoberta arredondado com fio dourado. Anti-cache do HTML fica no
// vercel.json (no-store fora de /assets).
(() => {
  "use strict";
  const LOCALES = ["pt-BR","en-US","es-ES","fr-FR","de-DE","it-IT","ar-AE","ru-RU"];
  const TOTAL = 6; // cadastro Gandin: Maiorca, Monaco, Capri, Aurora, Dom Benedito, Siena
  const STORE_KEY = "ayppa-gandin-locale";
  window.__ayppaGandinCacheFixV2 = true;
  document.documentElement.dataset.gandinCacheFix = "v2";

  const path = () => (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  function inCrmFlow() {
    const p = path();
    return p === "/crm" || p.startsWith("/crm/") || p === "/construtoras" ||
      p.startsWith("/construtoras/") || /^\/r\/gandi[mn](\/|$)/.test(p) ||
      p === "/estate" || p.startsWith("/estate/");
  }
  function inGandin() {
    const p = path(), q = window.location.search || "";
    if (/^\/crm\/construtoras\/gandi[mn](\/|$)/.test(p)) return true;
    if (p === "/crm/construtoras" && /loja=gandi[mn]/.test(q)) return true;
    if (/^\/r\/gandi[mn](\/|$)/.test(p)) return true;
    return false;
  }

  function enableLanguages() {
    if (!inCrmFlow()) return;
    for (const panel of document.querySelectorAll(".language-panel")) {
      panel.dataset.supportedLanguages = LOCALES.join(",");
      panel.setAttribute("data-supported-languages", LOCALES.join(","));
      for (const option of panel.querySelectorAll(".language-option, button[lang]")) {
        if (!LOCALES.includes(option.getAttribute("lang"))) { option.remove(); continue; }
        option.disabled = false;
        option.removeAttribute("disabled");
        option.removeAttribute("aria-describedby");
        option.removeAttribute("title");
        option.style.opacity = "1";
        option.style.cursor = "pointer";
        option.style.pointerEvents = "auto";
      }
      for (const note of panel.querySelectorAll(".ayppa-clock-standard-unavailable")) {
        if (/tradu/i.test(note.textContent || "")) note.remove();
      }
    }
  }

  function nearGandin(node) {
    let el = node.parentElement;
    for (let i = 0; i < 6 && el; i++, el = el.parentElement) {
      const t = el.textContent || "";
      if (/GANDIN/i.test(t) && t.length < 300 && !/(CNA|GESSELE|ROSECON|MAYBELLY|KADA|DALLO|SANTANA)/.test(t)) return true;
    }
    return false;
  }

  function syncCounter() {
    if (!inCrmFlow()) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const value = node.nodeValue || "";
      if (/\d+\s+empreendimentos?\b/i.test(value) && (inGandin() || nearGandin(node))) {
        const next = value.replace(/\d+(\s+empreendimentos?\b)/i, TOTAL + "$1");
        if (next !== value) node.nodeValue = next;
      } else if (/^\s*\d+\s*$/.test(value) && inGandin()) {
        let el = node.parentElement, ctx = "";
        for (let i = 0; i < 4 && el; i++, el = el.parentElement) ctx += " " + (el.textContent || "");
        if (/empreendimentos?\s+(no catálogo|no portfólio)/i.test(ctx) && Number(value.trim()) !== TOTAL) {
          node.nodeValue = value.replace(/\d+/, String(TOTAL));
        }
      }
    }
  }

  function styleCard() {
    if (!document.getElementById("gandin-cache-fix-style")) {
      const style = document.createElement("style");
      style.id = "gandin-cache-fix-style";
      style.textContent =
        ".gandin-discovery-card{border-radius:18px!important;border:1px solid #c9a86a!important;" +
        "box-shadow:inset 0 0 0 1px rgba(240,212,143,.35),0 10px 28px rgba(0,0,0,.35)!important;overflow:hidden!important}" +
        ".language-panel .language-option{opacity:1!important;cursor:pointer!important;pointer-events:auto!important}";
      document.head.appendChild(style);
    }
    if (!inGandin()) return;
    for (const el of document.querySelectorAll("p,span,div,h2,h3")) {
      if (!/SUA PRÓXIMA DESCOBERTA/i.test(el.textContent || "")) continue;
      if ((el.textContent || "").length > 80) continue;
      let card = el, first = null;
      for (let i = 0; i < 6 && card.parentElement; i++) {
        card = card.parentElement;
        if (card.querySelector("a,button")) {
          if (!first) first = card;
          if (card.getBoundingClientRect().width > 280) { first = card; break; }
        }
      }
      card = first || card;
      if (card && card !== document.body) {
        card.classList.add("gandin-discovery-card");
        card.style.borderRadius = "18px";
        card.style.border = "1px solid #c9a86a";
      }
    }
  }

  let applying = false;
  function sync() {
    if (applying || !document.body) return;
    applying = true;
    try { enableLanguages(); syncCounter(); styleCard(); }
    catch (e) { /* nunca quebrar a tela */ }
    finally { applying = false; }
  }

  // Clique numa lingua que o app marcava desabilitada: o handler do app
  // ignora (supportedLocales so pt/en/es); aqui capturamos, guardamos a
  // escolha e a camada i18n aplica a traducao da sequencia Gandin.
  document.addEventListener("click", (event) => {
    const option = event.target.closest?.(".language-panel .language-option");
    if (!option || window.__AYPPA_PORTAL_I18N_V3__?.isClientLanguageControl(option) || !inCrmFlow()) return;
    const code = option.getAttribute("lang");
    if (!LOCALES.includes(code)) return;
    try { localStorage.setItem(STORE_KEY, code); } catch (e) {}
    setTimeout(sync, 50);
    setTimeout(sync, 350);
  }, true);

  function start() {
    sync();
    const observer = new MutationObserver(() => requestAnimationFrame(sync));
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "class"] });
    window.addEventListener("popstate", () => setTimeout(sync, 50));
    // React pode remontar painel/contador depois; polling curto e barato.
    setInterval(sync, 700);
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
