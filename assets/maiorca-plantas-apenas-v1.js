(() => {
  'use strict';
  const VERSION = 'MAIORCA-PLANTAS-APENAS-v1';
  const READER = 'dialog.gbv-maiorca-unit-skin .gbv-works-main.gbv-information-reader';
  const SOURCES = ['/assets/gandim/plans/maiorca-tipo.webp', '/assets/gandim/plans/maiorca-penthouse.webp'];
  const PDF = '/manus-storage/c5743a919f7b9a280ccbaf751a24a503abdb122f778a673cf48e1ba9bf6374d4_93a65ba7.pdf';
  const originals = new WeakMap();
  let observer;
  let neutralized = 0;
  // Somente o leitor de Plantas da Maiorca com as duas imagens existentes.
  // Não afeta o catálogo de Informações, Tabelas, Tour ou o andamento da obra.
  const style = document.createElement('style');
  style.id = 'ayppa-maiorca-plantas-apenas-v1';
  style.textContent = READER + ':has(> .gbv-plan-grid img[src="' + SOURCES[0] + '"]):has(> .gbv-plan-grid img[src="' + SOURCES[1] + '"]) > .gbv-inline-document { display: none !important; }';
  document.head.appendChild(style);
  function apply() {
    observer?.disconnect();
    const doc = globalThis.document;
    if (!doc?.body) return;
    try {
      for (const reader of doc.querySelectorAll(READER)) {
        const grid = reader.querySelector(':scope > .gbv-plan-grid');
        if (!grid) continue;
        const sources = [...grid.querySelectorAll('img')].map(image => image.getAttribute('src'));
        if (sources.length !== 2 || !SOURCES.every(source => sources.includes(source))) continue;
        const block = reader.querySelector(':scope > .gbv-inline-document');
        if (!block) continue;
        block.hidden = true;
        for (const frame of block.querySelectorAll('iframe')) {
          const src = frame.getAttribute('src');
          if (!src || src === 'about:blank') continue;
          let url;
          try { url = new URL(src, location.href); } catch (_) { continue; }
          if (url.origin !== location.origin || url.pathname !== PDF || !['#page=34', '#page=35'].includes(url.hash)) continue;
          if (!originals.has(frame)) originals.set(frame, src);
          // Neutraliza apenas esta apresentação redundante. Não exclui nem muda o PDF.
          // O nó permanece para preservar a reconciliação e os eventos nativos do React.
          frame.setAttribute('src', 'about:blank');
          neutralized++;
        }
      }
    } finally {
      if (doc.body) observer?.observe(doc.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'class']});
    }
  }
  function start() {
    if (!document.body) return;
    observer = new MutationObserver(apply);
    apply();
  }
  window.__AYPPA_MAIORCA_PLANTAS_APENAS_V1__ = Object.freeze({version: VERSION, apply, getStatus: () => ({neutralized, scope: 'Villa Maiorca / Obras / Plantas'})});
  if (document.body) start();
  else addEventListener('DOMContentLoaded', start, {once: true});
})();
