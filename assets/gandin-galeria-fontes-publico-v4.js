(() => {
  'use strict';
  if (!location.pathname.includes('villa-de-siena')) return;
  const REFERENCES = [
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-02.jpg",
    "label": "Galeria oficial — detalhe arquitetônico 1",
    "sha256": "8732395f3202c374c2a2117a3bd9a48f98dfd5ea01843e0446ca761bd5b3e476",
    "kind": "document",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-03.jpg",
    "label": "Galeria oficial — detalhe arquitetônico 2",
    "sha256": "b8a83e326086a4f42584ca8702ec902baf2b92905d1da20a385bd6ce6493e567",
    "kind": "document",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-04.jpg",
    "label": "Galeria oficial — detalhe arquitetônico 3",
    "sha256": "4cd5a621fe582d7dc0cb5964f164e9ea10cc99033071b1cb4071b7cf84096812",
    "kind": "document",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-05.jpg",
    "label": "Galeria oficial — fachada institucional 2",
    "sha256": "fe28fb91cfc758fce8c464ba2920718d445f592d2b57d1eb00848aabf50760c1",
    "kind": "photo",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-06.jpg",
    "label": "Galeria oficial — fachada institucional 3",
    "sha256": "19eb6a3ed14abbdd8cac4768608a1e228efa069b29512086bb3408d64afed389",
    "kind": "photo",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-07.jpg",
    "label": "Galeria oficial — fachada institucional 5",
    "sha256": "4ff99cb92fc1d4cf8c68adcec9809a4ce808d0a0fb219c305cb1897e931ad32b",
    "kind": "photo",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-08.jpg",
    "label": "Galeria oficial — detalhe arquitetônico",
    "sha256": "249c423d6c0f9038340d7e68fef35967dd4e3776addd709bfd4ed88de529a208",
    "kind": "document",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-09.jpg",
    "label": "Galeria oficial — área de lazer, arquivo WebP nativo",
    "sha256": "414e58ec1e62fb3796fb5653e317829fafc673bfb1177a8345cec6f5afe28c24",
    "kind": "document",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-10.jpg",
    "label": "Galeria oficial — área de lazer, arquivo JPG nativo",
    "sha256": "b379a0f3946993b07748996ce9d69abd7c7561bf9b97d6f309f250e2f539b2c7",
    "kind": "render",
    "scope": "building-common"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-11.jpg",
    "label": "Galeria oficial — imagem promocional da tipologia",
    "sha256": "8882e43c7246ddf92235042fd859c65c11685d8bfeaa339e1aeb4a77ea198bb6",
    "kind": "document",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-12.jpg",
    "label": "Galeria oficial — slide promocional VS1",
    "sha256": "2df2c96c5e742ddc223cf2c74c6433f2b758e23843f3179de2d80c96bfe6ba36",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-13.jpg",
    "label": "Galeria oficial — slide promocional VS3",
    "sha256": "ff77b6deb200a8c69eb14bcefd028e75ec24585086d50c118792792caf020c6f",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-14.jpg",
    "label": "Galeria oficial — slide promocional VS4",
    "sha256": "427498640f49cfedd5fb1f1e7618e9892621e383b2fff3d089dc08f8a0c9c91a",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-15.jpg",
    "label": "Galeria oficial — slide promocional VS5",
    "sha256": "c911e64f62c0e19dba3ac777904ddf404f422c8a90495150d9197b5e2ecc616a",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-16.jpg",
    "label": "Galeria oficial — slide promocional VS7",
    "sha256": "5b6e23de59117424fe84e4340874e3be3ad5a8fc9d2ffae37b1c35a195946a44",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-17.jpg",
    "label": "Galeria oficial — slide promocional VS8",
    "sha256": "c29a83d6e42c0ed2ba61505c34ce9de70429a38c3d96ab84ae07935a7671f524",
    "kind": "photo",
    "scope": "marketing-render"
  },
  {
    "source": "/r/gandin/villa-de-siena/fotos-27/foto-18.jpg",
    "label": "Galeria oficial — slide promocional VS10",
    "sha256": "b334d60a4a884865e6629586117d138a9b4245be9298986514eb00ac0a00a266",
    "kind": "photo",
    "scope": "marketing-render"
  }
];
  const INVALID = /^\/r\/gandin\/villa-de-siena\/foto-\d+\.jpg$/;
  let observer, frame = null, corrected = 0;
  const translated = text => window.__AYPPA_PORTAL_I18N_V3__?.translateValue(text) || text;
  function referenceFor(image) {
    const alt = (image.getAttribute('alt') || '').trim();
    if (!alt) return null;
    const suffix = ' • material do empreendimento, não de unidade específica';
    // Somente duas formas comprovadas: legenda exata ou legenda com este
    // sufixo documental completo. Não usar startsWith ou legenda aproximada.
    const matches = REFERENCES.filter(row => [row.label, row.label + suffix]
      .some(label => alt === label || alt === translated(label)));
    return matches.length === 1 ? matches[0] : null;
  }
  function apply() {
    frame = null;
    observer?.disconnect();
    try {
      for (const image of document.images) {
        const src = image.getAttribute('src');
        if (!src) continue;
        let url;
        try { url = new URL(src, location.href); } catch (_) { continue; }
        if (url.origin !== location.origin || !INVALID.test(url.pathname)) continue;
        const row = referenceFor(image);
        if (!row) continue;
        // Correção do endereço de exibição, não troca de fotografia ou de cadastro.
        // A legenda deve corresponder de forma única ao registro original da fonte.
        image.setAttribute('src', row.source);
        corrected++;
      }
    } finally {
      if (document.body) observer?.observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['src','alt']});
    }
  }
  function schedule() { if (frame === null) frame = requestAnimationFrame(apply); }
  function start() {
    if (!document.body) return;
    observer = new MutationObserver(schedule);
    apply();
  }
  window.__AYPPA_GANDIN_GALERIA_FONTES_V1__ = Object.freeze({
    version:'GANDIN-GALERIA-FONTES-v2',
    apply,
    getStatus:()=>({references:REFERENCES.length,correctedInThisPage:corrected})
  });
  if (document.body) start();
  else addEventListener('DOMContentLoaded',start,{once:true});
})();
