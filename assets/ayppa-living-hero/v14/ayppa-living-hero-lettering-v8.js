/* AYPPA — rascunho visual v8, letras soltas por linha. Sem timer de slides, DOT ou backend. */
(function () {
  'use strict';
  if (window.__AYPPA_LIVING_HERO_LETTERING__) return;
  var stopped = false, queued = false, hero = null, split = null, tween = null;
  var targets = [], sourceTexts = [], opened = false, signature = '';
  var running = false, completed = false, duration = 0, entries = 0;
  var supportBox = null;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function releaseSupport() {
    if (supportBox && supportBox.parentNode) {
      var parent = supportBox.parentNode;
      while (supportBox.firstChild) parent.insertBefore(supportBox.firstChild, supportBox);
      supportBox.remove();
    }
    supportBox = null;
  }
  function ensureSupport() {
    var copy = hero.querySelector('.living-copy');
    if (!copy) return;
    var description = copy.querySelector('.living-description');
    var property = copy.querySelector('.living-property');
    if (!description || !property) return;
    if (supportBox && supportBox.parentNode === copy &&
        description.parentNode === supportBox && property.parentNode === supportBox) return;
    releaseSupport();
    supportBox = document.createElement('div');
    supportBox.className = 'living-support-glass';
    supportBox.setAttribute('data-living-owned', 'true');
    copy.insertBefore(supportBox, description);
    supportBox.append(description, property);
  }
  function texts() {
    return targets.map(function (node, index) {
      return split && node.querySelector('.living-reveal-line') ? sourceTexts[index] : node.textContent;
    });
  }
  function cleanup() {
    var latest = texts();
    if (tween) { tween.kill(); tween = null; }
    if (split) { var previous = split; split = null; previous.revert(); }
    targets.forEach(function (node, index) {
      if (node.textContent !== latest[index]) node.textContent = latest[index];
    });
    running = false;
  }
  function finish() {
    running = false; completed = true;
    if (hero) hero.dataset.livingLetteringState = 'complete';
  }
  function build(animate) {
    cleanup(); sourceTexts = texts(); duration = 0; completed = false;
    if (animate) entries += 1;
    if (!window.gsap || !window.SplitText) {
      hero.dataset.livingLetteringMode = 'fallback'; finish(); return;
    }
    gsap.registerPlugin(SplitText);
    hero.dataset.livingLetteringMode = 'lines';
    running = animate && !motion.matches;
    hero.dataset.livingLetteringState = running ? 'entering' : 'complete';
    if (!running) completed = true;
    try {
      split = SplitText.create(targets, {
        type: 'lines', mask: 'lines', linesClass: 'living-reveal-line',
        autoSplit: true, aria: 'auto',
        onSplit: function (self) {
          self.lines.forEach(function (line) {
            var ink = document.createElement('span');
            ink.className = 'living-reveal-ink';
            while (line.firstChild) ink.appendChild(line.firstChild);
            line.appendChild(ink);
          });
          if (completed || !animate || motion.matches) {
            finish(); tween = gsap.set(self.lines, { xPercent: 0, opacity: 1 }); return tween;
          }
          var count = self.lines.length;
          var stagger = count > 1 ? Math.min(.12, .30 / (count - 1)) : 0;
          duration = .46 + stagger * Math.max(0, count - 1);
          tween = gsap.fromTo(self.lines,
            { xPercent: -105, opacity: 1 },
            { xPercent: 0, opacity: 1, duration: .46, stagger: stagger,
              ease: 'power3.out', overwrite: true, onComplete: finish });
          return tween;
        }
      });
    } catch (error) {
      cleanup(); hero.dataset.livingLetteringMode = 'fallback'; finish();
    }
  }
  function refresh() {
    queued = false;
    if (stopped) return;
    var found = document.querySelector('.cv-home > .cv-hero');
    if (found !== hero) {
      cleanup(); releaseSupport();
      if (hero) { hero.removeAttribute('data-living-lettering-mode'); hero.removeAttribute('data-living-lettering-state'); }
      hero = found; targets = []; sourceTexts = []; opened = false; signature = '';
    }
    if (!hero) return;
    if (hero.dataset.livingExpanded !== 'true') {
      if (opened) cleanup();
      releaseSupport();
      opened = false; completed = false;
      hero.removeAttribute('data-living-lettering-mode'); hero.removeAttribute('data-living-lettering-state');
      return;
    }
    ensureSupport();
    var title = hero.querySelector('[data-living-title]');
    var emphasis = hero.querySelector('[data-living-emphasis]');
    if (!title || !emphasis) return;
    targets = [title, emphasis];
    var current = (hero.querySelector('.living-copy').lang || '') + '|' + texts().join('|');
    if (!opened) {
      opened = true; signature = current; build(true);
    } else if (current !== signature) {
      signature = current; build(false);
    }
  }
  function queue() {
    if (!queued && !stopped) { queued = true; requestAnimationFrame(refresh); }
  }
  function changedMotion() {
    if (motion.matches && opened) {
      if (tween) tween.progress(1);
      if (split && window.gsap) gsap.set(split.lines, { xPercent: 0, opacity: 1 });
      finish();
    }
    queue();
  }
  var observer = new MutationObserver(queue);
  observer.observe(document.getElementById('root') || document.body, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['data-living-expanded', 'lang']
  });
  motion.addEventListener('change', changedMotion);
  window.__AYPPA_LIVING_HERO_LETTERING__ = {
    version: 'AYPPA-LIVING-HERO-LETTERING-v8',
    getStatus: function () {
      return { mounted: !!hero && hero.isConnected, expanded: opened,
        running: running, completed: completed, durationSeconds: duration,
        entries: entries, reducedMotion: motion.matches,
        librariesAvailable: !!window.gsap && !!window.SplitText,
        direction: 'left-to-right', fadesOpacity: false,
        titleBackground: false, supportGlassOnly: true, singleSupportGlass: !!supportBox && supportBox.isConnected,
        futureAssetSeconds: 6, changesNativeCycle: false,
        changesWords: false, ownsSlideTimer: false, changesDOT: false, backendWrites: false };
    },
    destroy: function () {
      stopped = true; observer.disconnect(); motion.removeEventListener('change', changedMotion);
      cleanup(); releaseSupport();
      if (hero) { hero.removeAttribute('data-living-lettering-mode'); hero.removeAttribute('data-living-lettering-state'); }
      delete window.__AYPPA_LIVING_HERO_LETTERING__;
    }
  };
  refresh();
})();
