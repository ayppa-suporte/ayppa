/* AYPPA vitrine — só front interno hero grande (1334x400 fixo visível), resto intacto.
   Voltar: remover este script de crm/index.html ou abrir /crm?hero=antigo. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/crm') return;
  if (new URLSearchParams(location.search).get('hero') === 'antigo') return;

  var slides = [
    { match: 'dom-benedito', kicker: 'EM DESTAQUE • CARROSSEL 1/2',
      title: 'Onde o mar <em>encontra o seu</em><br>novo capítulo.',
      sub: 'Residências de alto padrão em localização privilegiada.',
      dev: 'GANDIN', name: 'Residencial Dom Benedito', place: 'Acervo AYPPA • curadoria' },
    { match: 'showcase', kicker: 'EM DESTAQUE • CARROSSEL 2/2',
      title: 'Viver bem <em>começa</em><br>na escolha certa.',
      sub: 'Empreendimentos selecionados para morar e investir.',
      dev: 'GANDIN', name: 'Villa Maiorca', place: 'Acervo AYPPA • curadoria' }
  ];

  var css = [
    '@media (min-width:701px){',
    '.crm-vitrine-page .cv-home.ayppa-hero-home{grid-template-rows:400px 36px 26px minmax(120px,1fr)!important}',
    '.crm-vitrine-page .cv-hero.ayppa-hero-new{grid-row:1!important;width:min(1334px,calc(100vw - 32px))!important;height:400px!important;min-height:400px!important;margin:10px 0 0 calc((100% - min(1334px,calc(100vw - 32px))) / 2)!important;transform:none!important;border:1px solid #d4af37!important;border-radius:12px!important;overflow:hidden!important;z-index:2;background:#051120}',
    '.ayppa-hero-new .cv-eyebrow{display:none!important}',
    '.ayppa-hero-new .cv-hero-image img{object-fit:cover!important;object-position:center 58%!important;animation:ayppaHeroZoom 6s ease-out forwards}',
    '@keyframes ayppaHeroZoom{from{transform:scale(1.02)}to{transform:scale(1.1)}}',
    '.ayppa-hero-new .cv-hero-image:after{background:linear-gradient(90deg,rgba(5,17,32,.96) 0%,rgba(5,17,32,.82) 28%,rgba(5,17,32,.18) 58%,rgba(5,17,32,0) 78%),linear-gradient(0deg,rgba(5,17,32,.55),transparent 45%)!important}',
    '.ayppa-hero-copy{position:absolute;left:56px;top:38px;width:500px;max-width:46%;z-index:3;color:#f5f1eb;font-family:Georgia,"Times New Roman",serif;text-shadow:0 2px 14px #000;pointer-events:none}',
    '.ayppa-hero-copy a{pointer-events:auto}',
    '.ayppa-hero-bars{display:flex;gap:8px;width:430px;max-width:100%;margin-bottom:16px;align-items:center}',
    '.ayppa-hero-bars .n{font-family:Arial,sans-serif;font-size:10px;letter-spacing:.18em;color:#e8c877;margin-right:4px}',
    '.ayppa-hero-bar{height:3px;flex:1;background:rgba(255,255,255,.45);overflow:hidden}',
    '.ayppa-hero-bar i{display:block;height:100%;width:0;background:#e8c877}',
    '.ayppa-hero-bar.done i{width:100%}',
    '.ayppa-hero-bar.on i{animation:ayppaHeroProgress 6s linear forwards}',
    '@keyframes ayppaHeroProgress{from{width:0}to{width:100%}}',
    '.ayppa-hero-kicker{font-family:Arial,sans-serif;font-size:11px;letter-spacing:.28em;color:#e8c877}',
    '.ayppa-hero-copy h1{font-size:48px;line-height:1.05;font-weight:400;margin:10px 0}',
    '.ayppa-hero-copy h1 em{color:#e8c877}',
    '.ayppa-hero-copy p{font-family:Arial,sans-serif;font-size:15px;line-height:1.45;color:#eee8da;max-width:340px;margin:0}',
    '.ayppa-hero-meta{font-family:Arial,sans-serif;font-size:10px;letter-spacing:.18em;color:#d8c58d;margin-top:18px}',
    '.ayppa-hero-meta b{display:block;font-family:Georgia,serif;font-size:21px;letter-spacing:0;color:#fff;margin:2px 0 8px}',
    '.ayppa-hero-actions{display:flex;gap:12px;margin-top:12px;font-family:Arial,sans-serif}',
    '.ayppa-hero-actions a{text-decoration:none;border-radius:20px;padding:11px 22px;font-size:14px}',
    '.ayppa-hero-gold{background:linear-gradient(#f0d48a,#c9a24b);color:#051120;font-weight:700}',
    '.ayppa-hero-ghost{border:1px solid #e8c877;color:#fff;background:rgba(5,17,32,.35)}',
    '.ayppa-hero-new .cv-hero-controls{position:absolute!important;right:22px!important;top:150px!important;left:auto!important;display:grid!important;gap:12px!important;z-index:4}',
    '.ayppa-hero-new .cv-hero-controls button{width:42px!important;height:42px!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.7)!important;background:rgba(5,17,32,.45)!important;color:#fff!important}',
    '.ayppa-hero-new .cv-hero-footnote{left:auto!important;right:76px!important;bottom:16px!important;z-index:4}',
    '.ayppa-hero-new .cv-hero-footnote span{display:none!important}',
    '.ayppa-hero-mona{position:absolute;right:34px;bottom:20px;z-index:3;text-align:center;font-family:Arial,sans-serif;font-size:11px;color:#f5f1eb;pointer-events:none}',
    '.ayppa-hero-mona img{width:84px;height:84px;border-radius:50%;object-fit:cover;border:2px solid #e8c877;display:block}',
    '.ayppa-hero-mona span{display:block;background:#0a2140;border:1px solid #d4af37;border-radius:12px;padding:4px 10px;margin-top:-8px}',
    '}'
  ].join('\n');

  function slideFor(img) {
    var src = (img && img.getAttribute('src')) || '';
    for (var i = 0; i < slides.length; i++) if (src.indexOf(slides[i].match) >= 0) return i;
    return 0;
  }

  function mount() {
    var hero = document.querySelector('.crm-vitrine-page .cv-hero');
    if (!hero) return false;
    if (hero.classList.contains('ayppa-hero-new')) return true;
    if (!document.getElementById('ayppa-vitrine-hero-style')) {
      var style = document.createElement('style');
      style.id = 'ayppa-vitrine-hero-style';
      style.textContent = css;
      document.head.appendChild(style);
    }
    hero.classList.add('ayppa-hero-new');
    var home = hero.closest('.cv-home');
    if (home) home.classList.add('ayppa-hero-home');

    var copy = document.createElement('div');
    copy.className = 'ayppa-hero-copy';
    copy.innerHTML =
      '<div class="ayppa-hero-bars"><span class="n"></span>' +
      slides.map(function () { return '<span class="ayppa-hero-bar"><i></i></span>'; }).join('') + '</div>' +
      '<div class="ayppa-hero-kicker"></div><h1></h1><p></p>' +
      '<div class="ayppa-hero-meta">DESENVOLVEDOR<b class="dev"></b>EMPREENDIMENTO<b class="name"></b><span class="place"></span></div>' +
      '<div class="ayppa-hero-actions"><a class="ayppa-hero-gold" href="/crm/construtoras/gandim">Ver unidades →</a>' +
      '<a class="ayppa-hero-ghost" href="/crm/construtoras/gandim">◎ Viver 1 dia aqui</a></div>';
    hero.appendChild(copy);

    var mona = document.createElement('div');
    mona.className = 'ayppa-hero-mona';
    mona.innerHTML = '<img src="/assets/ayppa-mago-avatar-9FuQeY-3.webp" alt="AMONNA"><span>Mona<br>Assistente AYPPA</span>';
    hero.appendChild(mona);

    var img = hero.querySelector('.cv-hero-image img');
    function render() {
      var idx = slideFor(img), s = slides[idx];
      copy.querySelector('.n').textContent = '0' + (idx + 1) + ' — 02';
      copy.querySelector('.ayppa-hero-kicker').textContent = s.kicker;
      copy.querySelector('h1').innerHTML = s.title;
      copy.querySelector('p').textContent = s.sub;
      copy.querySelector('.dev').textContent = s.dev;
      copy.querySelector('.name').textContent = s.name;
      copy.querySelector('.place').textContent = s.place;
      copy.querySelectorAll('.ayppa-hero-bar').forEach(function (bar, j) {
        bar.className = 'ayppa-hero-bar' + (j < idx ? ' done' : j === idx ? ' on' : '');
        var fill = bar.querySelector('i');
        fill.replaceWith(fill.cloneNode());
      });
    }
    render();
    var timer = null, paused = false;
    function arm() { clearTimeout(timer); if (!paused) timer = setTimeout(function () { var b = hero.querySelector('.cv-next'); if (b) b.click(); }, 6000); }
    hero.addEventListener('pointerenter', function () { paused = true; clearTimeout(timer); });
    hero.addEventListener('pointerleave', function () { paused = false; arm(); });
    arm();
    if (img) new MutationObserver(function () { render(); if (img) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; } arm(); }).observe(img, { attributes: true, attributeFilter: ['src'] });

    var startX = null;
    hero.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    hero.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) <= 45) return;
      var btn = hero.querySelector(dx < 0 ? '.cv-next' : '.cv-previous');
      if (btn) btn.click();
    });
    return true;
  }

  if (!mount()) {
    var tries = 0;
    var iv = setInterval(function () { if (mount() || ++tries > 60) clearInterval(iv); }, 250);
    new MutationObserver(function () { if (mount()) this.disconnect(); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
})();
