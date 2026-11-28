/** Planos e mensalidades em centavos. */
export const plans = [
  {
    name: 'Básico',
    description: 'Uma landing page para apresentar sua oferta e receber contatos.',
    highlights: [
      '1 página responsiva',
      'Botão de WhatsApp e links para redes sociais',
      'Mapa e formulário simples',
      'Publicação e configuração de domínio',
    ],
    maintenance: ['3 alterações simples', 'Suporte por WhatsApp', 'Relatório simples de visitas'],
    monthlyCents: 8990,
  },
  {
    name: 'Profissional',
    description: 'Um site institucional para apresentar a empresa e organizar seus serviços.',
    highlights: [
      'Até 5 páginas responsivas',
      'Configuração básica do site para buscas',
      'E-mail profissional',
      'Formulário enviado por e-mail',
    ],
    maintenance: [
      'Até 6 alterações simples',
      'Suporte por WhatsApp',
      'Backup e relatório simples de visitas',
    ],
    monthlyCents: 14990,
  },
  {
    name: 'Premium',
    description: 'Um site personalizado para projetos com mais páginas, conteúdo ou integrações.',
    highlights: [
      'Até 10 páginas ou blog',
      'Layout e animações personalizados',
      'Textos para as páginas do site',
      'Configuração avançada do site para buscas',
    ],
    maintenance: [
      'Até 2h de alterações simples',
      'Suporte prioritário por WhatsApp',
      'Backup e monitoramento do site',
      'Relatório mensal detalhado de visitas',
    ],
    monthlyCents: 28990,
  },
];

/** Recursos comparados entre os três planos, na mesma ordem acima. */
export const comparison = [
  ['Páginas', '1', 'Até 5', 'Até 10 ou blog'],
  ['Design responsivo e identidade visual', 'Incluído', 'Incluído', 'Incluído'],
  ['Animações', 'Leves', 'Leves', 'Personalizadas'],
  ['Layout 100% personalizado', '—', '—', 'Incluído'],
  ['Textos para as páginas do site', '—', '—', 'Incluído'],
  [
    'Botão de WhatsApp, links para redes sociais, mapa e formulário simples',
    'Incluído',
    'Incluído',
    'Incluído',
  ],
  ['Publicação, configuração de domínio e SSL', 'Incluído', 'Incluído', 'Incluído'],
  ['Formulário por e-mail e e-mail profissional', '—', 'Incluído', 'Incluído'],
  ['Configuração técnica do site para buscas', '—', 'Básica', 'Avançada'],
  ['Configuração de Google Analytics¹', 'Incluído', 'Incluído', 'Incluído'],
  ['Conexão com agenda, catálogo ou pagamento²', 'Incluído', 'Incluído', 'Incluído'],
  ['Treinamento em vídeo', 'Incluído', 'Incluído', 'Incluído'],
  ['Rodadas de ajustes pós-entrega', '1', '2', '3'],
];
