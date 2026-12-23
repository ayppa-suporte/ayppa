// Integracao painel ADM -> portal (v3, analise geral 23/12/2026).
// Fonte unica: GET /api/public/catalogo do painel. Contador, cards e
// ficha derivam do catalogo (nada de total fixo no portal). Correcoes
// sobre a v2: contador casa "5 empreendimentos - Itapema" e o numero
// grande solto (a v2 so casava texto exato e nao pegava a foto do
// dono); observer reaplica do cache sem refazer fetch a cada mutacao
// (a v2 buscava de novo e brigava com o React); escrita so quando muda.
(function () {
  "use strict";
  var URL_CATALOGO = "https://ayppa-painel-adm.vercel.app/api/public/catalogo";
  var cache = null;
  var aplicando = false;

  function folhas() {
    return Array.prototype.slice.call(document.querySelectorAll("*")).filter(function (el) { return !el.children.length; });
  }
  function setAttr(el, nome, valor) {
    if (el.getAttribute(nome) !== valor) el.setAttribute(nome, valor);
  }
  function rotaConstrutora() {
    var p = location.pathname || "";
    var m = p.match(/^\/crm\/construtoras\/([a-z0-9-]+)/i);
    if (m) return m[1].toLowerCase();
    var q = (location.search || "").match(/loja=([a-z0-9-]+)/i);
    return q ? q[1].toLowerCase() : null;
  }
  // Qual construtora do catalogo este no de texto pertence: ancestral
  // pequeno contendo um unico nome conhecido; na rota da loja, ela.
  function donaDoNo(node, construtoras) {
    var rota = rotaConstrutora();
    var el = node.parentElement;
    for (var i = 0; i < 7 && el && el !== document.body; i++, el = el.parentElement) {
      var t = el.textContent || "";
      if (t.length > 600) continue;
      var achadas = construtoras.filter(function (c) { return t.indexOf(c.nome) > -1; });
      if (achadas.length === 1) return achadas[0];
      if (achadas.length > 1) break;
    }
    if (rota) {
      for (var j = 0; j < construtoras.length; j++) {
        if (construtoras[j].id === rota || construtoras[j].id === rota.replace(/m$/, "n")) return construtoras[j];
      }
    }
    return null;
  }
  function contador(dados) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var v = node.nodeValue || "";
      var dona = null;
      if (/\d+\s+empreendimentos?\b/i.test(v)) {
        dona = donaDoNo(node, dados.construtoras);
        if (!dona) return;
        var total = (dona.empreendimentos || []).length;
        if (!total) return;
        var novo = v.replace(/\d+(\s+empreendimentos?\b)/i, total + "$1");
        if (novo !== v) node.nodeValue = novo;
      } else if (/^\s*\d+\s*$/.test(v)) {
        var el = node.parentElement, ctx = "";
        for (var i = 0; i < 4 && el; i++, el = el.parentElement) ctx += " " + (el.textContent || "");
        if (!/empreendimentos?\s+(no catálogo|no portfólio|no catalogo|no portfolio)/i.test(ctx)) return;
        dona = donaDoNo(node, dados.construtoras);
        if (!dona) return;
        var tot = (dona.empreendimentos || []).length;
        if (tot && Number(v.trim()) !== tot) node.nodeValue = v.replace(/\d+/, String(tot));
      }
    });
  }
  function cardDescoberta() {
    if (!rotaConstrutora()) return;
    folhas().forEach(function (el) {
      if (!/SUA PRÓXIMA DESCOBERTA/i.test(el.textContent || "")) return;
      var c = el, alvo = null;
      for (var i = 0; i < 7 && c.parentElement; i++) {
        c = c.parentElement;
        if (c.querySelector && c.querySelector("a,button")) {
          if (!alvo) alvo = c;
          if (c.getBoundingClientRect().width > 280) { alvo = c; break; }
        }
      }
      if (!alvo || alvo === document.body) return;
      if (alvo.style.borderRadius !== "18px") alvo.style.borderRadius = "18px";
      if (!/201,\s*168,\s*106/.test(alvo.style.borderColor || "")) alvo.style.border = "1px solid #c9a86a";
      if (alvo.style.overflow !== "hidden") alvo.style.overflow = "hidden";
    });
  }
  function cartaoDe(el) {
    var n = el;
    for (var i = 0; i < 8 && n && n !== document.body; i++) {
      if (n.querySelector && (n.querySelector("img") || n.tagName === "A")) return n;
      n = n.parentElement;
    }
    return el.parentElement;
  }
  function sincronizarCartao(emp) {
    var alvo = null;
    folhas().forEach(function (el) {
      if (!alvo && (el.textContent || "").trim() === emp.nome) alvo = el;
    });
    if (!alvo) return null;
    var card = cartaoDe(alvo);
    if (!card) return null;
    setAttr(card, "data-integracao-card", emp.id);
    var img = card.querySelector("img");
    if (img && emp.capa) setAttr(img, "src", emp.capa);
    if (img && !img.getAttribute("alt")) img.setAttribute("alt", emp.nome);
    folhas().forEach(function (el) {
      if (card.contains(el) && /^\s*\d+\s+unidades?\s*$/i.test(el.textContent || "")) {
        var novo = emp.unidades + (emp.unidades === 1 ? " unidade" : " unidades");
        if (el.textContent !== novo) el.textContent = novo;
      }
    });
    var link = card.tagName === "A" ? card : card.querySelector("a");
    if (link && emp.rota) setAttr(link, "href", emp.rota);
    return card;
  }
  function criarFaltante(emp, modelo) {
    if (!modelo || !modelo.parentElement) return;
    if (document.querySelector('[data-integracao-card="' + emp.id + '"]')) return;
    var clone = modelo.cloneNode(true);
    clone.setAttribute("data-integracao-card", emp.id);
    var nomeModelo = modelo.getAttribute("data-integracao-nome");
    Array.prototype.forEach.call(clone.querySelectorAll("*"), function (el) {
      if (el.children.length) return;
      var t = (el.textContent || "").trim();
      if (nomeModelo && t === nomeModelo) el.textContent = emp.nome;
      if (/^\d+\s+unidades?$/.test(t)) el.textContent = emp.unidades + (emp.unidades === 1 ? " unidade" : " unidades");
    });
    var img = clone.querySelector("img");
    if (img && emp.capa) { img.setAttribute("src", emp.capa); img.setAttribute("alt", emp.nome); }
    var link = clone.tagName === "A" ? clone : clone.querySelector("a");
    if (link && emp.rota) link.setAttribute("href", emp.rota);
    modelo.parentElement.appendChild(clone);
  }
  function aplicar() {
    if (!cache || !cache.construtoras || !document.body) return;
    if ((location.pathname || "").indexOf("/crm") !== 0) return;
    aplicando = true;
    try {
      contador(cache);
      cardDescoberta();
      cache.construtoras.forEach(function (c) {
        var modelo = null;
        (c.empreendimentos || []).forEach(function (emp) {
          var card = sincronizarCartao(emp);
          if (card && !modelo) { modelo = card; setAttr(modelo, "data-integracao-nome", emp.nome); }
          if (!card && modelo && c.rota && location.pathname.indexOf(c.rota) === 0 &&
              location.pathname.split("/").length <= 4) criarFaltante(emp, modelo);
          if (emp.rota && location.pathname.indexOf(emp.rota.replace(/\/unidades$/, "")) === 0) {
            setAttr(document.documentElement, "data-integracao-ficha", emp.id);
          }
        });
      });
      window.__ayppaIntegracaoCatalogo = "v3";
      setAttr(document.documentElement, "data-integracao-catalogo", "painel-v3");
    } catch (e) { /* reserva estatica */ }
    aplicando = false;
  }
  function buscar() {
    fetch(URL_CATALOGO, { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (dados) { if (dados) { cache = dados; aplicar(); } })
      .catch(function () { /* reserva estatica */ });
  }
  buscar();
  setInterval(buscar, 60000);
  addEventListener("popstate", function () { setTimeout(aplicar, 80); });
  document.addEventListener("click", function () { setTimeout(aplicar, 120); setTimeout(aplicar, 500); }, true);
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      if (aplicando) return;
      clearTimeout(t);
      t = setTimeout(aplicar, 150);
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }
})();
