/* AYPPA vitrine viva v1 — camada reversível sobre /crm.
   Voltar: remover este script do index.html ou abrir /crm?vitrine=antiga. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/crm') return;
  if (new URLSearchParams(location.search).get('vitrine') === 'antiga') return;
  if (document.getElementById('ayppa-vitrine-viva')) return;

  var DURATION = 6000;
  var slides = [
    { img:'/r/gandin/dom-benedito/fotos-25/foto-01.jpg', kicker:'EM DESTAQUE • CARROSSEL 1/5', title:'Onde o mar <em>encontra o seu</em><br>novo capítulo.', sub:'Residências de alto padrão em localização privilegiada.', dev:'GANDIN', name:'Residencial Dom Benedito', place:'Acervo AYPPA • curadoria', href:'/crm/construtoras/gandim' },
    { img:'/assets/crm/stores/gandim/showcase.jpg', kicker:'EM DESTAQUE • CARROSSEL 2/5', title:'Viver bem <em>começa</em><br>na escolha certa.', sub:'Empreendimentos selecionados para morar e investir.', dev:'GANDIN', name:'Villa Maiorca', place:'Acervo AYPPA • curadoria', href:'/crm/construtoras/gandim' },
    { img:'/assets/crm/vitrine/real/construtoras-01.webp', kicker:'EM DESTAQUE • CARROSSEL 3/5', title:'Construtoras <em>curadas</em>,<br>projetos reais.', sub:'Lojas oficiais reunidas numa vitrine global.', dev:'AYPPA° VITRINE', name:'Construtoras', place:'Brasil • portfólio em curadoria', href:'/crm/construtoras' },
    { img:'/assets/crm/vitrine/real/industrial-01.webp', kicker:'EM DESTAQUE • CARROSSEL 4/5', title:'Industrial <em>galpões</em><br>e salas.', sub:'Espaços comerciais para operar e crescer.', dev:'AYPPA° VITRINE', name:'Industrial • Galpões', place:'Oportunidades comerciais', href:'/crm/mercados' },
    { img:'/assets/crm/vitrine/real/terrenos-01.webp', kicker:'EM DESTAQUE • CARROSSEL 5/5', title:'Terrenos <em>planejados</em><br>para o futuro.', sub:'Loteamentos selecionados com visão de valorização.', dev:'AYPPA° VITRINE', name:'Loteamentos • Terrenos', place:'Oportunidades em curadoria', href:'/crm/mercados' }
  ];

  var css = `
  #ayppa-vitrine-viva{position:fixed;inset:0;z-index:2147483000;background:#051120 url('/assets/leather-navy-estate.webp') center/920px repeat;color:#f5f1eb;font-family:Georgia,'Times New Roman',serif;overflow:auto}
  #ayppa-vitrine-viva *{box-sizing:border-box}
  .avv-nav{height:44px;display:flex;align-items:center;gap:28px;padding:0 16px;background:rgba(5,17,32,.96);border-bottom:1px solid rgba(212,175,55,.35);font-family:Arial,sans-serif}
  .avv-logo{color:#e8c877;font-family:Georgia,serif;font-size:25px;letter-spacing:.08em;line-height:.8}.avv-logo small{display:block;font-size:8px;letter-spacing:.42em}
  .avv-tag{font-size:11px;color:#d8d2c4;border-left:1px solid #8a7134;padding-left:14px}
  .avv-links{margin-left:auto;display:flex;gap:24px;font-size:12px}.avv-links a{color:#f5f1eb;text-decoration:none}.avv-links a:first-child{color:#e8c877;border-bottom:2px solid #d4af37;padding-bottom:5px}
  .avv-return{background:linear-gradient(#f0d48a,#c9a24b);color:#051120;border:0;border-radius:18px;padding:7px 16px;font-weight:700;cursor:pointer}
  .avv-wrap{width:min(1334px,calc(100vw - 32px));margin:0 auto}
  .avv-hero{position:relative;width:1334px;max-width:100%;height:400px;overflow:hidden;background:#051120;touch-action:pan-y;cursor:grab}
  .avv-hero:active{cursor:grabbing}
  .avv-slide{position:absolute;inset:0;opacity:0;transition:opacity .7s ease;pointer-events:none}
  .avv-slide.on{opacity:1;pointer-events:auto}
  .avv-slide img,.avv-slide video{width:100%;height:100%;object-fit:cover;display:block}
  .avv-slide img{animation:avvAlive 6s ease-in-out infinite alternate}
  @keyframes avvAlive{from{transform:scale(1.02) translateX(-.6%)}to{transform:scale(1.09) translateX(.8%)}}
  .avv-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,17,32,.96) 0%,rgba(5,17,32,.82) 28%,rgba(5,17,32,.18) 58%,rgba(5,17,32,0) 78%),linear-gradient(0deg,rgba(5,17,32,.55),transparent 45%)}
  .avv-copy{position:absolute;left:54px;top:42px;width:470px;text-shadow:0 2px 14px #000}
  .avv-bars{display:flex;gap:8px;width:430px;margin-bottom:18px}.avv-bar{height:3px;flex:1;background:rgba(255,255,255,.45);overflow:hidden}.avv-bar i{display:block;height:100%;width:0;background:#e8c877}
  .avv-bar.done i{width:100%}.avv-bar.on i{animation:avvProgress 6s linear forwards}
  @keyframes avvProgress{from{width:0}to{width:100%}}
  .avv-kicker{font-family:Arial,sans-serif;font-size:11px;letter-spacing:.28em;color:#e8c877}
  .avv-copy h1{font-size:43px;line-height:1.05;font-weight:400;margin:12px 0}.avv-copy h1 em{color:#e8c877}
  .avv-copy p{font-family:Arial,sans-serif;font-size:14px;line-height:1.45;color:#eee8da;max-width:340px}
  .avv-meta{font-family:Arial,sans-serif;font-size:11px;letter-spacing:.18em;color:#d8c58d;margin-top:18px}.avv-meta b{display:block;font-family:Georgia,serif;font-size:20px;letter-spacing:0;color:#fff;margin:3px 0 10px}
  .avv-actions{display:flex;gap:12px;margin-top:16px;font-family:Arial,sans-serif}.avv-actions a{text-decoration:none;border-radius:20px;padding:9px 18px;font-size:13px}
  .avv-gold{background:linear-gradient(#f0d48a,#c9a24b);color:#051120;font-weight:700}.avv-ghost{border:1px solid #e8c877;color:#fff;background:rgba(5,17,32,.35)}
  .avv-arrows{position:absolute;right:22px;top:150px;display:grid;gap:12px}.avv-arrows button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(5,17,32,.45);color:#fff;font-size:22px;cursor:pointer}
  .avv-mona{position:absolute;right:34px;bottom:24px;text-align:center;font-family:Arial,sans-serif;font-size:11px}.avv-mona img{width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #e8c877}.avv-mona span{display:block;background:#0a2140;border:1px solid #d4af37;border-radius:12px;padding:4px 10px;margin-top:-8px}
  .avv-ticker{height:26px;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:0 22px;background:#051120;border-block:1px solid rgba(212,175,55,.35);font-family:Arial,sans-serif;font-size:10px;letter-spacing:.22em;color:#d8c58d;white-space:nowrap;overflow:hidden}
  .avv-grid{display:grid;grid-template-columns:358px repeat(3,313px);gap:12px;height:264px;margin-top:8px}
  .avv-card{position:relative;overflow:hidden;border:1px solid rgba(212,175,55,.55);border-radius:10px;background:#051120;color:#fff;text-decoration:none}
  .avv-card>img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s}.avv-card:hover>img{transform:scale(1.05)}
  .avv-card .avv-cardshade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,17,32,.96),rgba(5,17,32,.08) 62%)}
  .avv-cardcopy{position:absolute;left:20px;right:20px;bottom:18px}.avv-cardcopy small{font-family:Arial,sans-serif;font-size:9px;letter-spacing:.25em;color:#e8c877}.avv-cardcopy h2{font-size:27px;line-height:1.05;font-weight:400;margin:6px 0}.avv-cardcopy p{font-family:Arial,sans-serif;font-size:11px;color:#ddd6c8;margin:0}
  .avv-access{position:absolute;right:16px;bottom:16px;background:linear-gradient(#f0d48a,#c9a24b);color:#051120;border-radius:16px;padding:7px 14px;font-family:Arial,sans-serif;font-size:12px;font-weight:700}
  .avv-map{padding:24px;background:radial-gradient(circle at 72% 42%,rgba(212,175,55,.28),transparent 34%),#051120 url('/assets/leather-navy-estate.webp') center/620px repeat}
  .avv-map h2{font-size:34px;line-height:1.05;font-weight:400;margin:10px 0}.avv-map h2 em{color:#e8c877}.avv-map p{font-family:Arial,sans-serif;font-size:12px;color:#ddd6c8;max-width:190px}
  .avv-brazil{position:absolute;right:8px;top:18px;width:205px;height:180px;opacity:.95}
  .avv-stats{position:absolute;left:18px;right:18px;bottom:16px;display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:8px;font-family:Arial,sans-serif}.avv-stats div{border:1px solid rgba(212,175,55,.45);border-radius:7px;padding:8px;background:rgba(5,17,32,.72)}.avv-stats b{font-size:15px}.avv-stats span{display:block;font-size:9px;color:#cfc7b6;margin-top:2px}
  .avv-edit{position:fixed;right:16px;bottom:16px;z-index:2;width:330px;background:#f5f1eb;color:#051120;border-radius:14px;padding:16px;font-family:Arial,sans-serif;box-shadow:0 18px 50px #000}.avv-edit label{font-weight:700;font-size:13px}.avv-edit input{width:100%;margin:8px 0;padding:9px}.avv-edit button{background:#051120;color:#e8c877;border:0;border-radius:16px;padding:9px 16px;cursor:pointer}
  @media(max-width:1100px){.avv-links,.avv-tag{display:none}.avv-hero{height:430px}.avv-copy{left:24px;top:28px;width:min(470px,86vw)}.avv-grid{grid-template-columns:1fr 1fr;height:auto}.avv-card{height:264px}.avv-ticker{justify-content:flex-start}}
  @media(max-width:640px){.avv-grid{grid-template-columns:1fr}.avv-copy h1{font-size:34px}.avv-bars{width:82vw}.avv-mona{display:none}}`;

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function heroVideo(){ try { return localStorage.getItem('ayppaHeroVideoUrl') || (window.AYPPA_HERO_VIDEO_URL || ''); } catch(e){ return window.AYPPA_HERO_VIDEO_URL || ''; } }

  function mount(){
    if (!document.body || document.getElementById('ayppa-vitrine-viva')) return;
    var style=document.createElement('style'); style.id='ayppa-vitrine-viva-style'; style.textContent=css; document.head.appendChild(style);
    var root=document.createElement('main'); root.id='ayppa-vitrine-viva'; root.setAttribute('aria-label','Vitrine AYPPA');
    var video=heroVideo();
    root.innerHTML =
      '<nav class="avv-nav"><div class="avv-logo">AYPPA°<small>VITRINE</small></div><div class="avv-tag">Portal Global • Technology Platform</div>' +
      '<div class="avv-links"><a href="/crm">Início</a><a href="/crm/construtoras">Empreendimentos</a><a href="/crm/construtoras">Construtoras</a><a href="/crm/mercados">Industrial</a><a href="/crm/mercados">Loteamentos</a><a href="/crm/mercados">Investidor</a><a href="/portal">Sobre</a></div>' +
      '<button class="avv-return" type="button">‹ Retornar</button></nav>' +
      '<div class="avv-wrap"><section class="avv-hero" aria-label="Destaques">' +
      slides.map(function(s,i){
        var media=(i===0 && video) ? '<video autoplay muted loop playsinline preload="metadata" poster="'+esc(s.img)+'" src="'+esc(video)+'"></video>' : '<img src="'+esc(s.img)+'" alt="">';
        return '<article class="avv-slide'+(i===0?' on':'')+'">'+media+'<div class="avv-shade"></div><div class="avv-copy">' +
          '<div class="avv-bars">'+slides.map(function(_,j){return '<span class="avv-bar'+(j<i?' done':j===i?' on':'')+'"><i></i></span>';}).join('')+'</div>' +
          '<div class="avv-kicker">'+esc(s.kicker)+'</div><h1>'+s.title+'</h1><p>'+esc(s.sub)+'</p>' +
          '<div class="avv-meta">DESENVOLVEDOR<b>'+esc(s.dev)+'</b>EMPREENDIMENTO<b>'+esc(s.name)+'</b>'+esc(s.place)+'</div>' +
          '<div class="avv-actions"><a class="avv-gold" href="'+esc(s.href)+'">Ver unidades →</a><a class="avv-ghost" href="'+esc(s.href)+'">◎ Viver 1 dia aqui</a></div></div></article>';
      }).join('') +
      '<div class="avv-arrows"><button type="button" data-dir="-1" aria-label="Anterior">‹</button><button type="button" data-dir="1" aria-label="Próximo">›</button></div>' +
      '<div class="avv-mona"><img src="/assets/ayppa-mago-avatar-9FuQeY-3.webp" alt="AMONNA"><span>Mona<br>Assistente AYPPA</span></div></section>' +
      '<div class="avv-ticker"><span>GANDIN</span><span>•</span><span>CNA</span><span>•</span><span>GESSELE</span><span>•</span><span>JLC</span><span>•</span><span>KADA</span><span>•</span><span>MAYBELLY</span><span>•</span><span>DALLO</span><span>•</span><span>SANTANA</span><span>•</span><span>12 MARCAS CURADAS</span></div>' +
      '<section class="avv-grid">' +
      '<a class="avv-card avv-map" href="/mapa-global"><svg class="avv-brazil" viewBox="0 0 220 190" aria-hidden="true"><path d="M48 38 L88 18 L128 28 L166 52 L184 92 L158 128 L132 168 L104 150 L72 142 L42 108 L30 66 Z" fill="rgba(212,175,55,.08)" stroke="#d4af37" stroke-width="1.5"/><g fill="#f0d48a"><circle cx="150" cy="62" r="4"/><circle cx="126" cy="96" r="4"/><circle cx="104" cy="126" r="4"/><circle cx="82" cy="78" r="3"/><circle cx="142" cy="132" r="3"/></g><g fill="#f5f1eb" font-family="Arial" font-size="9"><text x="158" y="60">Nordeste</text><text x="132" y="94">São Paulo</text><text x="112" y="146">Centro-Oeste</text></g></svg>' +
      '<div class="avv-kicker">MAPA GLOBAL DIGITAL TWIN</div><h2>Onde tem<br><em>oportunidade</em><br>agora</h2><p>Presença nacional com inteligência de dados para você investir melhor.</p>' +
      '<div class="avv-stats"><div><b>Brasil</b><span>acervo em curadoria</span></div><div><b>Global</b><span>vitrine AYPPA°</span></div><div><b>Dados</b><span>oportunidade em tempo real</span></div></div></a>' +
      '<a class="avv-card" href="/crm/construtoras"><img src="/assets/crm/vitrine/real/construtoras-01.webp" alt=""><div class="avv-cardshade"></div><div class="avv-cardcopy"><small>CONSTRUTORAS</small><h2>Construtoras</h2><p>Lojas e empreendimentos curados</p></div><span class="avv-access">Acessar →</span></a>' +
      '<a class="avv-card" href="/crm/mercados"><img src="/assets/crm/vitrine/real/industrial-01.webp" alt=""><div class="avv-cardshade"></div><div class="avv-cardcopy"><small>INDUSTRIAL • GALPÕES E SALAS</small><h2>Industrial galpões<br>e salas</h2><p>Galpões e salas comerciais</p></div><span class="avv-access">Acessar →</span></a>' +
      '<a class="avv-card" href="/crm/mercados"><img src="/assets/crm/vitrine/real/terrenos-01.webp" alt=""><div class="avv-cardshade"></div><div class="avv-cardcopy"><small>LOTEAMENTOS • TERRENOS E LOTES</small><h2>Loteamentos<br>terrenos e lotes</h2><p>Loteamentos planejados</p></div><span class="avv-access">Acessar →</span></a>' +
      '</section></div>';
    document.body.appendChild(root);
    document.documentElement.style.overflow='hidden';

    var idx=0, timer=null, paused=false;
    var slideEls=[].slice.call(root.querySelectorAll('.avv-slide'));
    function show(n){
      idx=(n+slides.length)%slides.length;
      slideEls.forEach(function(el,i){
        el.classList.toggle('on',i===idx);
        el.querySelectorAll('.avv-bar').forEach(function(bar,j){
          bar.className='avv-bar'+(j<idx?' done':j===idx?' on':'');
          var fill=bar.querySelector('i'); var clone=fill.cloneNode(); fill.replaceWith(clone);
        });
        var v=el.querySelector('video'); if(v){ if(i===idx){v.muted=true; v.play().catch(function(){});} else v.pause(); }
      });
      restart();
    }
    function restart(){ clearTimeout(timer); if(!paused) timer=setTimeout(function(){show(idx+1);},DURATION); }
    root.querySelectorAll('.avv-arrows button').forEach(function(b){b.addEventListener('click',function(){show(idx+Number(b.dataset.dir));});});
    root.querySelector('.avv-return').addEventListener('click',function(){location.href='/portal';});
    var hero=root.querySelector('.avv-hero'), startX=null;
    hero.addEventListener('pointerdown',function(e){startX=e.clientX;});
    hero.addEventListener('pointerup',function(e){ if(startX===null)return; var dx=e.clientX-startX; startX=null; if(Math.abs(dx)>45) show(idx+(dx<0?1:-1)); });
    hero.addEventListener('mouseenter',function(){paused=true;clearTimeout(timer);});
    hero.addEventListener('mouseleave',function(){paused=false;show(idx);});
    document.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(idx+1); if(e.key==='ArrowLeft')show(idx-1);});
    restart();

    if (new URLSearchParams(location.search).get('editar')==='hero') {
      var edit=document.createElement('form'); edit.className='avv-edit';
      edit.innerHTML='<label for="avv-video-url">Vídeo do hero (MP4)</label><input id="avv-video-url" type="url" placeholder="https://.../hero.mp4" value="'+esc(video)+'"><label for="avv-video-file">ou subir MP4 curtinho</label><input id="avv-video-file" type="file" accept="video/mp4,video/webm"><button type="submit">Salvar vídeo do hero</button><p>Sem vídeo, a foto fica viva em movimento. URL salva neste aparelho; arquivo vale nesta sessão.</p>';
      root.appendChild(edit);
      edit.addEventListener('submit',function(e){
        e.preventDefault();
        var file=edit.querySelector('#avv-video-file').files[0];
        var url=file ? URL.createObjectURL(file) : edit.querySelector('#avv-video-url').value.trim();
        if(!file){ try{ url ? localStorage.setItem('ayppaHeroVideoUrl',url) : localStorage.removeItem('ayppaHeroVideoUrl'); }catch(err){} }
        var first=slideEls[0]; var img=first.querySelector('img,video');
        if(url){ var v=document.createElement('video'); v.autoplay=true; v.muted=true; v.loop=true; v.playsInline=true; v.src=url; img.replaceWith(v); v.play().catch(function(){}); }
        edit.remove(); show(0);
      });
    }
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
})();
