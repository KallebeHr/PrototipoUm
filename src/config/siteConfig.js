import { reactive } from 'vue'
import { originSuffix } from '../composables/useOrigin.js'

export const siteConfig = reactive({
  brand: {
    officeName: 'Miranda de Melo Advocacia',
    shortName: 'Miranda de Melo',
    professionalName: 'Miranda de Melo Advocacia',
    oab: 'OAB/SC 000.000 (FICTÍCIO)',
    logo: '/LogoPng07.png',
    initials: 'MM',
    favicon: '/LogoPng07.png',
    developer: 'Kallebe Max',
  },

  theme: {
    primary: '#0B1F3F',
    primaryDark: '#050E1F',
    secondary: '#2F7FD8',
    accent: '#C9CED6',
    surface: '#FFFFFF',
    surfaceSoft: '#F2F5F9',
    text: '#1A2433',
  },

  hero: {
    eyebrow: 'Miranda de Melo Advocacia | Direito Previdenciário',
    title: 'Seus direitos previdenciários merecem atenção especializada',
    highlight: 'atenção especializada',
    subtitle: 'Há mais de 12 anos ajudando pessoas a compreender e buscar seus direitos previdenciários, com atendimento em Santa Catarina, Paraná, São Paulo e Minas Gerais.',
    video: '/IMG-VIDEOS/Teste.mp4',
    backgroundImage: '/media/Banner3.png',
    ctaLabel: 'Fale com um especialista',
    highlights: [
      'Especialistas em Direito Previdenciário',
      'Mais de 12 anos de atuação',
      'Filiais em SC, PR, SP e MG',
      'Avaliação 5 estrelas no Google',
    ],
  },

  // Contatos e endereços fictícios para demonstração; substituir por dados verificados antes da publicação.
  contact: {
    // DADOS FICTÍCIOS PARA PROTOTIPAGEM — substituir antes de publicar.
    phone: '(00) 00000-0000',
    phoneRaw: '5500000000000',
    whatsapp: '5500000000000',
    whatsappMessage: 'Olá, vim pelo site da Miranda de Melo Advocacia e gostaria de orientação sobre Direito Previdenciário.',
    email: 'contato@exemplo.invalid',
    address: 'Rua Exemplo, 100, Centro, Florianópolis/SC (ENDEREÇO FICTÍCIO)',
    city: 'Florianópolis/SC',
    zipCode: '00000-000',
    businessHours: 'Segunda a sexta, das 8h às 18h (horário fictício)',
    emergencyPhone: '',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Exemplo+100+Florianopolis+SC',
    mapZoom: 16,
    latitude: -27.5949,
    longitude: -48.5482,
  },

  booking: {
    url: '',
    modes: ['Presencial', 'Online'],
  },

  // Listas de documentos exibidas no site. "approved: false" = ainda não revisada
  // pelo advogado. Revise e mude para true (com reviewedBy/reviewedAt) para publicar.
  documentChecklists: [
    {
      area: 'Aposentadoria', approved: false, reviewedBy: '', reviewedAt: '',
      items: ['Documento de identificação com foto e CPF', 'Carteira de Trabalho (física ou digital)', 'CNIS atualizado (Cadastro Nacional de Informações Sociais)', 'Carnês, guias e comprovantes de contribuição, se houver', 'Documentos que comprovem períodos especiais ou rurais, se aplicável'],
    },
    {
      area: 'Benefícios por incapacidade', approved: false, reviewedBy: '', reviewedAt: '',
      items: ['Documento de identificação com foto e CPF', 'Laudos e relatórios médicos recentes', 'Exames, receitas e atestados', 'Comprovantes de vínculo e contribuições ao INSS', 'Comunicação de decisão ou negativa do INSS, se houver'],
    },
    {
      area: 'BPC/LOAS', approved: false, reviewedBy: '', reviewedAt: '',
      items: ['Documento de identificação e CPF dos integrantes da família', 'Comprovante de residência', 'Comprovantes de renda familiar', 'Cadastro Único atualizado, se houver', 'Laudos e relatórios médicos, quando relacionados à deficiência'],
    },
    {
      area: 'Pensão por morte', approved: false, reviewedBy: '', reviewedAt: '',
      items: ['Documento de identificação e CPF do requerente', 'Certidão de óbito', 'Documentos que comprovem o vínculo com a pessoa falecida', 'Documentos previdenciários e profissionais da pessoa falecida', 'Comprovantes de dependência econômica, quando necessários'],
    },
    {
      area: 'Revisão ou benefício negado', approved: false, reviewedBy: '', reviewedAt: '',
      items: ['Documento de identificação com foto e CPF', 'Cópia do processo administrativo do INSS, se disponível', 'Carta de concessão ou comunicação de indeferimento', 'Extrato de pagamento e memória de cálculo, se houver', 'CNIS e documentos que possam corrigir ou complementar os dados'],
    },
  ],

  professionalProfiles: [
    { slug: 'nome-advogado-1', registration: 'OAB/SC 000.001 (FICTÍCIO)', education: ['Formação acadêmica a confirmar'], areas: ['Direito Previdenciário'], biography: 'Nome Advogado 1 integra a equipe da Miranda de Melo Advocacia, com atuação em Direito Previdenciário. Perfil demonstrativo: informações profissionais a confirmar.', email: 'contato@exemplo.invalid', whatsapp: '5500000000000' },
    { slug: 'nome-advogado-2', registration: 'OAB/PR 000.002 (FICTÍCIO)', education: ['Formação acadêmica a confirmar'], areas: ['Direito Previdenciário'], biography: 'Nome Advogado 2 integra a equipe da Miranda de Melo Advocacia, com atuação em Direito Previdenciário. Perfil demonstrativo: informações profissionais a confirmar.', email: 'contato@exemplo.invalid', whatsapp: '5500000000000' },
    { slug: 'nome-advogado-3', registration: 'OAB/SP 000.003 (FICTÍCIO)', education: ['Formação acadêmica a confirmar'], areas: ['Direito Previdenciário'], biography: 'Nome Advogado 3 integra a equipe da Miranda de Melo Advocacia, com atuação em Direito Previdenciário. Perfil demonstrativo: informações profissionais a confirmar.', email: 'contato@exemplo.invalid', whatsapp: '5500000000000' },
    { slug: 'nome-advogado-4', registration: 'OAB/MG 000.004 (FICTÍCIO)', education: ['Formação acadêmica a confirmar'], areas: ['Direito Previdenciário'], biography: 'Nome Advogado 4 integra a equipe da Miranda de Melo Advocacia, com atuação em Direito Previdenciário. Perfil demonstrativo: informações profissionais a confirmar.', email: 'contato@exemplo.invalid', whatsapp: '5500000000000' },
  ],

  social: {
    instagram: '', // CONFIRMAR: @ do Instagram do escritório
  },

  linkBio: {
    title: 'Miranda de Melo Advocacia',
    eyebrow: 'Direito Previdenciário · Aposentadoria · Benefícios',
    description: 'Há mais de 12 anos ajudando você a buscar seus direitos previdenciários. Filiais em SC, PR, SP e MG.',
    coverImage: '',
    coverAlt: 'Miranda de Melo Advocacia',
    teamTitle: 'Fale com nossa equipe',
    whatsappMessage: 'Olá! Vim pelo link da bio da Miranda de Melo Advocacia e gostaria de orientação previdenciária.',
    // A interface atual exibe até 3 pessoas na bio; os 4 perfis permanecem cadastrados em team.
    quickLinks: [
      { label: 'Conheça nossa atuação', description: 'Atendimento especializado em Direito Previdenciário.', href: '#inicio', icon: 'mdi-web' },
      { label: 'Fale com a equipe', description: 'Atendimento nas unidades de SC, PR, SP e MG.', href: '#contato', icon: 'mdi-message-text-outline' },
      { label: 'Conheça os profissionais', description: 'Veja os integrantes da equipe jurídica.', href: '#equipe', icon: 'mdi-account-group-outline' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PRODUTOS E SERVIÇOS DIGITAIS
  // enabled: false  → nada aparece no site nem no link na bio.
  // enabled: true   → cada item vira um banner horizontal com título e botão.
  // Imagens: coloque em /public e informe o caminho (ex.: '/media/mapa.jpg').
  // Proporção recomendada da arte: 1200 x 480 px (horizontal).
  // O escritório não vende cursos ou materiais: seção desligada.
  // ─────────────────────────────────────────────────────────────────────────
  products: {
    enabled: false,
    showOnSite: false,
    showOnLinkBio: false,
    eyebrow: '',
    title: '',
    description: '',
    popup: {
      enabled: false,
      delayMs: 9000,
      scrollPercent: 35,
      frequencyDays: false,
      eyebrow: '',
      title: '',
      text: '',
      buttonLabel: '',
      dismissLabel: 'Agora não',
      allLabel: '',
    },
    discount: {
      enabled: false,
      percent: 0,
      label: 'de desconto',
      coupon: '',
      endsAt: '',
    },
    toast: {
      enabled: false,
      firstDelayMs: 1000,
      intervalMs: 5000,
      durationMs: 7000,
      maxShows: 0,
      stopWhenDismissed: false,
      buttonLabel: '',
      messages: [],
    },
    page: {
      enabled: false,
      path: '/produtos',
      navLabel: 'Produtos',
      eyebrow: '',
      title: '',
      lead: '',
      chips: [],
      buyLabel: '',
      questionsLabel: '',
      proof: {
        stats: [],
        testimonials: [],
      },
      methodTitle: '',
      methodLead: '',
      steps: [],
      offerTitle: '',
      offerNote: '',
      guarantee: '',
      faqTitle: '',
      faq: [],
      finalTitle: '',
      finalText: '',
      disclaimer: '',
    },
    items: [],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // QUESTIONÁRIO DE AJUDA (página /ajuda)
  // enabled: false  → a página e os botões deixam de existir.
  // type da pergunta: 'single' | 'multiple' | 'text' | 'textarea' | 'phone'
  // showIf mostra a pergunta só se a resposta anterior combinar (usa "value").
  // Em options, { label, value, whatsapp }: com whatsapp preenchido, quem escolhe
  // aquela opção é encaminhado para esse número.
  // ─────────────────────────────────────────────────────────────────────────
  quiz: {
    enabled: true,
    showOnSite: true,
    showOnLinkBio: true,
    buttonLabel: 'Iniciar avaliação previdenciária',
    buttonDescription: 'Responda algumas perguntas para organizar seu atendimento',
    pageTitle: 'Vamos entender sua situação previdenciária',
    pageIntro: 'Conte um pouco sobre sua situação. As respostas ajudam a equipe a compreender sua dúvida e direcionar o primeiro atendimento.',
    estimatedTime: '3 minutos',
    privacyNote: 'Não informe senhas, códigos de acesso ou dados bancários. Envie documentos somente pelos canais oficiais indicados pela equipe.',
    whatsapp: '',
    requireConsent: true,
    consentText: 'Concordo em compartilhar estas informações com a Miranda de Melo Advocacia pelo WhatsApp para receber retorno sobre meu atendimento.',
    messageIntro: 'Olá! Respondi ao questionário da Miranda de Melo Advocacia. Seguem minhas respostas:',
    finishTitle: 'Informações organizadas!',
    finishText: 'Confira suas respostas e envie pelo WhatsApp para iniciar o contato.',
    finishButton: 'Enviar respostas pelo WhatsApp',
    questions: [
      { id: 'nome', label: 'Nome', title: 'Como podemos te chamar?', help: 'Informe seu nome.', type: 'text', placeholder: 'Seu nome completo', required: true, icon: 'mdi-account-outline' },
      { id: 'quem', label: 'Pessoa interessada', title: 'O atendimento é para você?', help: 'Selecione a opção correspondente.', type: 'single', required: true, icon: 'mdi-account-group-outline', options: [{ label: 'Sim, para mim', value: 'proprio' }, { label: 'Para um familiar', value: 'familiar' }, { label: 'Para outra pessoa', value: 'terceiro' }] },
      { id: 'assunto', label: 'Assunto previdenciário', title: 'Sobre qual assunto deseja orientação?', help: 'Escolha o tema mais próximo da sua situação.', type: 'single', required: true, icon: 'mdi-scale-balance', options: [{ label: 'Aposentadoria', value: 'aposentadoria' }, { label: 'Benefício por incapacidade (auxílio ou aposentadoria)', value: 'incapacidade' }, { label: 'BPC/LOAS', value: 'bpc' }, { label: 'Pensão por morte', value: 'pensao' }, { label: 'Salário-maternidade', value: 'maternidade' }, { label: 'Revisão de benefício', value: 'revisao' }, { label: 'Benefício negado ou suspenso', value: 'negado' }, { label: 'Planejamento previdenciário', value: 'planejamento' }, { label: 'Outro assunto', value: 'outro' }] },
      { id: 'idade', label: 'Idade', title: 'Qual é a sua idade?', help: 'A informação ajuda a contextualizar a análise inicial.', type: 'text', placeholder: 'Ex.: 58', required: true, icon: 'mdi-calendar-account' },
      { id: 'contribuicao', label: 'Tempo de contribuição', title: 'Por quanto tempo aproximadamente você contribuiu para o INSS?', help: 'Se não souber, selecione a última opção.', type: 'single', required: true, icon: 'mdi-timer-outline', showIf: { question: 'assunto', is: ['aposentadoria', 'planejamento', 'revisao'] }, options: ['Menos de 5 anos', 'De 5 a 10 anos', 'De 10 a 15 anos', 'De 15 a 20 anos', 'De 20 a 30 anos', 'Mais de 30 anos', 'Não sei informar'] },
      { id: 'trabalho', label: 'Histórico profissional', title: 'Como foi sua vida profissional?', help: 'Marque a opção que melhor representa seu histórico.', type: 'single', required: true, icon: 'mdi-briefcase-outline', options: ['Trabalhei com carteira assinada', 'Trabalhei por conta própria / contribuinte individual', 'Trabalhei na zona rural', 'Exerci atividade insalubre ou perigosa', 'Fui servidor público', 'Tive mais de um tipo de vínculo', 'Outro / não sei informar'] },
      { id: 'beneficio_atual', label: 'Benefício atual', title: 'Você já recebe algum benefício do INSS?', help: 'Informe a situação atual.', type: 'single', required: true, icon: 'mdi-card-account-details-outline', options: ['Sim, recebo', 'Já recebi, mas foi encerrado', 'Solicitei e foi negado', 'Ainda não solicitei', 'Não sei'] },
      { id: 'protocolo', label: 'Protocolo ou processo', title: 'Você tem número de protocolo ou processo no INSS?', help: 'Opcional. Não informe senhas.', type: 'text', placeholder: 'Número do protocolo (opcional)', required: false, icon: 'mdi-file-document-outline' },
      { id: 'situacao_bpc', label: 'Situação familiar', title: 'Para o BPC/LOAS, qual situação se aplica?', help: 'Responda se o assunto selecionado for BPC/LOAS.', type: 'single', required: true, icon: 'mdi-home-account', showIf: { question: 'assunto', is: ['bpc'] }, options: ['Pessoa com deficiência', 'Pessoa idosa (65 anos ou mais)', 'Estou buscando para um familiar', 'Não sei se tenho direito'] },
      { id: 'negativa', label: 'Decisão do INSS', title: 'O INSS informou o motivo da negativa ou suspensão?', help: 'Se tiver a carta de decisão, guarde-a para apresentar à equipe.', type: 'single', required: true, icon: 'mdi-alert-circle-outline', showIf: { question: 'assunto', is: ['negado', 'revisao', 'incapacidade', 'bpc', 'pensao', 'aposentadoria'] }, options: ['Sim, tenho a comunicação', 'Não recebi ou não encontrei', 'Não se aplica', 'Não sei'] },
      { id: 'urgencia', label: 'Prazo', title: 'Existe algum prazo ou situação urgente?', help: 'Informe se recebeu comunicação recente ou tem prazo em andamento.', type: 'single', required: true, icon: 'mdi-alarm', options: [{ label: 'Sim, tenho prazo próximo', value: 'sim' }, { label: 'Não', value: 'nao' }, { label: 'Não sei', value: 'nao_sei' }] },
      { id: 'relato', label: 'Resumo', title: 'Conte brevemente sua situação', help: 'Não precisa enviar todos os detalhes neste momento.', type: 'textarea', placeholder: 'Escreva um breve resumo...', required: false, icon: 'mdi-text-box-outline' },
      { id: 'atendimento', label: 'Formato de atendimento', title: 'Como prefere ser atendido?', help: 'A equipe poderá orientar sobre a unidade mais adequada.', type: 'single', required: true, icon: 'mdi-video-outline', options: ['Online', 'Presencial', 'Tanto faz'] },
      { id: 'telefone', label: 'Telefone', title: 'Qual o melhor telefone para retorno?', help: 'Informe seu telefone com DDD.', type: 'phone', placeholder: '(00) 00000-0000', required: true, icon: 'mdi-phone-outline' },
      { id: 'horario', label: 'Horário', title: 'Qual o melhor horário para contato?', help: 'Selecione sua preferência.', type: 'single', required: true, icon: 'mdi-clock-outline', options: ['Manhã', 'Tarde', 'Noite', 'Tanto faz'] },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PRIVACIDADE (LGPD) E COOKIES
  // analytics.enabled: true + ga4Id/metaPixelId → aparece o aviso de cookies.
  // ─────────────────────────────────────────────────────────────────────────
  privacy: {
    enabled: true,
    lastUpdate: '01/12/2026',
    controllerName: 'Miranda de Melo Advocacia', // CONFIRMAR: razão social completa
    document: 'OAB/SC 000.000 (FICTÍCIO)', // CONFIRMAR: incluir CNPJ, se houver
    contactEmail: '', // vazio: usa contact.email
    retentionNote: 'Mantemos as informações pelo tempo necessário para o atendimento solicitado e para cumprir obrigações legais e profissionais.',
  },

  analytics: {
    enabled: false, // ligue quando houver ID próprio do cliente
    ga4Id: '', // CONFIRMAR: ID do GA4 (G-XXXXXXXXXX)
    metaPixelId: '',
    bannerTitle: 'Sua privacidade',
    bannerText: 'Usamos cookies de medição para entender como o site é usado e melhorar o atendimento. Eles só são ativados se você aceitar.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ARTIGOS (blog) → /blog e /blog/<slug>
  // CONFIRMAR: o advogado deve revisar o artigo abaixo antes de publicar.
  // ─────────────────────────────────────────────────────────────────────────
  blog: {
    enabled: true,
    title: 'Artigos',
    eyebrow: 'Informação previdenciária',
    description: 'Conteúdos informativos sobre aposentadorias e benefícios previdenciários.',
    showOnHome: true,
    disclaimer: 'Conteúdo informativo e geral. Cada situação exige análise individual.',
    posts: [
      { slug: 'como-organizar-documentos-para-aposentadoria', title: 'Como organizar documentos para solicitar aposentadoria', excerpt: 'Veja quais documentos podem ajudar a conferir seu histórico previdenciário antes de fazer um pedido.', date: '2026-12-03', category: 'Aposentadoria', area: 'direito-previdenciario', readingTime: '3 min', image: '', body: [ { type: 'p', text: 'Antes de solicitar um benefício, é importante reunir documentos pessoais e conferir o histórico de contribuições.' }, { type: 'h2', text: 'Documentos que podem ajudar' }, { type: 'ul', items: ['Documento de identificação e CPF;', 'Carteira de Trabalho física ou digital;', 'Extrato CNIS atualizado;', 'Guias e comprovantes de contribuição, se houver;', 'Documentos de atividade rural ou especial, quando aplicável.'] }, { type: 'p', text: 'A documentação necessária varia conforme o histórico de cada pessoa. Uma análise individual pode identificar informações que precisam ser corrigidas ou complementadas.' } ] },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CONVERSÃO (origem UTM na mensagem + botão fixo de WhatsApp por seção)
  // ─────────────────────────────────────────────────────────────────────────
  conversion: {
    originInMessage: true,
    floatingWhatsapp: {
      enabled: true,
    },
    sectionMessages: {
      areas: 'Olá! Vi a área de atuação previdenciária da Miranda de Melo Advocacia e gostaria de orientação.',
      produtos: 'Olá! Vim pelo site da Miranda de Melo Advocacia e gostaria de informações.',
      equipe: 'Olá! Gostaria de falar com um dos advogados da Miranda de Melo Advocacia.',
      artigos: 'Olá! Li um artigo do site e gostaria de tirar uma dúvida previdenciária.',
      avaliacoes: 'Olá! Vi as avaliações do escritório e gostaria de atendimento.',
      contato: 'Olá! Vim pela seção de contato e gostaria de orientação previdenciária.',
    },
  },

  // As notas e avaliações são obtidas pelo servidor; nunca preencha notas fictícias.
  // ATENÇÃO: desligado de propósito. O servidor de avaliações usa o perfil do Google
  // configurado no ambiente; só ligue depois de conectar o perfil do novo cliente,
  // para não exibir avaliações de outro escritório.
  googleReviews: {
    enabled: false,
    showOnLinkBio: false,
    endpoint: '/api/google-reviews',
    title: 'Avaliações no Google',
    description: 'Confira as avaliações e a experiência de clientes do escritório.',
    profileUrl: '',
    writeReviewUrl: '',
  },

  about: {
    title: 'Experiência e atenção aos seus direitos previdenciários',
    photo: '/media/Banners2.png',
    photoAlt: 'Equipe Miranda de Melo Advocacia',
    text: 'A Miranda de Melo Advocacia atua há mais de 12 anos na área previdenciária, auxiliando pessoas na compreensão de seus direitos e na busca por aposentadorias e benefícios. A equipe presta atendimento com clareza, responsabilidade e atenção às particularidades de cada histórico contributivo.',
    subtitle: 'Atuação em Direito Previdenciário, com filiais em Santa Catarina, Paraná, São Paulo e Minas Gerais.',
    cards: [
      { icon: 'fa-solid fa-location-dot', title: 'Filial 0 · Santa Catarina', desc: 'Rua Exemplo, 100, Centro, Florianópolis/SC, CEP 00000-000. ENDEREÇO FICTÍCIO.' },
      { icon: 'fa-solid fa-location-dot', title: 'Filial 1 · Paraná', desc: 'Avenida Modelo, 200, Centro, Curitiba/PR, CEP 00000-000. ENDEREÇO FICTÍCIO.' },
      { icon: 'fa-solid fa-location-dot', title: 'Filial 2 · São Paulo', desc: 'Rua Ilustrativa, 300, Bela Vista, São Paulo/SP, CEP 00000-000. ENDEREÇO FICTÍCIO.' },
      { icon: 'fa-solid fa-location-dot', title: 'Filial 3 · Minas Gerais', desc: 'Avenida Demonstrativa, 400, Centro, Belo Horizonte/MG, CEP 00000-000. ENDEREÇO FICTÍCIO.' },
    ],
  },

  practiceAreas: [
    {
      slug: 'direito-previdenciario', page: true, title: 'Direito Previdenciário',
      description: 'Orientação especializada em aposentadorias, benefícios e planejamento previdenciário.',
      icon: 'fa-solid fa-scale-balanced',
      pageTitle: 'Especialistas em Direito Previdenciário | Miranda de Melo Advocacia',
      intro: 'Cada trajetória profissional é diferente. A equipe analisa o histórico previdenciário e orienta sobre os caminhos possíveis para requerer ou revisar benefícios, conforme a legislação aplicável.',
      topics: ['Aposentadoria por idade', 'Aposentadoria por tempo de contribuição e regras de transição', 'Aposentadoria especial', 'Aposentadoria por incapacidade permanente', 'Benefício por incapacidade temporária', 'BPC/LOAS', 'Pensão por morte', 'Salário-maternidade', 'Planejamento previdenciário', 'Revisão de benefícios e análise de benefícios negados'],
      faq: [
        { question: 'Quais documentos devo separar para analisar minha aposentadoria?', answer: 'Em geral, documento de identificação, CPF, Carteira de Trabalho e CNIS atualizado são bons pontos de partida. Outros documentos podem ser necessários conforme seu histórico.' },
        { question: 'O escritório atende casos de benefício negado?', answer: 'A equipe pode analisar a comunicação do INSS e os documentos do caso para orientar sobre as alternativas cabíveis.' },
        { question: 'É possível fazer atendimento online?', answer: 'O atendimento pode ser iniciado online. A equipe informa as opções disponíveis para cada unidade.' },
      ],
    },
    { slug: 'unidades', page: false, title: 'Unidades de atendimento', description: 'Endereços demonstrativos das filiais em SC, PR, SP e MG. Todos os dados abaixo são fictícios e devem ser substituídos.', icon: 'fa-solid fa-building' },
  ],

  serviceJourney: [
    { icon: 'mdi-message-text-outline', title: 'Primeiro contato', text: 'Entre em contato pelo WhatsApp ou responda ao questionário para apresentar sua situação previdenciária.' },
    { icon: 'mdi-file-search-outline', title: 'Análise do histórico', text: 'A equipe verifica as informações e os documentos relacionados às contribuições e ao benefício.' },
    { icon: 'mdi-account-check-outline', title: 'Orientação jurídica', text: 'Você recebe explicações sobre os caminhos possíveis e os próximos passos para seu caso.' },
  ],

  faq: [
    { question: 'Quais serviços a Miranda de Melo Advocacia oferece?', answer: 'O escritório atua em Direito Previdenciário, incluindo aposentadorias, benefícios do INSS, planejamento e revisão previdenciária.' },
    { question: 'Há quanto tempo o escritório atua?', answer: 'O escritório informa possuir mais de 12 anos de atuação na área previdenciária.' },
    { question: 'Em quais estados há unidades?', answer: 'O escritório informa possuir filiais em Santa Catarina, Paraná, São Paulo e Minas Gerais. Nesta demonstração: Filial 0 em Florianópolis/SC; Filial 1 em Curitiba/PR; Filial 2 em São Paulo/SP; Filial 3 em Belo Horizonte/MG. Todos os endereços são fictícios.' },
    { question: 'Posso solicitar análise de aposentadoria?', answer: 'Sim. A equipe pode analisar seu histórico contributivo e orientar sobre as possibilidades aplicáveis ao seu caso.' },
    { question: 'O escritório atende benefício negado pelo INSS?', answer: 'A equipe pode avaliar a decisão administrativa e os documentos para orientar sobre as medidas possíveis.' },
    { question: 'O escritório garante a concessão do benefício?', answer: 'Não. O resultado depende dos requisitos legais, dos documentos e da análise do órgão competente ou do Poder Judiciário.' },
    { question: 'Quais documentos devo apresentar?', answer: 'Documento de identificação, CPF, Carteira de Trabalho e CNIS são documentos iniciais úteis. A equipe poderá solicitar outros conforme o assunto.' },
    { question: 'As respostas do questionário ficam armazenadas?', answer: 'As respostas são organizadas para envio pelo WhatsApp quando você aciona o botão de envio. Consulte a Política de Privacidade para as condições efetivas do site.' },
  ],

  team: [
    { name: 'Nome Advogado 1', role: 'Advogado(a) | OAB/SC 000.001 (FICTÍCIO)', description: 'Integrante demonstrativo da equipe de Direito Previdenciário da Miranda de Melo Advocacia. Dados profissionais fictícios para prototipagem.', photo: '/IMGADV/1.jpg', instagram: '', linkedin: '' },
    { name: 'Nome Advogado 2', role: 'Advogado(a) | OAB/PR 000.002 (FICTÍCIO)', description: 'Integrante demonstrativo da equipe de Direito Previdenciário da Miranda de Melo Advocacia. Dados profissionais fictícios para prototipagem.', photo: '/IMGADV/2.jpg', instagram: '', linkedin: '' },
    { name: 'Nome Advogado 3', role: 'Advogado(a) | OAB/SP 000.003 (FICTÍCIO)', description: 'Integrante demonstrativo da equipe de Direito Previdenciário da Miranda de Melo Advocacia. Dados profissionais fictícios para prototipagem.', photo: '/IMGADV/3.jpg', instagram: '', linkedin: '' },
    { name: 'Nome Advogado 4', role: 'Advogado(a) | OAB/MG 000.004 (FICTÍCIO)', description: 'Integrante demonstrativo da equipe de Direito Previdenciário da Miranda de Melo Advocacia. Dados profissionais fictícios para prototipagem.', photo: '/IMGADV/4.jpg', instagram: '', linkedin: '' },
  ],

  // Adicione apenas depoimentos reais e autorizados.
  testimonials: [],

  seo: {
    title: 'Miranda de Melo Advocacia | Direito Previdenciário',
    description: 'Mais de 12 anos de atuação em Direito Previdenciário. Aposentadorias e benefícios. Filiais em SC, PR, SP e MG.',
    siteUrl: '',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Miranda de Melo Advocacia · Direito Previdenciário',
  },

  whatsappWidget: {
    messages: [
      'Tem dúvidas sobre aposentadoria ou benefícios do INSS? Fale com a Miranda de Melo Advocacia.',
      'Mais de 12 anos de atuação em Direito Previdenciário. Atendimento em SC, PR, SP e MG.',
    ],
    firstDelay: 12_000,
    interval: 60_000,
  },
})

export const whatsappUrl = customMessage => {
  const base = customMessage || siteConfig.contact.whatsappMessage
  const origin = siteConfig.conversion?.originInMessage && !base.includes('(Origem:') ? originSuffix() : ''
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(base + origin)}`
}