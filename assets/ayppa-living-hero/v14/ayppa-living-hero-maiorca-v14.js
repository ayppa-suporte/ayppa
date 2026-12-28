/* AYPPA Hero v14 — seleção visual Maiorca. Snapshot documental, sem banco ou atualização automática. */
(function () {
  'use strict';
  if (window.__AYPPA_LIVING_HERO_MODEL_V14__) return;
  var record = {"schemaVersion":"living-record-view-v11","projectKey":"gandim:villa-maiorca","name":"Villa Maiorca","developer":"GANDIN","location":"Meia Praia · Itapema/SC","mediaSources":["https://ayppa-portal-novo.vercel.app/assets/gandim/gallery/maiorca-received-opening-21x9.webp","https://dwvimagesv1.b-cdn.net/1672947943647_1c764407-78f0-4826-b8d7-968763ed9bc1.jpg?width=1200&quality=82&format=webp"],"unit":{"code":"601","areaM2":190,"suites":4,"parking":3},"quote":{"amount":6890000,"currency":"BRL","basis":"specific-unit"},"source":{"kind":"registered-public-table","tableMonth":"2026-10","url":"https://ayppa-portal-novo.vercel.app/construtora/gandim/empreendimento/gandim%3Avilla-maiorca/unidade/601","liveInventory":false,"capturedAt":"2026-12-28T02:32:15.904548+00:00"}};
  var originalSources = record.mediaSources.slice();
  record.mediaSources = [
    new URL('/assets/gandim/gallery/maiorca-received-opening-21x9.webp', location.origin).href,
    new URL('/assets/ayppa-living-hero/v14/assets/maiorca-fonte-02.webp', location.origin).href
  ];
  var originals = new Map(), stopped = false, queued = false;
  var api = window.__AYPPA_LIVING_HERO_VISUAL__;
  if (!api || !api.setRecord(record).accepted) throw new Error('hero-v14-invalid-record');
  function indexFor(value) {
    var url;
    try { url = new URL(value, location.href); } catch (_) { return -1; }
    if (url.origin !== location.origin) return -1;
    if (/^\/r\/gandin\/dom-benedito\/fotos-25\//.test(url.pathname)) return 0;
    if (/^\/360\/cartier\//.test(url.pathname)) return 1;
    return -1;
  }
  function sync() {
    queued = false;
    if (stopped || location.pathname !== '/crm') return;
    var img = document.querySelector('.cv-home > .cv-hero .cv-hero-image img');
    if (!img) return; // Não cria nem substitui player de vídeo.
    var value = img.getAttribute('src') || '';
    if (record.mediaSources.indexOf(new URL(value, location.href).href) >= 0) return;
    var index = indexFor(value);
    if (index < 0) return; // Uma mídia nova ou de outro empreendimento não é reclassificada.
    originals.set(img, {src:img.getAttribute('src'), alt:img.getAttribute('alt')});
    img.setAttribute('src', record.mediaSources[index]);
    img.setAttribute('alt', 'Villa Maiorca · imagem real do empreendimento · ' + (index + 1) + '/2');
  }
  function schedule() {
    if (stopped || queued) return;
    queued = true; queueMicrotask(sync);
  }
  var observer = new MutationObserver(schedule);
  observer.observe(document.getElementById('root') || document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['src']});
  sync();
  window.__AYPPA_LIVING_HERO_MODEL_V14__ = {
    getStatus: function () { return {projectKey:record.projectKey, tableMonth:record.source.tableMonth, unit:record.unit.code, price:record.quote.amount, originalSources:originalSources, displaySources:record.mediaSources.slice(), backendWrites:false, liveInventory:false, automaticPriceReader:false}; },
    destroy: function () {
      stopped = true; observer.disconnect();
      originals.forEach(function (attrs, img) {
        if (attrs.src === null) img.removeAttribute('src'); else img.setAttribute('src', attrs.src);
        if (attrs.alt === null) img.removeAttribute('alt'); else img.setAttribute('alt', attrs.alt);
      });
      originals.clear(); api.clearRecord(); delete window.__AYPPA_LIVING_HERO_MODEL_V14__;
    }
  };
})();
