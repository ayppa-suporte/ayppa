// Catálogo exclusivamente visual. Não lê dados, não envia pedidos, não executa serviços.
const action = (id, label, icon, description) => Object.freeze({ id, label, icon, description });
const department = (id, name, role, icon, delivery, actions, primary, primaryLabel) => Object.freeze({ id, name, role, icon, delivery, actions: Object.freeze(actions), primary, primaryLabel });

export const catalog = Object.freeze([
  department('waz', 'Waz', 'Vendas', 'sales', 'Vídeos, imóveis, leads e visitas', [
    action('video', 'Quero vídeo — mandar 1 foto', 'photo', 'Área para selecionar a foto do imóvel e solicitar o vídeo ao Mago.'),
    action('properties', 'Ver meus imóveis', 'home', 'Área para a lista dos seus imóveis, com foto, preço e situação.'),
    action('leads', 'Ver meus leads', 'leads', 'Área para seus contatos, interesses e etapas do funil.'),
    action('visit', 'Agendar visita', 'calendar', 'Área para escolher imóvel, data, horário e participantes da visita.')
  ], 'video', 'Mandar foto'),
  department('maky', 'Maky', 'Marketing', 'marketing', 'Novidades, lançamentos e divulgação', [
    action('news', 'Ver novidades', 'operations', 'Área para novidades reais e conteúdo disponível na plataforma.'),
    action('launches', 'Ver lançamentos', 'home', 'Área para empreendimentos, imagens e condições de lançamento.'),
    action('promote', 'Quero divulgar meu imóvel', 'photo', 'Área para solicitar material de divulgação e conferir a prévia antes de publicar.'),
    action('feed', 'Ver meu feed FLYP°', 'photo', 'Área para o conteúdo da sua conta no Feed FLYP°.')
  ], 'promote', 'Mandar foto'),
  department('fin', 'Fin', 'Financeiro', 'finance', 'Simulações e condições reais', [
    action('payment', 'Simular pagamento', 'finance', 'Área para informar imóvel, valor, entrada e condições da tabela real.'),
    action('financing', 'Simular financiamento', 'finance', 'Área para simulação com valor, entrada, taxa e prazo. Simular não aprova crédito.'),
    action('installments', 'Ver minhas parcelas', 'operations', 'Área para parcelas e situação dos pagamentos do contrato autorizado.'),
    action('equity', 'Falar sobre CEI / Home Equity', 'finance', 'Área para dúvidas e encaminhamento para análise, sem promessa de aprovação.')
  ], 'payment', 'Simular agora'),
  department('opy', 'Opy', 'Operações', 'operations', 'Visitas, processo e documentos', [
    action('visit', 'Agendar visita', 'calendar', 'Área para preparar a visita, com imóvel, data, horário e corretor.'),
    action('process', 'Acompanhar processo', 'operations', 'Área para etapas do processo: proposta, contrato, escritura e chaves.'),
    action('documents', 'Ver documentos', 'operations', 'Área para contrato, matrícula, laudo e checklist autorizados.'),
    action('broker', 'Falar com corretor', 'leads', 'Área para contato com o corretor responsável pelo imóvel.')
  ], 'process', 'Ver processo'),
  department('jun', 'Jún', 'Jurídico', 'legal', 'Contrato e documentos', [
    action('question', 'Tirar dúvida de contrato', 'legal', 'Área para dúvidas baseadas no contrato real. Não substitui parecer jurídico.'),
    action('contract', 'Ver meu contrato', 'legal', 'Área para visualizar o contrato autorizado e seu resumo.'),
    action('clauses', 'Ver cláusulas', 'legal', 'Área para consultar prazos, multa, reajuste e entrega no contrato real.'),
    action('legal', 'Falar com jurídico', 'leads', 'Área para encaminhar uma questão ao profissional jurídico humano.')
  ], 'contract', 'Ver contrato'),
  department('pipo', 'Pipo', 'Suporte', 'team', 'Ajuda, tutoriais e atendimento', [
    action('help', 'Preciso de ajuda', 'operations', 'Área para descrever uma dificuldade e receber orientação.'),
    action('tutorials', 'Ver tutoriais', 'operations', 'Área para tutoriais reais sobre o uso da plataforma.'),
    action('report', 'Reportar erro', 'photo', 'Área para descrever um erro e preparar um pedido de suporte, sem apagar registros.'),
    action('human', 'Falar com humano', 'leads', 'Área para encaminhamento ao atendimento humano.')
  ], 'report', 'Abrir ticket')
]);
