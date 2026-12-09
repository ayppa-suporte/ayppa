# AYPPA — padrão dos relógios e do painel de idiomas

A imagem enviada pela proprietária em 09/12/2026, às 11h02min19s, define o modelo visual do painel de idiomas para os relógios de todas as telas do Portal. A referência mostra o Portal Global em `/portal`. O padrão é o painel completo, não uma lista reduzida de siglas ou nomes.

Este registro acompanha um rascunho local da padronização. A cópia isolada contém a integração do painel compartilhado; a versão Curadoria • Construtoras v3 publicada permanece intacta. Este documento não autoriza uma nova publicação.

## Painel de referência

Ao clicar ou tocar no relógio, abrir um painel vertical com o acabamento navy da plataforma, fio dourado fino, cantos discretamente arredondados e a marca AYPPA° dourada no cabeçalho. O botão de fechar fica no canto superior. Logo abaixo aparece “Selecione seu idioma”, traduzido conforme o idioma selecionado.

Cada linha apresenta a bandeira, o nome nativo do idioma, o código à direita e a marca de seleção no idioma atual. As opções aparecem nesta ordem: Português, English, Español, Français, Deutsch, Italiano, العربية e Русский. Os códigos visíveis são PT-BR, EN-US, ES-ES, FR-FR, DE-DE, IT-IT, AE e RU-RU. O código técnico do árabe continua `ar-AE`; a apresentação `AE` segue o painel original.

O idioma selecionado recebe uma faixa navy de destaque e um visto dourado. As divisórias são finas e discretas. O rodapé, separado por uma linha, apresenta “Hora local” e a hora do dispositivo em atualização. Selecionar idioma não muda o fuso horário por inferência. Os relógios que já têm um fuso específico mantêm essa configuração e seu rótulo.

A padronização trata do painel aberto pelo relógio. Preservar o desenho de cada mostrador, o modelo Navy Atelier da Curadoria, os modelos já disponíveis, a posição do relógio e os demais elementos da tela. Não substituir todos os mostradores por um desenho novo.

## Componente original localizado

Os bundles canônicos `assets/index-rPZ7sbNX.js` e `assets/index-ClJxVd_o.js` contêm o componente `Ff`. O bundle alternativo `assets/index-DsA9xS6x.js` contém o equivalente `eh`. Esses componentes já produzem o cabeçalho AYPPA°, o botão de fechar, a indicação para selecionar idioma, as bandeiras, os nomes nativos, os códigos, o visto de seleção e o rodapé com hora.

A lista original de oito idiomas aparece como `q_` nos bundles canônicos. Os textos do painel aparecem no objeto `YA`. As classes usadas são `.language-panel`, `.language-heading`, `.language-option`, `.language-flag`, `.language-native`, `.language-code` e `.language-selected`. Os estilos estão nos CSS existentes `assets/index-DV3TIO65.css` e `assets/index-BKMnzZgn.css`.

A comparação foi feita no código real do repositório `ayppa-suporte/ayppa`, sobre o commit publicado `6a4ffa2c3231fe3e3fe57091452c4e7359407a78`. A imagem anexada foi interpretada diretamente na mensagem, sem reabertura do arquivo.

## Diferença em Construtoras

A v3 publicada usa as oito opções de idioma e o mostrador existente, mas o índice `Xne` renderiza um menu simplificado. Ele não reutiliza o painel completo do Portal Global. A correção visual a preparar é reutilizar a estrutura original do painel para esse relógio, mantendo o título 3D, a frase neutra `#dddddd`, os botões já aprovados e todos os dados.

As páginas internas de Curadoria também têm um menu próprio no componente `Lwe`; essa família deve adotar o mesmo painel completo. O bundle alternativo tem implementações equivalentes que precisam ser consideradas na preparação, sem sobrescrever diferenças de conteúdo fora dos relógios.

## Oito idiomas e traduções existentes

A lista oficial é `pt-BR`, `en-US`, `es-ES`, `fr-FR`, `de-DE`, `it-IT`, `ar-AE` e `ru-RU`. Não acrescentar chinês ou outro idioma por inferência.

A inspeção identificou telas antigas que passam listas de três ou cinco idiomas ao componente original. O padrão tem oito linhas. Neste rascunho, as opções que não têm suporte de tradução na tela aparecem indisponíveis, acompanhadas de aviso; os callbacks recebem somente os idiomas que a tela já suporta. A Curadoria • Construtoras canônica e o Portal Global mantêm oito idiomas acionáveis. Este pacote padroniza o painel, sem criar traduções integrais ausentes das telas legadas.

Nomes de marcas, nomes e dados cadastrados, preços, imóveis, empreendimentos e fontes não são modificados ou traduzidos automaticamente pela padronização.

## Interação e responsividade

Abrir por clique, toque, Enter ou Espaço, sem abertura ao passar o mouse. Fechar pelo botão superior, Escape ou clique externo. Ao fechar ou selecionar uma opção, retornar o foco ao relógio. Preservar navegação por setas, Home e End e a marcação acessível do idioma selecionado.

Usar área de toque de pelo menos 44 px por opção, sem rolagem horizontal, com leitura adequada a partir de 360 px. O painel deve permanecer dentro da área visível, sem ser cortado por cards, cabeçalhos ou contêineres transformados. Se a altura disponível for pequena, permitir rolagem vertical dentro do painel sem esconder definitivamente o acesso ao fechamento. Preservar direção e leitura apropriadas ao árabe.

## Estado deste registro

O modelo da imagem está registrado como referência para os relógios. A integração em rascunho usa `assets/ayppa-clock-language-panel-v1.js` e seu CSS escopado. Os três bundles existentes chamam o mesmo painel; os relógios gerais, os índices de Construtoras e os relógios internos de Curadoria preservam seus mostradores. Os dados e o código fora dessas famílias permanecem idênticos. A inspeção local é feita com rede externa e APIs bloqueadas; o relógio interno de Curadoria é testado como componente isolado, sem fabricar link privado ou autenticação. Nenhum commit, push ou publicação foi realizado para este pacote. A versão exata e os limites de tradução serão apresentados antes de qualquer aplicação.
