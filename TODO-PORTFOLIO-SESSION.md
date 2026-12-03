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
