/* AYPPA — subtela privada v3. Depende do visual v1. Sem timer de slides. */
(function () {
  'use strict';
  if (window.__AYPPA_LIVING_HERO_EXPANDED__) return;
  var VERSION = 'AYPPA-LIVING-HERO-EXPANDED-v3';
  // Cadência observada no componente mze da base pública de 27/12/2026.
  // É duração de apresentação; esta extensão nunca avança slides por tempo.
  var NATIVE_CYCLE_MS = 6500;
  var DESTINATION = '/crm/construtoras';
  var labels = {
    'pt-BR': ['Destaques ampliados', 'Fechar visualização', 'Pausar', 'Retomar', 'Visitar a construtora', 'Toque na imagem para pausar ou retomar.', 'Ampliar destaque', 'Movimento reduzido ativo', 'Ampliação indisponível neste navegador.', 'Abre a vitrine de construtoras; o vínculo individual será definido depois.'],
    'en-US': ['Expanded highlights', 'Close viewer', 'Pause', 'Resume', 'Visit the developer', 'Tap the image to pause or resume.', 'Expand highlight', 'Reduced motion is enabled', 'The expanded view is unavailable in this browser.', 'Opens the developers directory; an individual store link will be added later.'],
    'es-ES': ['Destacados ampliados', 'Cerrar vista', 'Pausar', 'Reanudar', 'Visitar la promotora', 'Toca la imagen para pausar o reanudar.', 'Ampliar destacado', 'Movimiento reducido activo', 'La vista ampliada no está disponible en este navegador.', 'Abre el directorio de promotoras; el enlace individual se definirá después.'],
    'fr-FR': ['Sélection agrandie', 'Fermer la vue', 'Mettre en pause', 'Reprendre', 'Visiter le promoteur', 'Touchez l’image pour mettre en pause ou reprendre.', 'Agrandir la sélection', 'Animations réduites activées', 'La vue agrandie est indisponible dans ce navigateur.', 'Ouvre la liste des promoteurs ; le lien individuel sera défini ultérieurement.'],
    'de-DE': ['Vergrößerte Highlights', 'Ansicht schließen', 'Pausieren', 'Fortsetzen', 'Zum Bauträger', 'Bild antippen, um zu pausieren oder fortzusetzen.', 'Highlight vergrößern', 'Reduzierte Bewegung aktiviert', 'Die vergrößerte Ansicht ist in diesem Browser nicht verfügbar.', 'Öffnet das Bauträgerverzeichnis; die individuelle Verknüpfung folgt später.'],
    'it-IT': ['Progetti in primo piano', 'Chiudi la vista', 'Pausa', 'Riprendi', 'Visita il costruttore', 'Tocca l’immagine per mettere in pausa o riprendere.', 'Ingrandisci il progetto', 'Movimento ridotto attivo', 'La vista ingrandita non è disponibile in questo browser.', 'Apre l’elenco dei costruttori; il collegamento individuale sarà definito in seguito.'],
    'ar-AE': ['العروض المكبرة', 'إغلاق العرض', 'إيقاف مؤقت', 'استئناف', 'زيارة المطور', 'المس الصورة للإيقاف المؤقت أو الاستئناف.', 'تكبير العرض', 'تقليل الحركة مفعل', 'العرض المكبر غير متاح في هذا المتصفح.', 'يفتح دليل المطورين؛ سيضاف رابط المتجر المحدد لاحقًا.'],
    'ru-RU': ['Увеличенные предложения', 'Закрыть просмотр', 'Пауза', 'Продолжить', 'Перейти к застройщику', 'Нажмите на изображение для паузы или продолжения.', 'Увеличить предложение', 'Уменьшение движения включено', 'Увеличенный просмотр недоступен в этом браузере.', 'Открывает каталог застройщиков; индивидуальная ссылка будет добавлена позже.']
  };
  var hero, home, hitbox, ui, closeButton, pauseButton, storeLink, help, title, notice, track;
  var nativeObserver, rootObserver, languageObserver;
  var expanded = false, stopped = false, queued = false;
  var previousFocus = null, originalHomeAttributes = null;
  var inertRecords = [], anchorRecords = new Map(), pausedVideos = new Set();
  var bridgeEvents = new WeakSet();
  var lastSource = null, lastPaused = null, phaseKnown = false, epoch = 0, lastRenderedEpoch = -1;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function make(tag, className) {
    var node = document.createElement(tag);
    node.className = className;
    return node;
  }
  function text(node, value) { if (node && node.textContent !== value) node.textContent = value; }
  function locale() {
    var v1 = window.__AYPPA_LIVING_HERO_VISUAL__;
    var value = v1 ? v1.getStatus().locale : document.documentElement.lang;
    return labels[value] ? value : 'pt-BR';
  }
  function snapshot(node, names) {
    return names.map(function (name) { return [name, node.getAttribute(name)]; });
  }
  function restore(node, entries) {
    if (!node || !entries) return;
    entries.forEach(function (pair) {
      if (pair[1] === null) node.removeAttribute(pair[0]);
      else node.setAttribute(pair[0], pair[1]);
    });
  }
  function nativePauseButton() { return hero && hero.querySelector('.cv-hero-footnote > button'); }
  function manuallyPaused() {
    var button = nativePauseButton();
    if (!button) return null;
    if (button.querySelector('.lucide-play')) return true;
    if (button.querySelector('.lucide-pause')) return false;
    return null;
  }
  function ignorePassiveEvents(event) {
    if (expanded && hero && hero.contains(event.target) && !bridgeEvents.has(event)) event.stopPropagation();
  }
  function clearPassiveNativePause() {
    // Eventos DOM normais passam pelo handler público do componente existente.
    var leave = new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body });
    var blur = new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body });
    bridgeEvents.add(leave); bridgeEvents.add(blur);
    hero.dispatchEvent(leave); hero.dispatchEvent(blur);
  }
  function inertOutside() {
    inertRecords = [];
    var node = home;
    while (node && node !== document.body) {
      var parent = node.parentElement;
      if (!parent) break;
      Array.prototype.forEach.call(parent.children, function (sibling) {
        if (sibling !== node && sibling instanceof HTMLElement && !/^(SCRIPT|STYLE|LINK)$/.test(sibling.tagName)) {
          inertRecords.push([sibling, sibling.inert]);
          sibling.inert = true;
        }
      });
      node = parent;
    }
  }
  function restoreInert() {
    inertRecords.forEach(function (entry) { entry[0].inert = entry[1]; });
    inertRecords = [];
  }
  function mediaSource() {
    var media = hero && hero.querySelector('.cv-hero-image img,.cv-hero-image video');
    return media ? (media.getAttribute('src') || media.currentSrc || '') : '';
  }
  function syncVideos(paused) {
    if (!hero) return;
    hero.querySelectorAll('.cv-hero-image video').forEach(function (video) {
      if (paused && !video.paused) { pausedVideos.add(video); video.pause(); }
      else if (!paused && pausedVideos.has(video)) {
        pausedVideos.delete(video);
        var attempt = video.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
      }
    });
    pausedVideos.forEach(function (video) { if (!video.isConnected) pausedVideos.delete(video); });
  }
  function queue() {
    if (!queued && !stopped) { queued = true; window.requestAnimationFrame(refresh); }
  }
  function updateProgress(paused) {
    track = hero.querySelector('.living-position');
    if (!track) return;
    track.dataset.progressState = phaseKnown ? (paused ? 'paused' : 'observed-native-cycle') : 'position-only';
    track.style.setProperty('--living-native-cycle', NATIVE_CYCLE_MS + 'ms');
    var restart = lastRenderedEpoch !== epoch;
    Array.prototype.forEach.call(track.children, function (bar) {
      var fill = bar.querySelector('.living-progress-fill');
      if (!fill || restart) {
        if (fill) fill.remove();
        fill = make('i', 'living-progress-fill');
        fill.setAttribute('aria-hidden', 'true');
        bar.appendChild(fill);
      }
    });
    lastRenderedEpoch = epoch;
    if (expanded) {
      track.removeAttribute('aria-hidden'); track.setAttribute('role', 'button'); track.tabIndex = 0;
      track.setAttribute('aria-label', labels[locale()][paused ? 3 : 2]);
      track.setAttribute('aria-pressed', paused ? 'true' : 'false');
    } else {
      track.setAttribute('aria-hidden', 'true'); track.removeAttribute('role');
      track.removeAttribute('tabindex'); track.removeAttribute('aria-label'); track.removeAttribute('aria-pressed');
    }
  }
  function refresh() {
    queued = false;
    if (stopped || !hero || !hero.isConnected) return;
    var l = locale(), w = labels[l];
    var paused = hero.classList.contains('is-paused');
    var source = mediaSource();
    if ((lastSource !== null && source !== lastSource) || (lastPaused === true && !paused)) {
      phaseKnown = !document.hidden; epoch += 1;
    }
    lastSource = source; lastPaused = paused;
    hero.dataset.livingPlayback = paused ? 'paused' : 'playing';
    var anchor = hero.querySelector('.cv-hero-image');
    anchorRecords.forEach(function (entries, previousAnchor) {
      if (!previousAnchor.isConnected) { restore(previousAnchor, entries); anchorRecords.delete(previousAnchor); }
    });
    if (anchor && !anchorRecords.has(anchor)) {
      anchorRecords.set(anchor, snapshot(anchor, ['tabindex', 'aria-hidden']));
      anchor.tabIndex = -1; anchor.setAttribute('aria-hidden', 'true');
    }
    ui.lang = l; ui.dir = l === 'ar-AE' ? 'rtl' : 'ltr';
    text(title, w[0]); closeButton.setAttribute('aria-label', w[1]);
    text(pauseButton, motion.matches ? w[7] : (paused ? '▶ ' + w[3] : 'Ⅱ ' + w[2]));
    pauseButton.disabled = motion.matches || manuallyPaused() === null;
    pauseButton.setAttribute('aria-pressed', paused ? 'true' : 'false');
    text(storeLink, w[4]); storeLink.title = w[9];
    text(help, w[5]);
    hitbox.setAttribute('aria-label', expanded ? w[paused ? 3 : 2] : w[6]);
    if (expanded) { hitbox.removeAttribute('aria-haspopup'); hitbox.setAttribute('aria-pressed', paused ? 'true' : 'false'); }
    else { hitbox.setAttribute('aria-haspopup', 'dialog'); hitbox.removeAttribute('aria-pressed'); }
    syncVideos(paused); updateProgress(paused);
  }
  function togglePlayback(event) {
    if (event) { event.preventDefault(); event.stopPropagation(); }
    if (!hero || motion.matches || manuallyPaused() === null) return false;
    nativePauseButton().click(); queue();
    return true;
  }
  function open() {
    if (!hero || !home || expanded || stopped) return false;
    if (typeof home.showPopover !== 'function') { text(notice, labels[locale()][8]); notice.hidden = false; return false; }
    previousFocus = document.activeElement;
    originalHomeAttributes = snapshot(home, ['popover', 'role', 'aria-modal', 'aria-labelledby', 'tabindex']);
    expanded = true;
    hero.dataset.livingExpanded = 'true'; home.dataset.livingExpandedHome = 'true';
    home.setAttribute('popover', 'manual'); home.setAttribute('role', 'dialog');
    home.setAttribute('aria-modal', 'true'); home.setAttribute('aria-labelledby', title.id); home.tabIndex = -1;
    ui.hidden = false;
    document.documentElement.setAttribute('data-ayppa-expanded-hero', 'true');
    try { home.showPopover(); }
    catch (error) { close(false); text(notice, labels[locale()][8]); notice.hidden = false; return false; }
    inertOutside(); clearPassiveNativePause(); closeButton.focus({ preventScroll: true }); queue();
    return true;
  }
  function close(restoreFocus) {
    if (!expanded) return;
    expanded = false;
    if (home) {
      try { if (home.matches(':popover-open')) home.hidePopover(); } catch (error) {}
      restore(home, originalHomeAttributes); home.removeAttribute('data-living-expanded-home');
    }
    if (hero) hero.removeAttribute('data-living-expanded');
    originalHomeAttributes = null;
    if (ui) ui.hidden = true;
    document.documentElement.removeAttribute('data-ayppa-expanded-hero'); restoreInert();
    if (restoreFocus !== false && previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    previousFocus = null;
    if (hero && hero.isConnected && hero.matches(':hover')) {
      var enter = new MouseEvent('mouseover', { bubbles: true, relatedTarget: document.body });
      bridgeEvents.add(enter); hero.dispatchEvent(enter);
    }
    queue();
  }
  function onImageClick(event) {
    event.preventDefault(); event.stopPropagation();
    if (expanded) togglePlayback(); else open();
  }
  function onTrackClick(event) { if (expanded) togglePlayback(event); }
  function onTrackKey(event) {
    if (expanded && (event.key === 'Enter' || event.key === ' ')) togglePlayback(event);
  }
  function keydown(event) {
    if (!expanded || !home) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (event.key !== 'Tab') return;
    var items = Array.prototype.filter.call(home.querySelectorAll('button,a[href],[tabindex="0"]'), function (node) {
      return !node.disabled && node.tabIndex >= 0 && node.getClientRects().length && !node.closest('[hidden]');
    });
    if (!items.length) { event.preventDefault(); home.focus(); return; }
    var first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !home.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !home.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  }
  function outsideClick(event) {
    if (expanded && home && !home.contains(event.target)) { event.preventDefault(); event.stopPropagation(); close(); }
  }
  function onNativeNavigation(event) {
    if (expanded && event.target.closest('.cv-entry-actions a') && !event.ctrlKey && !event.metaKey && !event.shiftKey) close(false);
  }
  function visibility() { phaseKnown = false; epoch += 1; queue(); }
  function detach() {
    close(false);
    if (nativeObserver) nativeObserver.disconnect();
    if (home) home.removeEventListener('click', onNativeNavigation);
    if (track) { track.removeEventListener('click', onTrackClick); track.removeEventListener('keydown', onTrackKey); }
    anchorRecords.forEach(function (entries, anchor) { restore(anchor, entries); }); anchorRecords.clear();
    if (hero) {
      hero.removeAttribute('data-living-expanded-adapter'); hero.removeAttribute('data-living-playback');
      hero.querySelectorAll('.living-progress-fill').forEach(function (fill) { fill.remove(); });
      if (track) {
        track.setAttribute('aria-hidden', 'true'); track.removeAttribute('role'); track.removeAttribute('tabindex');
        track.removeAttribute('aria-label'); track.removeAttribute('aria-pressed');
        delete track.dataset.progressState; track.style.removeProperty('--living-native-cycle');
      }
    }
    [hitbox, ui, notice, storeLink].forEach(function (node) { if (node) node.remove(); });
    hero = null; home = null; track = null; pausedVideos.clear(); lastSource = null; lastPaused = null;
    phaseKnown = false; lastRenderedEpoch = -1;
  }
  function mount() {
    if (stopped) return;
    var next = document.querySelector('.cv-home > .cv-hero[data-ayppa-living-visual="v1"]');
    if (next === hero && next && next.isConnected) return;
    detach(); if (!next) return;
    hero = next; home = hero.parentElement; hero.dataset.livingExpandedAdapter = 'v3';
    home.addEventListener('click', onNativeNavigation);
    hitbox = make('button', 'living-expand-hitbox'); hitbox.type = 'button';
    hitbox.setAttribute('data-living-owned', 'true'); hitbox.setAttribute('data-ayppa-no-translate', 'true');
    hitbox.addEventListener('click', onImageClick);
    ui = make('div', 'living-expanded-ui'); ui.hidden = true;
    ui.setAttribute('data-living-owned', 'true'); ui.setAttribute('data-ayppa-no-translate', 'true'); ui.setAttribute('translate', 'no');
    title = make('h2', 'living-expanded-sr'); title.id = 'ayppa-living-expanded-title';
    closeButton = make('button', 'living-expanded-close'); closeButton.type = 'button'; text(closeButton, '×');
    closeButton.addEventListener('click', function () { close(); });
    pauseButton = make('button', 'living-expanded-pause'); pauseButton.type = 'button'; pauseButton.addEventListener('click', togglePlayback);
    help = make('p', 'living-expanded-help');
    storeLink = make('a', 'living-expanded-store'); storeLink.href = DESTINATION;
    storeLink.dataset.destinationMode = 'general-constructors';
    storeLink.addEventListener('click', function (event) { if (!event.ctrlKey && !event.metaKey && !event.shiftKey) close(false); });
    storeLink.setAttribute('data-living-owned', 'true'); storeLink.setAttribute('data-ayppa-no-translate', 'true');
    ui.append(title, closeButton, pauseButton, help);
    home.querySelector('.cv-entry-actions').appendChild(storeLink);
    notice = make('p', 'living-expanded-notice'); notice.hidden = true;
    notice.setAttribute('data-living-owned', 'true'); notice.setAttribute('role', 'status'); notice.setAttribute('data-ayppa-no-translate', 'true');
    hero.append(hitbox, ui, notice);
    track = hero.querySelector('.living-position');
    if (track) { track.addEventListener('click', onTrackClick); track.addEventListener('keydown', onTrackKey); }
    refresh();
    nativeObserver = new MutationObserver(function (records) {
      if (records.some(function (record) {
        var target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        return target && !target.closest('[data-living-owned]');
      })) queue();
    });
    nativeObserver.observe(hero, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'src', 'alt'] });
  }
  function start() {
    mount();
    rootObserver = new MutationObserver(function () { if (!hero || !hero.isConnected) mount(); });
    rootObserver.observe(document.getElementById('root') || document.body, { subtree: true, childList: true });
    languageObserver = new MutationObserver(queue);
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    ['mouseover', 'mouseout', 'focusin', 'focusout'].forEach(function (type) { document.addEventListener(type, ignorePassiveEvents, true); });
    document.addEventListener('keydown', keydown, true); document.addEventListener('click', outsideClick, true);
    document.addEventListener('visibilitychange', visibility); motion.addEventListener('change', queue);
  }
  window.__AYPPA_LIVING_HERO_EXPANDED__ = {
    version: VERSION,
    open: open,
    close: function () { close(); },
    getStatus: function () {
      return { version: VERSION, mounted: !!hero && hero.isConnected, expanded: expanded,
        nativePaused: hero ? hero.classList.contains('is-paused') : null, nativeManualPause: manuallyPaused(),
        nativeCycleMs: NATIVE_CYCLE_MS, phaseObserved: phaseKnown,
        ownsSlideTimer: false, clonesMedia: false, createsVideo: false, generatesLink: false,
        storeHref: DESTINATION, individualStoreLinked: false, backendWrites: false };
    },
    destroy: function () {
      stopped = true; detach();
      if (rootObserver) rootObserver.disconnect(); if (languageObserver) languageObserver.disconnect();
      ['mouseover', 'mouseout', 'focusin', 'focusout'].forEach(function (type) { document.removeEventListener(type, ignorePassiveEvents, true); });
      document.removeEventListener('keydown', keydown, true); document.removeEventListener('click', outsideClick, true);
      document.removeEventListener('visibilitychange', visibility); motion.removeEventListener('change', queue);
      delete window.__AYPPA_LIVING_HERO_EXPANDED__;
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
