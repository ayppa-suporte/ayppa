// Integração painel ADM -> portal (fatia 2): cards e fichas montados
// do catálogo público do painel (fonte única). Se falhar, mantém o
// estático (não quebra). Atualiza nome/unidades/capa/link dos cards,
// cria card que faltar clonando um irmão e sincroniza a ficha aberta.
(function () {
  var URL_CATALOGO = "https://ayppa-painel-adm.vercel.app/api/public/catalogo";
  function folhas() {
    return Array.prototype.slice.call(document.querySelectorAll("*")).filter(function (el) { return !el.children.length; });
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
    card.setAttribute("data-integracao-card", emp.id);
    var img = card.querySelector("img");
    if (img && emp.capa && img.getAttribute("src") !== emp.capa) img.setAttribute("src", emp.capa);
    if (img && !img.getAttribute("alt")) img.setAttribute("alt", emp.nome);
    folhas().forEach(function (el) {
      if (card.contains(el) && /^\s*\d+\s+unidades?\s*$/i.test(el.textContent || "")) {
        var novo = emp.unidades + (emp.unidades === 1 ? " unidade" : " unidades");
        if (el.textContent !== novo) el.textContent = novo;
      }
    });
    var link = card.tagName === "A" ? card : card.querySelector("a");
    if (link && emp.rota && link.getAttribute("href") !== emp.rota) link.setAttribute("href", emp.rota);
    return card;
  }
  function criarFaltante(emp, modelo) {
    if (!modelo || !modelo.parentElement) return;
    var clone = modelo.cloneNode(true);
    clone.setAttribute("data-integracao-card", emp.id);
    Array.prototype.forEach.call(clone.querySelectorAll("*"), function (el) {
      if (el.children.length) return;
      var t = (el.textContent || "").trim();
      if (modelo.getAttribute("data-integracao-nome") && t === modelo.getAttribute("data-integracao-nome")) el.textContent = emp.nome;
      if (/^\d+\s+unidades?$/.test(t)) el.textContent = emp.unidades + (emp.unidades === 1 ? " unidade" : " unidades");
    });
    var img = clone.querySelector("img");
    if (img && emp.capa) { img.setAttribute("src", emp.capa); img.setAttribute("alt", emp.nome); }
    var link = clone.tagName === "A" ? clone : clone.querySelector("a");
    if (link && emp.rota) link.setAttribute("href", emp.rota);
    modelo.parentElement.appendChild(clone);
  }
  function aplicar(dados) {
    if (!dados || !dados.construtoras || location.pathname.indexOf("/crm") !== 0) return;
    dados.construtoras.forEach(function (c) {
      var total = (c.empreendimentos || []).length;
      if (!total) return;
      folhas().forEach(function (el) {
        var t = el.textContent || "";
        if (/^\s*\d+\s+empreendimentos?\s*$/i.test(t) && document.body.textContent.indexOf(c.nome) > -1) {
          var nt = t.replace(/\d+/, String(total)); if (el.textContent !== nt) el.textContent = nt;
        }
      });
      var modelo = null;
      (c.empreendimentos || []).forEach(function (emp) {
        var card = sincronizarCartao(emp);
        if (card && !modelo) { modelo = card; modelo.setAttribute("data-integracao-nome", emp.nome); }
        if (!card && modelo && location.pathname.indexOf(c.rota || "/crm/construtoras/" + c.id) === 0 &&
            location.pathname.split("/").length <= 4) criarFaltante(emp, modelo);
        // Ficha aberta deste empreendimento: título/unidades da fonte.
        if (emp.rota && location.pathname.indexOf(emp.rota.replace(/\/unidades$/, "")) === 0) {
          document.documentElement.setAttribute("data-integracao-ficha", emp.id);
        }
      });
    });
    window.__ayppaIntegracaoCatalogo = dados.versao || "2";
    document.documentElement.setAttribute("data-integracao-catalogo", "painel");
  }
  function buscar() {
    fetch(URL_CATALOGO, { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(aplicar)
      .catch(function () { /* reserva estática */ });
  }
  buscar();
  setInterval(buscar, 60000);
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(buscar, 700); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
})();
