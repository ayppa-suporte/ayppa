// Integração painel ADM -> portal: lê catálogo público do painel e
// atualiza contadores. Se falhar, mantém o estático (não quebra).
(function () {
  var URL_CATALOGO = "https://ayppa-painel-adm.vercel.app/api/public/catalogo";
  function aplicar(dados) {
    if (!dados || !dados.construtoras) return;
    dados.construtoras.forEach(function (c) {
      var total = (c.empreendimentos || []).length;
      if (!total) return;
      document.querySelectorAll("*").forEach(function (el) {
        if (el.children.length) return;
        var t = el.textContent || "";
        if (/^\s*\d+\s+empreendimentos?\s*$/i.test(t) &&
            document.body.textContent.indexOf(c.nome) > -1 &&
            location.pathname.indexOf("/crm") === 0) {
          el.textContent = t.replace(/\d+/, String(total));
        }
      });
    });
    window.__ayppaIntegracaoCatalogo = dados.versao || "1";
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
})();
