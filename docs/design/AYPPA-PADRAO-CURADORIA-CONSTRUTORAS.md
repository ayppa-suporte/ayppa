# AYPPA — referência de acabamento de Curadoria · Construtoras

Referência preparada a partir dos ajustes solicitados pela proprietária em 09/12/2026. Este arquivo acompanha a correção v3 para consulta futura. Ele não aplica mudanças em outras telas.

## Títulos sobre o couro

Para repetir o acabamento da palavra VITRINE, reutilizar o componente de marca já existente, identificado como `ni` nos bundles atuais. Ele produz `.ayppa-brand-text` e `.ayppa-brand-copy`. Não substituir o componente apenas por uma declaração de fonte.

O estilo oficial usa Cinzel, peso 600, gradiente vertical de ouro com `#f1dfa9`, `#ead69d` e `#d4b774`, preenchimento recortado nas letras, sombras de relevo e fio tipográfico de `0.1px #d4b774`. O título fica diretamente sobre o couro, sem placa ou retângulo de fundo. Dimensionar conforme o espaço disponível, sem cortar palavras ou provocar rolagem horizontal.

## Frases auxiliares claras

Usar cinza claro neutro `#dddddd` na frase “Escolha a construtora para explorar seu portfólio”. Os três canais RGB são iguais: esse tom não tem tendência amarela. A forma abreviada `#ddd` já existe em `.estate-stat-copy > small` no CSS do Portal.

Manter `color` e `-webkit-text-fill-color` neutros, `opacity: 1` e ausência de gradiente. Não usar `#e8dcc6` como substituto neutro: ele é creme quente e foi recusado para essa frase. O dourado pertence ao título, aos botões e aos detalhes que já usam ouro, não a esse texto auxiliar.

## Botões dourados

Manter uma única camada de acabamento contida no formato do botão, sem ouro ou textura excedendo sua área. No índice de construtoras, os acessos existentes usam cantos de 8 px, fio brilhante de 1 px e ouro escovado com os tons oficiais do Portal. Remover camadas decorativas duplicadas que causem vazamento.

Preservar legibilidade do texto, área de toque de pelo menos 44 px, foco visível e resposta de brilho/movimento ao interagir. Respeitar a preferência de movimento reduzido. Não alterar o destino de um botão ao corrigir seu acabamento.

## Relógio e idiomas

Preservar o mostrador existente e abrir a escolha de idioma por clique, toque ou teclado, sem abertura automática ao passar o mouse. Reutilizar a lista oficial e o estado de idioma do Portal: português, inglês, espanhol, francês, alemão, italiano, árabe e russo.

Manter fechamento por Escape e clique externo, retorno de foco ao relógio e direção apropriada para o árabe. Nomes de marcas e dados cadastrados não são traduzidos nem modificados por esse controle.

## Reutilização

Consultar esta referência antes de preparar outras telas e comparar o resultado com os componentes oficiais existentes. Preservar couro, identidade, dados e fluxos. Este registro não é autorização permanente para modificar outras interfaces; mudanças futuras seguem o pedido e a aprovação da proprietária.
