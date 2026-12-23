// AYPPA clock panel: original language list and copy are supplied by each existing bundle.
// This component is frontend-only; it does not call APIs, services, bots or providers.
export function createClockLanguagePanel({ React, jsx, createPortal, languages, copy }) {
  const { useState, useRef, useId, useEffect, useLayoutEffect } = React;
  const unavailable = {
    'pt-BR': 'Esta tela ainda não tem todas as traduções.',
    'en-US': 'Not all translations are available on this screen yet.',
    'es-ES': 'Esta pantalla aún no tiene todas las traducciones.',
    'fr-FR': 'Toutes les traductions ne sont pas encore disponibles sur cet écran.',
    'de-DE': 'Für diese Ansicht sind noch nicht alle Übersetzungen verfügbar.',
    'it-IT': 'Non tutte le traduzioni sono ancora disponibili in questa schermata.',
    'ar-AE': 'ليست جميع الترجمات متاحة في هذه الشاشة بعد.',
    'ru-RU': 'Для этого экрана пока доступны не все переводы.',
  };

  return function ClockLanguagePanel({
    open, language, triggerRef, onClose, onSelect,
    supportedLocales, timeZone, timeZoneLabel, menuId, scope,
  }) {
    const ownId = useId();
    const mobileGallery = scope === "gallery-mobile" || scope === "curation-mobile";
    const panelRef = useRef(null);
    const optionRefs = useRef([]);
    const [time, setTime] = useState(() => new Date());
    const [position, setPosition] = useState({ left: 12, top: 12, maxHeight: 560 });
    const selectedLanguage = languages.some(item => item.code === language) ? language : 'pt-BR';
    const text = copy[selectedLanguage] || copy['pt-BR'];
    // AYPPA (23/12/2026, decisao do dono): as 8 linguas ficam habilitadas
    // em TODAS as telas. supportedLocales nao desabilita mais nenhuma:
    // texto sem traducao cai no dicionario/camada i18n, nunca em botao morto.
    const supported = new Set(languages.map(item => item.code));
    const id = menuId || `ayppa-clock-panel-${ownId}`;
    const hasUnavailable = languages.some(item => !supported.has(item.code));
    const localLabel = timeZoneLabel || text.local;
    const formattedTime = new Intl.DateTimeFormat(selectedLanguage, {
      timeStyle: 'medium', ...(timeZone ? { timeZone } : {}),
    }).format(time);

    useEffect(() => {
      if (!open) return;
      let timer;
      const updateTimer = () => {
        clearInterval(timer);
        if (!document.hidden) {
          setTime(new Date());
          timer = window.setInterval(() => setTime(new Date()), 1000);
        }
      };
      updateTimer();
      document.addEventListener('visibilitychange', updateTimer);
      return () => {
        clearInterval(timer);
        document.removeEventListener('visibilitychange', updateTimer);
      };
    }, [open]);

    useLayoutEffect(() => {
      if (!open || !panelRef.current) return;
      const panel = panelRef.current;
      const positionPanel = () => {
        const anchor = triggerRef.current?.getBoundingClientRect();
        if (!anchor) return;
        const viewport = window.visualViewport;
        const leftLimit = viewport?.offsetLeft || 0;
        const topLimit = viewport?.offsetTop || 0;
        const width = viewport?.width || window.innerWidth;
        const height = viewport?.height || window.innerHeight;
        const panelWidth = Math.min(300, width - 24);
        const maxHeight = height - 24;
        const panelHeight = Math.min(panel.scrollHeight, maxHeight);
        setPosition({
          left: mobileGallery ? leftLimit + (width - panelWidth) / 2
            : Math.max(leftLimit + 12, Math.min(anchor.right - panelWidth, leftLimit + width - panelWidth - 12)),
          top: Math.max(topLimit + 12, Math.min(anchor.bottom + 10, topLimit + height - panelHeight - 12)),
          maxHeight,
        });
      };
      if (typeof panel.showPopover === 'function' && !panel.matches(':popover-open')) panel.showPopover();
      positionPanel();
      window.addEventListener('resize', positionPanel);
      window.addEventListener('scroll', positionPanel, true);
      window.visualViewport?.addEventListener('resize', positionPanel);
      window.visualViewport?.addEventListener('scroll', positionPanel);
      const selectedIndex = languages.findIndex(item => item.code === selectedLanguage && supported.has(item.code));
      const firstIndex = languages.findIndex(item => supported.has(item.code));
      optionRefs.current[selectedIndex < 0 ? firstIndex : selectedIndex]?.focus({ preventScroll: true });
      return () => {
        window.removeEventListener('resize', positionPanel);
        window.removeEventListener('scroll', positionPanel, true);
        window.visualViewport?.removeEventListener('resize', positionPanel);
        window.visualViewport?.removeEventListener('scroll', positionPanel);
      };
    }, [open, selectedLanguage, triggerRef, mobileGallery]);

    useEffect(() => {
      if (!open) return;
      const closeAndFocus = () => {
        onClose();
        triggerRef.current?.focus({ preventScroll: true });
      };
      const outside = event => {
        if (!panelRef.current?.contains(event.target) && !triggerRef.current?.contains(event.target)) onClose();
      };
      const escape = event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeAndFocus();
        }
      };
      const anotherPanel = event => {
        if (event.detail !== id) onClose();
      };
      document.addEventListener('pointerdown', outside);
      document.addEventListener('keydown', escape);
      window.addEventListener('ayppa-clock-panel-open', anotherPanel);
      window.dispatchEvent(new CustomEvent('ayppa-clock-panel-open', { detail: id }));
      return () => {
        document.removeEventListener('pointerdown', outside);
        document.removeEventListener('keydown', escape);
        window.removeEventListener('ayppa-clock-panel-open', anotherPanel);
      };
    }, [open, id, onClose, triggerRef]);

    if (!open) return null;
    const close = () => {
      onClose();
      triggerRef.current?.focus({ preventScroll: true });
    };
    const keyNavigation = event => {
      const enabled = optionRefs.current.filter(item => item && !item.disabled);
      const index = enabled.indexOf(document.activeElement);
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1
          : (index + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length;
        enabled[next]?.focus();
      } else if (event.key === 'Tab') {
        close();
      }
    };
    return createPortal(jsx.jsxs('div', {
      ref: panelRef, id, popover: 'manual',
      className: 'language-panel ayppa-clock-menu ayppa-clock-standard-v1',
      'data-ayppa-clock-standard': 'v1', 'data-supported-languages': [...supported].join(','),
      'data-clock-scope': mobileGallery ? scope : undefined,
      dir: selectedLanguage === 'ar-AE' ? 'rtl' : 'ltr', lang: selectedLanguage,
      style: { position: 'fixed', left: position.left, top: position.top, right: 'auto', maxHeight: position.maxHeight },
      children: [
        jsx.jsxs('div', { className: 'language-heading', children: [
          jsx.jsx('span', { children: 'AYPPA°' }),
          jsx.jsx('button', { type: 'button', 'aria-label': text.close, onClick: close, children: '×' }),
        ] }),
        jsx.jsx('h2', { id: `${id}-heading`, children: text.language }),
        jsx.jsx('div', {
          className: 'ayppa-clock-standard-options', role: 'menu', 'aria-labelledby': `${id}-heading`,
          onKeyDown: keyNavigation, children: languages.map((item, index) => jsx.jsxs('button', {
            ref: node => { optionRefs.current[index] = node; },
            type: 'button', role: 'menuitemradio', className: 'language-option',
            'aria-label': item.name, 'aria-checked': item.code === selectedLanguage,
            'aria-describedby': !supported.has(item.code) ? `${id}-unavailable` : undefined,
            disabled: !supported.has(item.code), title: !supported.has(item.code) ? unavailable[selectedLanguage] : item.name,
            lang: item.code,
            onClick: () => {
              if (!supported.has(item.code)) return;
              onSelect(item.code);
              close();
            },
            children: [
              jsx.jsx('span', { className: 'language-flag', 'aria-hidden': 'true', children: item.flag }),
              jsx.jsx('span', { className: 'language-native', dir: 'auto', children: item.name }),
              jsx.jsx('span', { className: 'language-code', dir: 'ltr', children: item.label }),
              jsx.jsx('span', { className: 'language-selected', 'aria-hidden': 'true', children: item.code === selectedLanguage ? '✓' : '' }),
            ],
          }, item.code)),
        }),
        hasUnavailable && jsx.jsx('p', { id: `${id}-unavailable`, className: 'ayppa-clock-standard-unavailable', children: unavailable[selectedLanguage] }),
        jsx.jsxs('footer', { children: [
          jsx.jsx('span', { children: localLabel }),
          jsx.jsx('time', { dateTime: time.toISOString(), children: formattedTime }),
        ] }),
      ],
    }), mobileGallery ? triggerRef.current?.closest("dialog, [data-embedded-dialog=\"true\"]") || document.body : document.body);
  };
}
