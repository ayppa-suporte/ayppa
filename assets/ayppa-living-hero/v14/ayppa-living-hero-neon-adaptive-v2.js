/* AYPPA — v2 privada: contraste local por linha. Sem rede, player, escrita ou serviço externo. */
(function(){
  'use strict';
  if(window.__AYPPA_LIVING_NEON_ADAPTIVE__)return;
  const query=window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('2d',{willReadFrequently:true});
  const vars=['--living-neon-top','--living-neon-mid','--living-neon-deep','--living-neon-end','--living-neon-glow','--living-signature-color','--living-signature-glow','--living-signature-shadow-alpha','--living-signature-outline','--living-signature-shadow'];
  let active=true,timer=null,hero=null,media=null,key=null,stream=null,oldMode=null,blocked=false,smooth=null,lastVideoTime=null;
  let saved=new Map(),regions=new Map();
  let signatureMode='white-demo';
  const state={mode:'waiting',samples:0,updates:0,reason:null,mediaKind:null,intervalMs:250,lastRGB:null,lastPalette:null,signatureRegions:[]};
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const rgb=a=>'rgb('+a.map(x=>Math.round(clamp(x,0,255))).join(',')+')';
  function luminance(a){const v=a.map(x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4);});return .2126*v[0]+.7152*v[1]+.0722*v[2];}
  const contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  function remember(node,names){const map=new Map();names.forEach(name=>map.set(name,[node.style.getPropertyValue(name),node.style.getPropertyPriority(name)]));return map;}
  function restore(node,map){map.forEach((v,n)=>{if(v[0])node.style.setProperty(n,v[0],v[1]);else node.style.removeProperty(n);});}
  function clearRegions(){regions.forEach((r,n)=>restore(n,r.saved));regions.clear();state.signatureRegions=[];}
  function restoreVars(){if(hero)restore(hero,saved);clearRegions();}
  function release(){
    if(hero){restoreVars();if(oldMode===null)hero.removeAttribute('data-living-neon-mode');else hero.setAttribute('data-living-neon-mode',oldMode);}
    hero=media=key=stream=null;oldMode=null;saved=new Map();blocked=false;smooth=null;lastVideoTime=null;
  }
  function mode(value,reason){state.mode=value;state.reason=reason||null;if(hero&&hero.dataset.livingNeonMode!==value)hero.dataset.livingNeonMode=value;}
  function bind(h,m){
    if(hero!==h){release();hero=h;oldMode=h.getAttribute('data-living-neon-mode');saved=remember(h,vars);}
    const nextKey=m.currentSrc||m.getAttribute('src')||'',nextStream=m.srcObject||null;
    if(media!==m||key!==nextKey||stream!==nextStream){restoreVars();media=m;key=nextKey;stream=nextStream;blocked=false;smooth=null;lastVideoTime=null;mode('waiting');}
  }
  function read(rect,nw,nh,mr){
    const style=getComputedStyle(media),contain=style.objectFit==='contain';
    const scale=(contain?Math.min:Math.max)(mr.width/nw,mr.height/nh);
    const pos=style.objectPosition.split(' '),point=(v,f)=>v&&v.endsWith('%')?parseFloat(v)/100:f;
    const ox=(mr.width-nw*scale)*point(pos[0],.5),oy=(mr.height-nh*scale)*point(pos[1],.5);
    const sx=clamp((rect.left-mr.left-ox)/scale,0,nw-1),sy=clamp((rect.top-mr.top-oy)/scale,0,nh-1);
    const sw=Math.max(1,Math.min(rect.width/scale,nw-sx)),sh=Math.max(1,Math.min(rect.height/scale,nh-sy));
    canvas.width=32;canvas.height=16;
    context.drawImage(media,sx,sy,sw,sh,0,0,32,16);
    const pixels=context.getImageData(0,0,32,16).data;
    let sum=[0,0,0],lights=[];
    for(let i=0;i<pixels.length;i+=4){if(pixels[i+3]<128)continue;const a=[pixels[i],pixels[i+1],pixels[i+2]];a.forEach((v,j)=>sum[j]+=v);lights.push(luminance(a));}
    if(!lights.length)return null;
    lights.sort((a,b)=>a-b);
    return{rgb:sum.map(x=>x/lights.length),p15:lights[Math.floor((lights.length-1)*.15)],p85:lights[Math.floor((lights.length-1)*.85)]};
  }
  function signature(nodes,nw,nh,mr){
    const light=[250,247,240],dark=[49,37,20],ll=luminance(light),dl=luminance(dark),out=[];
    regions.forEach((r,n)=>{if(!nodes.includes(n)){restore(n,r.saved);regions.delete(n);}});
    nodes.forEach(node=>{
      const rect=node.getBoundingClientRect();if(!rect.width||!rect.height)return;
      const data=read(rect,nw,nh,mr);if(!data)return;
      let entry=regions.get(node);
      if(!entry){entry={saved:remember(node,['--living-signature-color','--living-signature-outline','--living-signature-shadow']),tone:null};regions.set(node,entry);}
      const lightScore=contrast(ll,data.p85),darkScore=contrast(dl,data.p15);
      if(!entry.tone)entry.tone=darkScore>lightScore?'dark':'light';
      else if(entry.tone==='light'&&darkScore>lightScore*1.18)entry.tone='dark';
      else if(entry.tone==='dark'&&lightScore>darkScore*1.18)entry.tone='light';
      const isDark=signatureMode==='adaptive'&&entry.tone==='dark';
      const palette={'--living-signature-color':rgb(isDark?dark:light),'--living-signature-outline':isDark?'rgba(248,225,171,.8)':'rgba(12,22,32,.94)','--living-signature-shadow':isDark?'0 1px 0 rgba(255,239,190,.88),0 2px 2px rgba(0,0,0,.55),0 0 5px rgba(239,210,146,.35)':'0 0 1px rgba(255,255,255,.95),0 0 5px rgba(255,255,255,.5)'};
      Object.entries(palette).forEach(([name,value])=>{if(node.style.getPropertyValue(name)!==value)node.style.setProperty(name,value);});
      out.push({tone:signatureMode==='white-demo'?'white-demo':entry.tone,color:palette['--living-signature-color'],lightScore,darkScore,sampledRGB:data.rgb.map(Math.round),palette});
    });
    return out;
  }
  function sample(){
    if(!active)return;
    const h=document.querySelector('.cv-hero[data-ayppa-living-visual="v1"]'),m=h&&h.querySelector('.cv-hero-image img,.cv-hero-image video');
    if(!h||!m||!context){if(hero)release();mode('waiting',context?'media-missing':'canvas-unavailable');return;}
    bind(h,m);
    if(document.hidden){mode('suspended','document-hidden');return;}
    if(blocked)return;
    const video=m.tagName==='VIDEO';state.mediaKind=video?'video':'image';
    if(video?m.readyState<2:!m.complete||!m.naturalWidth){mode('waiting','media-not-ready');return;}
    if(query.matches&&smooth){mode('static-reduced-motion');return;}
    if(video&&m.paused&&lastVideoTime===m.currentTime)return;
    const nw=video?m.videoWidth:m.naturalWidth,nh=video?m.videoHeight:m.naturalHeight;
    const mr=m.getBoundingClientRect(),heading=h.querySelector('.living-heading'),tr=heading&&heading.getBoundingClientRect();
    if(!nw||!nh||!tr||!mr.width||!mr.height||!tr.width||!tr.height){mode('waiting','zero-size');return;}
    try{
      const data=read(tr,nw,nh,mr);if(!data){mode('waiting','empty-frame');return;}
      const raw=data.rgb;smooth=smooth?smooth.map((v,i)=>v+(raw[i]-v)*.22):raw;
      const brightness=(.2126*smooth[0]+.7152*smooth[1]+.0722*smooth[2])/255,warmth=clamp((smooth[0]-smooth[2])/255,-1,1);
      const top=[246-20*brightness,219-29*brightness+warmth*8,158-44*brightness],mid=[top[0]-10,top[1]-17,top[2]-30],deep=[190-28*brightness,146-25*brightness,66-12*brightness],end=[top[0]-3,top[1]-7,top[2]-13];
      const emphasis=h.querySelector('[data-living-emphasis]'),inks=emphasis?[...emphasis.querySelectorAll('.living-reveal-ink')]:[];
      const signatureRegions=signature(inks.length?inks:emphasis?[emphasis]:[],nw,nh,mr);
      const first=signatureRegions[0];
      const palette={'--living-neon-top':rgb(top),'--living-neon-mid':rgb(mid),'--living-neon-deep':rgb(deep),'--living-neon-end':rgb(end),'--living-neon-glow':'rgba(235,202,132,'+(.25+.25*(1-brightness)).toFixed(3)+')','--living-signature-glow':'rgba(255,235,190,.4)','--living-signature-shadow-alpha':(.56+.28*brightness).toFixed(3)};
      if(first)Object.assign(palette,first.palette);
      Object.entries(palette).forEach(([name,value])=>{if(hero.style.getPropertyValue(name)!==value)hero.style.setProperty(name,value);});
      state.samples++;state.updates++;state.lastRGB=raw.map(Math.round);state.lastPalette=palette;state.signatureRegions=signatureRegions;
      if(video)lastVideoTime=m.currentTime;
      mode(query.matches?'static-reduced-motion':video?'adaptive-video':'adaptive-image');
    }catch(error){restoreVars();blocked=true;mode('fallback-source-unreadable',error&&error.name==='SecurityError'?'cors-or-origin-policy':'frame-read-failed');}
  }
  function tick(){sample();if(active)timer=setTimeout(tick,250);}
  tick();
  window.__AYPPA_LIVING_NEON_ADAPTIVE__={
    version:'AYPPA-LIVING-NEON-ADAPTIVE-v2',
    getStatus:function(){return Object.assign({active,signatureMode,reducedMotion:query.matches,sourceReadable:!blocked&&state.samples>0},state);},
    setSignatureMode:function(value){if(value!=='white-demo'&&value!=='adaptive')return false;signatureMode=value;clearRegions();smooth=null;lastVideoTime=null;sample();return true;},
    destroy:function(){active=false;clearTimeout(timer);release();delete window.__AYPPA_LIVING_NEON_ADAPTIVE__;}
  };
})();
