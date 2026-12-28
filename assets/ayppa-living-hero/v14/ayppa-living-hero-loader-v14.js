/* AYPPA Hero v14 — carregador de apresentação. Sem backend, publicação ou ativação de serviços. */
(function () {
  'use strict';
  if (window.__AYPPA_HERO_RELEASE_V14__) return;
  var base = new URL('./', document.currentScript.src);
  var styles = [
    'ayppa-living-hero-visual-v1.css', 'ayppa-living-hero-expanded-v8-r2.css',
    'ayppa-flutuantes-v1.css', 'ayppa-living-hero-typography-v10.css',
    'ayppa-living-hero-record-v11.css', 'ayppa-living-hero-neon-solto-v12.css',
    'ayppa-living-hero-ajustes-v13.css', 'ayppa-living-hero-contraste-v14.css', 'ayppa-living-hero-card-v14.css'
  ];
  var scripts = [
    'ayppa-living-hero-visual-v11.js', 'ayppa-living-hero-maiorca-v14.js',
    'ayppa-living-hero-expanded-v3.js', 'vendor/gsap-3.13.0.min.js',
    'vendor/SplitText-3.13.0.min.js', 'ayppa-living-hero-lettering-v8.js',
    'ayppa-flutuantes-v1.js', 'ayppa-living-hero-neon-adaptive-v2.js',
    'ayppa-living-hero-dock-v12.js'
  ];
  var namespaces = [
    '__AYPPA_LIVING_DOCK_V12__', '__AYPPA_LIVING_NEON_ADAPTIVE__',
    '__AYPPA_LIVING_HERO_LETTERING__', '__AYPPA_FLOATING_VISUAL__',
    '__AYPPA_LIVING_HERO_EXPANDED__', '__AYPPA_LIVING_HERO_MODEL_V14__',
    '__AYPPA_LIVING_HERO_VISUAL__'
  ];
  var state = 'idle', generation = 0, queued = false, stopped = false;
  var ownedNodes = [], lastError = null, observer, sourceCache = new Map();
  var ownsModules = false, avatarOwned = false, oldAvatar, hadAvatar = false;
  function inCrm() { return location.pathname === '/crm'; }
  function cleanup() {
    if (ownsModules) namespaces.forEach(function (name) {
      var api = window[name];
      if (api && typeof api.destroy === 'function') api.destroy();
    });
    ownsModules = false;
    ownedNodes.forEach(function (node) { node.remove(); }); ownedNodes = [];
    if (avatarOwned) {
      if (hadAvatar) window.__AYPPA_FLOATING_ASSET__ = oldAvatar;
      else delete window.__AYPPA_FLOATING_ASSET__;
      avatarOwned = false;
    }
  }
  function assertCurrent(token) {
    if (stopped || token !== generation || !inCrm()) throw new Error('route-changed');
  }
  function loadStyle(name) {
    return new Promise(function (resolve, reject) {
      var node = document.createElement('link');
      node.rel = 'stylesheet'; node.href = new URL(name, base).href;
      node.dataset.ayppaHeroRelease = 'v14'; ownedNodes.push(node);
      node.onload = resolve;
      node.onerror = function () { reject(new Error('style-load-failed:' + name)); };
      document.head.appendChild(node);
    });
  }
  function source(name) {
    if (!sourceCache.has(name)) sourceCache.set(name, fetch(new URL(name, base), {credentials:'same-origin'}).then(function (response) {
      if (!response.ok) throw new Error('script-load-failed:' + name);
      return response.text();
    }));
    return sourceCache.get(name);
  }
  async function execute(name, token) {
    if (name === 'vendor/gsap-3.13.0.min.js' && window.gsap) {
      if (window.gsap.version !== '3.13.0') throw new Error('incompatible-gsap');
      return;
    }
    if (name === 'vendor/SplitText-3.13.0.min.js' && window.SplitText) {
      if (window.SplitText.version !== '3.13.0') throw new Error('incompatible-splittext');
      return;
    }
    var code = await source(name);
    assertCurrent(token);
    // Execução síncrona depois da guarda: uma resposta tardia nunca monta em outra rota.
    var node = document.createElement('script'); node.dataset.ayppaHeroRelease = 'v14';
    node.textContent = code + '\n//# sourceURL=' + new URL(name, base).href;
    ownedNodes.push(node); document.head.appendChild(node);
  }
  async function activate() {
    var token = ++generation; state = 'loading'; lastError = null;
    var conflict = namespaces.find(function (name) { return !!window[name]; });
    if (conflict) { state = 'error'; lastError = 'existing-runtime:' + conflict; return; }
    ownsModules = true;
    hadAvatar = Object.prototype.hasOwnProperty.call(window, '__AYPPA_FLOATING_ASSET__');
    oldAvatar = window.__AYPPA_FLOATING_ASSET__; avatarOwned = true;
    window.__AYPPA_FLOATING_ASSET__ = new URL('assets/amonna-oficial-avatar.webp', base).href;
    try {
      var loadedScripts = Promise.all(scripts.map(source));
      // Registrar imediatamente o tratamento de erro durante o carregamento paralelo.
      loadedScripts.catch(function () {});
      await Promise.all(styles.map(loadStyle));
      assertCurrent(token);
      await document.fonts.load('400 32px "AYPPA Hero Signature"');
      await loadedScripts;
      for (var j = 0; j < scripts.length; j++) { assertCurrent(token); await execute(scripts[j], token); }
      assertCurrent(token);
      if (!namespaces.every(function (name) { return !!window[name]; })) throw new Error('incomplete-runtime');
      state = 'ready';
    } catch (error) {
      if (token === generation) {
        cleanup(); state = inCrm() && !stopped ? 'error' : 'idle';
        lastError = error.message === 'route-changed' ? null : String(error.message);
      }
    }
  }
  function reconcile() {
    queued = false;
    if (stopped) return;
    if (!inCrm()) {
      if (state !== 'idle') { ++generation; cleanup(); state = 'idle'; lastError = null; }
      return;
    }
    if (state === 'idle' && document.querySelector('.cv-home > .cv-hero')) activate();
  }
  function schedule() {
    if (stopped || queued) return;
    queued = true; queueMicrotask(reconcile);
  }
  function start() {
    observer = new MutationObserver(schedule);
    observer.observe(document.getElementById('root') || document.body, {childList:true, subtree:true});
    addEventListener('popstate', schedule); addEventListener('hashchange', schedule); reconcile();
  }
  window.__AYPPA_HERO_RELEASE_V14__ = {
    version: 'AYPPA-HERO-v14-excecao-r2',
    getStatus: function () { return {state:state, route:location.pathname, error:lastError, backendWrites:false, connectsVideo:false, automaticPriceReader:false}; },
    destroy: function () {
      stopped = true; ++generation; if (observer) observer.disconnect();
      removeEventListener('popstate', schedule); removeEventListener('hashchange', schedule);
      cleanup(); state = 'stopped'; delete window.__AYPPA_HERO_RELEASE_V14__;
    }
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
