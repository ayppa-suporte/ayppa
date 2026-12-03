# Correção da coleção Gandin — 02/12/2026 22:24

A proprietária relatou que /crm/construtoras/gandim continua mostrando a faixa “Acesso proprietário · perfil / Curadoria privada” e somente cinco empreendimentos, sem o Villa de Mônaco já cadastrado. Corrigir a plataforma publicada, não editar a foto.

- [ ] Remover a faixa da coleção e restabelecer automaticamente a conexão autenticada pelo SSO server-side já existente, sem exigir um botão extra na coleção.
- [ ] Mostrar Villa de Mônaco na coleção autenticada, com contador dinâmico de seis empreendimentos exibidos, preservando os cinco legados e as 63 unidades canônicas.
- [ ] Manter o Villa ao abrir, recarregar, entrar nas unidades e retornar à coleção; autenticação expirada deve voltar ao SSO normal sem loop nem aprovação presumida.
- [ ] Preservar documentos privados, RLS, fonte original, sessão somente em memória, PKCE de uso único e controles do HIVE. Não publicar dados, inventar cards públicos, criar outro bot ou recadastrar unidades.
- [ ] Publicar somente a correção pontual no repositório existente, conferir o endereço da captura e registrar resultado real no HIVE. Não modificar o projeto Manus institucional /home/ubuntu/ayppa.

## Orientação posterior da proprietária — 22:28–22:30

- [ ] Disponibilizar esta correção primeiro em um Preview separado e entregar o endereço real para análise da proprietária, antes de atualizar o Portal publicado. Não enviar a alteração para main enquanto esta etapa estiver pendente.

A correção local passou pelas verificações nativas de sintaxe, 20 critérios estruturais, 10 regressões de privacidade e 11 regressões de sessão. Revisão independente somente leitura não encontrou bloqueio concreto. Isso ainda não comprova publicação nem funcionamento autenticado em um novo domínio de Preview; a allowlist SSO existente não deve ser ampliada implicitamente.

## Correção exigida pela proprietária — 22:50:55

- [ ] Replicar exatamente o card já existente do Villa Maiorca e dos outros quatro empreendimentos: mesma estrutura, proporção, foto, logo, QR, botão e legenda; trocar somente os dados e a imagem pelo Villa de Mônaco, com suas 63 unidades. Não criar uma variante com preço, endereço ou botão extra.
- [ ] Corrigir a corrida da configuração na abertura/foco que pode deixar o domínio principal em erro mesmo com configuração HTTP 200. Preservar rejeições reais de autenticação, sem loops nem JWT persistido.
- [ ] Disponibilizar primeiro no Preview existente; somente depois atualizar o Portal principal pela autorização vigente. Nenhum recadastro, alteração dos 63 registros canônicos ou mudança nas mídias privadas.

## Resultado confirmado e correção seguinte — 23:09

O card externo e a corrida de configuração acima foram publicados e registrados no recibo 109: commit dddc5138fa6272dc03ff951836ab1b74e725f1f3, mesma estrutura e geometria dos cinco cards legados em Preview e produção; seis cards, Mônaco com 63 unidades e foto carregada, inclusive após recarga. Isso não encerra a subtela.

- [ ] Replicar a subtela do Maiorca, não recriar um design: imagem ocupando toda a área principal, painel direito sobreposto, couro original, cabeçalho, breadcrumbs, setas e legenda na mesma disposição.
- [ ] Reutilizar o padrão dos botões Fotos, Tour, Plantas, Informações, Tabelas e AYPPA Card, com conteúdos reais vinculados ao Mônaco, sem copiar dados do Maiorca nem inventar conteúdo ausente.
- [ ] Reproduzir o editor AYPPA Card com seleção da unidade, personalização à esquerda e prévia/ampliação à direita, mantendo rascunho privado e sem alegar publicação externa implementada.
- [ ] Usar o catálogo privado já indexado por leitura autenticada RLS para Informações e o PDF original para suas plantas; não embutir conteúdo privado em JavaScript público, não reimportar fontes.
- [ ] Publicar primeiro a correção da subtela em Preview, depois a mesma versão no Portal; registrar o resultado real sem reaplicar os recibos anteriores.

Pedido reiterado em 23:09:29: empreendimento, unidade, tabela, fotos, AYPPA Card, subtela, couro e botões devem permanecer no mesmo padrão; alterar apenas os dados. Correção em curso, não declarar tudo pronto antecipadamente.
