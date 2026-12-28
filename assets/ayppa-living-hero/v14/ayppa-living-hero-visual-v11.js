/* AYPPA LIVING PORTAL — apresentação privada v11 por snapshot. Não publica nem executa DOT. */
(function () {
  'use strict';
  if (window.__AYPPA_LIVING_HERO_VISUAL__) return;
  var version = 'AYPPA-LIVING-HERO-VISUAL-v11';
  var record = null;
  var words = {
    'pt-BR': ['O seu próximo capítulo', 'começa aqui.', 'Conheça os empreendimentos e explore as possibilidades do nosso acervo.', 'Construtora', 'Empreendimento', 'Acervo AYPPA'],
    'en-US': ['Your next chapter', 'starts here.', 'Discover the developments and explore the possibilities in our collection.', 'Developer', 'Development', 'AYPPA collection'],
    'es-ES': ['Tu próximo capítulo', 'empieza aquí.', 'Descubre los proyectos y explora las posibilidades de nuestro catálogo.', 'Promotora', 'Proyecto', 'Catálogo AYPPA'],
    'fr-FR': ['Votre prochain chapitre', 'commence ici.', 'Découvrez les programmes et explorez les possibilités de notre sélection.', 'Promoteur', 'Programme', 'Sélection AYPPA'],
    'de-DE': ['Ihr nächstes Kapitel', 'beginnt hier.', 'Entdecken Sie die Projekte und die Möglichkeiten unseres Portfolios.', 'Bauträger', 'Projekt', 'AYPPA-Portfolio'],
    'it-IT': ['Il tuo prossimo capitolo', 'inizia qui.', 'Scopri i progetti ed esplora le possibilità del nostro portfolio.', 'Costruttore', 'Progetto', 'Portfolio AYPPA'],
    'ar-AE': ['فصلك القادم', 'يبدأ هنا.', 'اكتشف المشاريع واستكشف الفرص ضمن مجموعتنا.', 'المطور', 'المشروع', 'مجموعة AYPPA'],
    'ru-RU': ['Ваша новая история', 'начинается здесь.', 'Откройте для себя проекты и возможности нашей коллекции.', 'Застройщик', 'Проект', 'Коллекция AYPPA']
  };
  var hero = null;
  var home = null;
  var observer = null;
  var mountObserver = null;
  var langObserver = null;
  var copy = null;
  var track = null;
  var queued = false;
  var stopped = false;

  function element(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }
  function setText(e, value) {
    if (e && e.textContent !== value) e.textContent = value;
  }
  function locale() {
    var raw = document.documentElement.lang || 'pt-BR';
    if (words[raw]) return raw;
    var prefix = raw.split('-')[0];
    return Object.keys(words).find(function (k) { return k.split('-')[0] === prefix; }) || 'pt-BR';
  }

  var fieldWords = {
    'pt-BR':['Localização','Valor · unidade','Fonte','Tabela','Condições a confirmar','Unidade','suítes','vagas'],
    'en-US':['Location','Price · unit','Source','Table','Confirm terms','Unit','suites','parking spaces'],
    'es-ES':['Ubicación','Precio · unidad','Fuente','Tabla','Confirmar condiciones','Unidad','suites','plazas'],
    'fr-FR':['Emplacement','Prix · logement','Source','Grille','Conditions à confirmer','Logement','suites','places'],
    'de-DE':['Lage','Preis · Einheit','Quelle','Preisliste','Konditionen bestätigen','Einheit','Suiten','Stellplätze'],
    'it-IT':['Posizione','Prezzo · unità','Fonte','Listino','Condizioni da confermare','Unità','suite','posti auto'],
    'ar-AE':['الموقع','السعر · الوحدة','المصدر','جدول','تأكيد الشروط','الوحدة','أجنحة','مواقف'],
    'ru-RU':['Расположение','Цена · квартира','Источник','Таблица','Условия уточняются','Квартира','спальни','парковочных места']
  };
  function absolute(value) { try { return new URL(value,location.href).href; } catch (_) { return ''; } }
  function validRecord(value) {
    if (!value || typeof value !== 'object' || !/^[a-zA-Z0-9:_-]{1,100}$/.test(String(value.projectKey||''))) return null;
    if (![value.name,value.developer,value.location].every(function(x){return typeof x==='string' && x.trim() && x.length<=180;})) return null;
    if (!Array.isArray(value.mediaSources) || !value.mediaSources.length || value.mediaSources.length>20 || value.mediaSources.some(function(x){return !/^https:\/\//.test(String(x));})) return null;
    if (!value.source || !/^\d{4}-(0[1-9]|1[0-2])$/.test(String(value.source.tableMonth||'')) || !/^https:\/\//.test(String(value.source.url||''))) return null;
    if (!value.unit || !/^[A-Za-z0-9-]{1,32}$/.test(String(value.unit.code||'')) || !Number.isFinite(value.unit.areaM2) || value.unit.areaM2<=0 || !Number.isInteger(value.unit.suites) || !Number.isInteger(value.unit.parking)) return null;
    var clean = JSON.parse(JSON.stringify(value));
    if (clean.quote && (!Number.isFinite(clean.quote.amount) || clean.quote.amount<=0 || !/^[A-Z]{3}$/.test(String(clean.quote.currency||'')))) clean.quote=null;
    if (clean.quote) { try { new Intl.NumberFormat('pt-BR',{style:'currency',currency:clean.quote.currency}).format(clean.quote.amount); } catch (_) { clean.quote=null; } }
    return clean;
  }
  function ensureRecordFields() {
    var dl=copy.querySelector('.living-property');
    ['location','quote','source'].forEach(function(key){
      if (dl.querySelector('[data-living-record-field="'+key+'"]')) return;
      var group=element('div');group.dataset.livingRecordField=key;group.hidden=true;
      group.append(element('dt'),element('dd'));dl.append(group);
    });
  }
  function recordFields(data,l) {
    var r=data.record,w=fieldWords[l];
    ['location','quote','source'].forEach(function(key){copy.querySelector('[data-living-record-field="'+key+'"]').hidden=!r;});
    if (!r) {hero.removeAttribute('data-living-record-view');return;}
    hero.dataset.livingRecordView='v11';
    var fields=copy.querySelector('.living-property');
    function field(key,label,value){var group=fields.querySelector('[data-living-record-field="'+key+'"]');group.hidden=!value;setText(group.querySelector('dt'),label);setText(group.querySelector('dd'),value||'');}
    field('location',w[0],r.location);
    field('quote',w[1]+' '+r.unit.code,r.quote?new Intl.NumberFormat(l,{style:'currency',currency:r.quote.currency}).format(r.quote.amount):'');
    var tableDate=new Date(r.source.tableMonth+'-01T12:00:00Z');
    field('source',w[2],w[3]+' '+new Intl.DateTimeFormat(l,{month:'short',year:'numeric',timeZone:'UTC'}).format(tableDate)+' · '+w[4]);
  }

  function currentProperty(img) {
    var src = img ? img.getAttribute('src') || '' : '';
    var alt = img ? img.getAttribute('alt') || '' : '';
    if(record && record.mediaSources.some(function(url){return absolute(url)===absolute(src);})) return {developer:record.developer,name:record.name,record:record};
    if (/\/r\/gandin\/dom-benedito\/fotos-25\//.test(src)) return { developer: 'GANDIN', name: 'Dom Benedito' };
    if (/\/360\/cartier\//.test(src)) return { developer: 'CNA', name: 'Cartier' };
    return { developer: '', name: alt.split(/\s*[•|]\s*/)[0] || words[locale()][5] };
  }
  function update() {
    queued = false;
    if (stopped || !hero || !hero.isConnected) return;
    var l = locale();
    var w = words[l];
    var img = hero.querySelector('.cv-hero-image img');
    var data = currentProperty(img);
    hero.setAttribute('data-living-dir', l === 'ar-AE' ? 'rtl' : 'ltr');
    copy.lang = l;
    copy.dir = l === 'ar-AE' ? 'rtl' : 'ltr';
    setText(copy.querySelector('[data-living-title]'), data.record ? data.name : w[0]);
    setText(copy.querySelector('[data-living-emphasis]'), data.record ? w[0]+' '+w[1] : w[1]);
    setText(copy.querySelector('.living-description'), data.record ? fieldWords[l][5]+' '+data.record.unit.code+' · '+new Intl.NumberFormat(l).format(data.record.unit.areaM2)+' m² · '+data.record.unit.suites+' '+fieldWords[l][6]+' · '+data.record.unit.parking+' '+fieldWords[l][7] : w[2]);
    setText(copy.querySelector('[data-living-developer-label]'), w[3]);
    setText(copy.querySelector('[data-living-project-label]'), w[4]);
    setText(copy.querySelector('[data-living-developer]'), data.developer);
    setText(copy.querySelector('[data-living-project]'), data.name);
    copy.querySelector('[data-living-developer-group]').hidden = !data.developer;
    recordFields(data,l);
    var nativeCounter = hero.querySelector('.cv-eyebrow');
    var match = nativeCounter && nativeCounter.textContent.match(/(\d+)\s*\/\s*(\d+)/);
    var selected = match ? Number(match[1]) : 1;
    var total = match ? Math.min(20, Math.max(1, Number(match[2]))) : 1;
    while (track.children.length > total) track.lastElementChild.remove();
    while (track.children.length < total) track.appendChild(element('span'));
    Array.prototype.forEach.call(track.children, function (item, index) {
      var value = index + 1 === selected ? 'true' : 'false';
      if (item.getAttribute('data-active') !== value) item.setAttribute('data-active', value);
    });
  }
  function queueUpdate() {
    if (!queued && !stopped) {
      queued = true;
      window.requestAnimationFrame(update);
    }
  }
  function cleanHero() {
    if (observer) observer.disconnect();
    if (copy) copy.remove();
    if (track) track.remove();
    if (hero) {
      hero.removeAttribute('data-ayppa-living-visual');
      hero.removeAttribute('data-living-dir');
      hero.removeAttribute('data-living-record-view');
    }
    if (home) home.removeAttribute('data-ayppa-living-home');
    hero = null;
    home = null;
  }
  function mount() {
    if (stopped) return;
    var found = document.querySelector('.cv-home > .cv-hero');
    if (found === hero && found && found.isConnected) return;
    cleanHero();
    if (!found) return;
    hero = found;
    home = hero.parentElement;
    hero.setAttribute('data-ayppa-living-visual', 'v1');
    home.setAttribute('data-ayppa-living-home', 'v1');
    copy = element('section', 'living-copy');
    copy.setAttribute('data-living-owned', 'true');
    copy.setAttribute('data-ayppa-no-translate', 'true');
    copy.setAttribute('translate', 'no');
    var heading = element('h1', 'living-heading');
    var first = element('span');
    first.setAttribute('data-living-title', '');
    var second = element('em');
    second.setAttribute('data-living-emphasis', '');
    heading.append(first, second);
    var description = element('p', 'living-description');
    var info = element('dl', 'living-property');
    ['developer', 'project'].forEach(function (field) {
      var group = element('div');
      group.setAttribute('data-living-' + field + '-group', '');
      var label = element('dt');
      label.setAttribute('data-living-' + field + '-label', '');
      var value = element('dd');
      value.setAttribute('data-living-' + field, '');
      group.append(label, value);
      info.appendChild(group);
    });
    copy.append(heading, description, info);
    ensureRecordFields();
    track = element('div', 'living-position');
    track.setAttribute('data-living-owned', 'true');
    track.setAttribute('aria-hidden', 'true');
    hero.append(track, copy);
    update();
    observer = new MutationObserver(function (records) {
      if (records.some(function (record) {
        var target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        return target && !target.closest('[data-living-owned]');
      })) queueUpdate();
    });
    observer.observe(hero, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['src', 'alt'] });
  }
  function start() {
    mount();
    mountObserver = new MutationObserver(function () {
      if (!hero || !hero.isConnected) mount();
    });
    mountObserver.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    langObserver = new MutationObserver(queueUpdate);
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  window.__AYPPA_LIVING_HERO_VISUAL__ = {
    version: version,
    refresh: queueUpdate,
    setRecord: function(value) { record=validRecord(value);queueUpdate();return {accepted:!!record,backendWrites:false,fetchesData:false}; },
    clearRecord: function(){record=null;queueUpdate();},
    getStatus: function () {
      return { version: version, recordConfigured:!!record, recordProjectKey:record?record.projectKey:null, fetchesData:false, mounted: !!hero && hero.isConnected, locale: locale(), changesPhotos: false,
        createsVideo: false, createsLink: false, ownsTimer: false, changesBrain: false, backendWrites: false };
    },
    destroy: function () {
      stopped = true;
      if (mountObserver) mountObserver.disconnect();
      if (langObserver) langObserver.disconnect();
      cleanHero();
      delete window.__AYPPA_LIVING_HERO_VISUAL__;
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
