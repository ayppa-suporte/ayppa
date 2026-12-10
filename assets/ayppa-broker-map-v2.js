/* BROKER-MAPA-AMPLIADO-v2: mede somente o layout; sem rede, dados ou ações de usuário. */
(() => {
  'use strict';
  if (window.__AYPPA_BROKER_MAP_LAYOUT_V2__) return;
  window.__AYPPA_BROKER_MAP_LAYOUT_V2__ = true;

  const selector = '.ayppa-dialog.broker-network-map-dialog';
  const active = new Map();
  let frame = 0;
  const px = value => Number.parseFloat(value) || 0;
  const set = (node, name, value) => {
    if (node.style.getPropertyValue(name) !== value) node.style.setProperty(name, value);
  };

  function fit(dialog) {
    const panel = dialog.querySelector('.broker-directory-panel');
    const list = panel?.querySelector('.broker-directory-list');
    const total = panel?.querySelector('.broker-directory-total');
    if (!panel || !list || !total || !panel.clientHeight) return;

    const panelStyle = getComputedStyle(panel);
    const listStyle = getComputedStyle(list);
    const gap = px(listStyle.rowGap);
    const padding = px(listStyle.paddingTop) + px(listStyle.paddingBottom);
    const available = Math.floor(panel.getBoundingClientRect().bottom
      - px(panelStyle.paddingBottom) - list.getBoundingClientRect().top
      - total.getBoundingClientRect().height - px(panelStyle.rowGap));
    if (available <= 0) return;

    const rows = [...list.querySelectorAll('[data-directory-broker]')];
    let rowHeight = 76;
    for (const row of rows) {
      const person = row.querySelector('.broker-list-person');
      const style = getComputedStyle(row);
      if (person) rowHeight = Math.max(rowHeight, Math.ceil(person.getBoundingClientRect().height
        + px(style.paddingTop) + px(style.paddingBottom)
        + px(style.borderTopWidth) + px(style.borderBottomWidth)));
    }
    const count = Math.max(1, Math.min(rows.length || 1,
      Math.floor((available - padding + gap) / (rowHeight + gap))));
    const height = Math.min(available, count * (rowHeight + gap) - gap + padding);
    set(list, '--ayppa-map-row-height', `${rowHeight}px`);
    set(list, '--ayppa-map-list-height', `${height}px`);
    if (!list.hasAttribute('data-ayppa-map-rows-fit')) list.setAttribute('data-ayppa-map-rows-fit', '');
  }

  function refresh() {
    frame = 0;
    const dialogs = [...document.querySelectorAll(selector)];
    for (const [dialog, observer] of active) {
      if (!dialog.isConnected) {
        observer?.disconnect();
        active.delete(dialog);
      }
    }
    for (const dialog of dialogs) {
      if (!active.has(dialog)) {
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
        observer?.observe(dialog);
        const panel = dialog.querySelector('.broker-directory-panel');
        if (panel) observer?.observe(panel);
        active.set(dialog, observer);
      }
      fit(dialog);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }

  function start() {
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.visualViewport?.addEventListener('resize', schedule, { passive: true });
    document.fonts?.ready.then(schedule);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
