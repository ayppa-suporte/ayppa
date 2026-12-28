/* AYPPA — controles visuais v1. Rascunho privado, sem conexão de serviços. */
(function () {
  'use strict';
  if (window.__AYPPA_FLOATING_VISUAL__) return;
  const script = document.currentScript;
  const avatarURL = window.__AYPPA_FLOATING_ASSET__ || new URL('assets/amonna-oficial-avatar.webp', script && script.src || document.baseURI).href;
  const records = new Map();
  const owned = new Set();
  let active = true;
  let dock = null;
  let voice = null;
  let flyp = null;
  let install = null;
  let footer = null;
  let footerButton = null;
  let scheduled = false;
  function attr(el, name, value) {
    if (!el) return;
    if (!records.has(el)) records.set(el, new Map());
    const entry = records.get(el);
    if (!entry.has(name)) entry.set(name, el.getAttribute(name));
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }
  function add(node, parent) { parent.appendChild(node); owned.add(node); return node; }
  function reset() {
    owned.forEach(function (el) { el.remove(); }); owned.clear();
    records.forEach(function (attrs, el) { attrs.forEach(function (original, name) { if (original === null) el.removeAttribute(name); else el.setAttribute(name, original); }); }); records.clear();
    dock = voice = flyp = install = footer = footerButton = null;
  }
  function enhance() {
    if (!active) return;
    if (location.pathname !== '/crm') { reset(); return; }
    dock = document.querySelector('.ayppa-utility-dock[data-utility-layout="platform-column"]');
    if (!dock) return;
    voice = dock.querySelector('[data-utility-slot="assistant"] .aiv-mic-button');
    flyp = dock.querySelector('button[data-action="ayppa-open-flyp"]');
    install = dock.querySelector('button.ayppa-install-key');
    footer = document.querySelector('footer.crm-footer.cv-copyright-footer');
    // Sem os controles/fontes necessários, não inventar uma ação substituta.
    if (!voice || !flyp || !install || !footer) { reset(); return; }
    attr(dock, 'data-ayppa-floating-v1', 'true');
    attr(voice, 'aria-label', 'AMONNA'); attr(voice, 'title', 'AMONNA');
    attr(flyp, 'aria-label', 'Abrir FLYP°'); attr(flyp, 'title', 'FLYP°');
    if (!voice.querySelector('.ayppa-floating-avatar')) {
      const frame = document.createElement('span'); frame.className = 'ayppa-floating-avatar'; frame.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img'); img.alt = ''; img.width = 384; img.height = 384; img.decoding = 'async';
      img.onload = function () { if (active && frame.isConnected) attr(frame.parentElement, 'data-avatar-ready', 'true'); };
      img.onerror = function () { frame.hidden = true; if (frame.parentElement) frame.parentElement.removeAttribute('data-avatar-ready'); };
      frame.appendChild(img); add(frame, voice); img.src = avatarURL;
    }
    if (!flyp.querySelector('.ayppa-floating-flyp-label')) {
      const label = document.createElement('span'); label.className = 'ayppa-floating-flyp-label'; label.setAttribute('aria-hidden', 'true'); label.textContent = 'FLYP°'; add(label, flyp);
    }
    attr(footer, 'data-ayppa-footer-install-v1', 'true');
    footerButton = footer.querySelector('.ayppa-footer-install-v1');
    if (!footerButton) {
      footerButton = document.createElement('button'); footerButton.type = 'button'; footerButton.className = 'ayppa-footer-install-v1';
      footerButton.textContent = 'Instalar AYPPA°';
      footerButton.addEventListener('click', function () {
        const native = document.querySelector('.ayppa-utility-dock button.ayppa-install-key');
        if (!native || !native.isConnected || native.disabled) { this.disabled = true; return; }
        native.click();
      });
      add(footerButton, footer);
    }
    if (footerButton.disabled !== !!install.disabled) footerButton.disabled = !!install.disabled;
  }
  const observer = new MutationObserver(function () {
    if (!active || scheduled) return;
    scheduled = true;
    queueMicrotask(function () { scheduled = false; enhance(); });
  });
  enhance();
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label', 'title', 'disabled'] });
  window.__AYPPA_FLOATING_VISUAL__ = {
    version: 'AYPPA-FLOATING-VISUAL-v1',
    getStatus: function () { return {active: active, enhanced: !!(dock && dock.dataset.ayppaFloatingV1 === 'true'), avatarLoaded: !!(voice && voice.dataset.avatarReady === 'true'), nativeVoiceConnected: !!(voice && voice.isConnected), nativeFlypConnected: !!(flyp && flyp.isConnected), nativeInstallConnected: !!(install && install.isConnected), footerInstall: !!(footerButton && footerButton.isConnected), serviceConnected: 'not-tested', expandedHeroDock: false}; },
    destroy: function () {
      active = false; observer.disconnect();
      reset();
      delete window.__AYPPA_FLOATING_VISUAL__;
    }
  };
})();
