import { reactive } from 'vue'
import { originSuffix } from '../composables/useOrigin.js'

export const siteConfig = reactive({
  brand: {
    officeName: 'Cristiane Aguiar Advocacia Criminal',
    shortName: 'Cristiane Aguiar',
    professionalName: 'Cristiane Aguiar',
    oab: '', 
    logo: '/LogoPng08.png',
    initials: 'CA',
    favicon: '/LogoPng08.png',
    developer: 'Kallebe Max',
  },

  theme: {
    primary: '#2c3b34',
    primaryDark: '#0B1511',
    secondary: '#A88955',
    accent: '#D5C5A3',
    surface: '#FFFFFF',
    surfaceSoft: '#F4F3EF',
    text: '#202923',
  },

  hero: {
    eyebrow: 'Cristiane Aguiar | Advocacia Criminal',
    title: 'Defesa criminal com estratégia, firmeza e humanidade.',
    highlight: 'estratégia, firmeza e humanidade',
    subtitle: 'Atuação em defesa criminal, com atenção especial a casos de tráfico de drogas e homicídios. Atendimento para situações urgentes, com disponibilidade 24 horas.',
    video: '',
    backgroundImage: '/media/BannerOf.png',
    ctaLabel: 'Falar com a advogada',
    highlights: [
      'Defesa em casos de tráfico de drogas',
      'Atuação em processos de homicídio',
      'Atendimento de urgência 24 horas',
    ],
  },

  contact: {
    phone: '(31) 98807-6683',
    phoneRaw: '31988076683',
    whatsapp: '5531988076683',
    whatsappMessage: 'Olá, Cristiane. Preciso de orientação jurídica na área criminal. Gostaria de conversar sobre meu caso.',
    email: '',
    // ENDEREÇO FICTÍCIO PARA DEMONSTRAÇÃO. SUBSTITUIR ANTES DA PUBLICAÇÃO.
    address: 'Avenida Afonso Pena, 1500, sala 802, Centro, Belo Horizonte/MG',
    city: 'Belo Horizonte/MG',
    zipCode: '30130-005',
    businessHours: 'Atendimento de urgência 24 horas mediante contato pelo WhatsApp.',
    emergencyPhone: '5531988076683',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Avenida+Afonso+Pena+1500+Belo+Horizonte+MG',
    mapZoom: 16,
    latitude: -19.9245,
    longitude: -43.9387,
  },

  booking: {
    url: '',
    modes: ['Online', 'Presencial mediante agendamento'],
  },

  documentChecklists: [
    {
      area: 'Defesa criminal',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação da pessoa que está entrando em contato',
        'Número do processo ou do inquérito, caso exista',
        'Nome da delegacia, comarca ou unidade responsável, se souber',
        'Intimações, mandados, decisões ou outros documentos recebidos',
        'Resumo dos acontecimentos e datas importantes',
      ],
    },
    {
      area: 'Tráfico de drogas',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Número do processo ou do inquérito, se disponível',
        'Auto de prisão em flagrante ou documentos entregues pela autoridade, se houver',
        'Informações sobre a audiência de custódia, caso já tenha ocorrido',
        'Nome da unidade prisional ou delegacia, se a pessoa estiver custodiada',
        'Contato do familiar responsável pelo atendimento',
      ],
    },
    {
      area: 'Homicídio',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Número do processo ou do inquérito, se disponível',
        'Intimações, decisões judiciais ou documentos relacionados ao caso',
        'Informações sobre a fase atual da investigação ou do processo',
        'Datas de audiências, prazos ou atos processuais já comunicados',
        'Contato de familiar ou responsável, quando aplicável',
      ],
    },
    {
      area: 'Urgência criminal',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Nome completo da pessoa envolvida, se possível',
        'Local onde a pessoa está, como delegacia ou unidade prisional',
        'Horário aproximado e local da ocorrência',
        'Informação sobre audiência de custódia ou prazo próximo',
        'Telefone de contato do familiar ou responsável',
      ],
    },
  ],

  professionalProfiles: [
    {
      slug: 'cristiane-aguiar',
      registration: '',
      education: [
        'Formação acadêmica: informação a confirmar com a profissional',
      ],
      areas: [
        'Direito Penal',
        'Defesa em casos de tráfico de drogas',
        'Defesa em casos de homicídio',
        'Acompanhamento de inquéritos policiais',
        'Atuação em audiências de custódia',
      ],
      biography: 'Cristiane Aguiar atua na área criminal, com proposta de atendimento pautada pela defesa técnica, estratégia e atenção humanizada às particularidades de cada caso. Sua apresentação profissional, formação e trajetória deverão ser complementadas e validadas pela própria advogada antes da publicação.',
      email: '',
      whatsapp: '5531988076683',
    },
  ],

  social: {
    instagram: '',
  },

  linkBio: {
    title: 'Cristiane Aguiar | Advocacia Criminal',
    eyebrow: 'Direito Penal · Defesa Criminal · Urgência 24h',
    description: 'Defesa técnica, estratégica e humanizada. Atendimento de urgência criminal pelo WhatsApp.',
    coverImage: '',
    coverAlt: 'Cristiane Aguiar Advocacia Criminal',
    teamTitle: 'Fale com a advogada',
    whatsappMessage: 'Olá! Vim pelo link da bio e preciso de atendimento na área criminal.',
    quickLinks: [
      {
        label: 'Conheça a atuação',
        description: 'Defesa criminal em casos de tráfico de drogas e homicídios.',
        href: '#atuacao',
        icon: 'mdi-scale-balance',
      },
      {
        label: 'Atendimento de urgência',
        description: 'Entre em contato pelo WhatsApp, disponível para urgências 24 horas.',
        href: '#contato',
        icon: 'mdi-phone-alert-outline',
      },
      {
        label: 'Como funciona o atendimento',
        description: 'Entenda como iniciar o contato e apresentar sua situação.',
        href: '#como-funciona',
        icon: 'mdi-message-text-outline',
      },
    ],
  },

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

  quiz: {
    enabled: true,
    showOnSite: true,
    showOnLinkBio: true,
    buttonLabel: 'Solicitar atendimento',
    buttonDescription: 'Conte brevemente o que aconteceu para direcionarmos seu contato.',
    pageTitle: 'Como podemos ajudar?',
    pageIntro: 'Responda às perguntas iniciais. As informações serão organizadas para você encaminhar pelo WhatsApp à equipe de atendimento.',
    estimatedTime: '2 a 3 minutos',
    privacyNote: 'Informe somente o necessário para iniciar o atendimento. Não envie senhas, códigos de segurança ou detalhes sigilosos que não sejam necessários neste primeiro contato. As respostas não são armazenadas pelo questionário: você decide se deseja enviá-las pelo WhatsApp.',
    whatsapp: '5531988076683',
    requireConsent: true,
    consentText: 'Autorizo o envio das informações que forneci para o WhatsApp do escritório, com a finalidade de solicitar atendimento jurídico.',
    messageIntro: 'Olá! Preenchi o formulário do site da Cristiane Aguiar Advocacia Criminal. Seguem as informações iniciais:',
    finishTitle: 'Informações organizadas!',
    finishText: 'Confira o resumo e toque no botão para encaminhar sua solicitação pelo WhatsApp.',
    finishButton: 'Enviar solicitação pelo WhatsApp',
    questions: [
      {
        id: 'nome',
        label: 'Nome de quem está entrando em contato',
        title: 'Como podemos te chamar?',
        help: 'Informe seu nome para facilitar o atendimento.',
        type: 'text',
        placeholder: 'Seu nome',
        required: true,
        icon: 'mdi-account-outline',
      },
      {
        id: 'quem',
        label: 'Pessoa que precisa de assistência',
        title: 'Quem precisa de atendimento jurídico?',
        help: 'Você pode iniciar o contato em nome de um familiar ou de outra pessoa.',
        type: 'single',
        required: true,
        icon: 'mdi-account-group-outline',
        options: [
          { label: 'Eu mesmo(a)', value: 'proprio' },
          { label: 'Um familiar', value: 'familiar' },
          { label: 'Outra pessoa', value: 'terceiro' },
        ],
      },
      {
        id: 'area',
        label: 'Assunto criminal',
        title: 'Qual é o assunto principal?',
        help: 'Escolha a opção mais próxima da situação.',
        type: 'single',
        required: true,
        icon: 'mdi-scale-balance',
        options: [
          { label: 'Tráfico de drogas', value: 'trafico' },
          { label: 'Homicídio', value: 'homicidio' },
          { label: 'Outro assunto criminal', value: 'outro_penal' },
          { label: 'Ainda não sei identificar', value: 'nao_sei' },
        ],
      },
      {
        id: 'situacao',
        label: 'Situação atual',
        title: 'Em que situação o caso se encontra?',
        help: 'Essa informação ajuda a compreender a urgência do contato.',
        type: 'single',
        required: true,
        icon: 'mdi-information-outline',
        options: [
          { label: 'A pessoa foi presa recentemente', value: 'preso_recente' },
          { label: 'A pessoa está presa há algum tempo', value: 'preso' },
          { label: 'A pessoa está sendo investigada', value: 'investigacao' },
          { label: 'Já existe processo criminal', value: 'processo' },
          { label: 'Recebeu intimação ou convocação', value: 'intimacao' },
          { label: 'Ainda não sei', value: 'nao_sei' },
        ],
      },
      {
        id: 'local',
        label: 'Local da ocorrência ou custódia',
        title: 'Em qual cidade ou unidade está ocorrendo a situação?',
        help: 'Se souber, informe a cidade, delegacia ou unidade prisional.',
        type: 'text',
        placeholder: 'Cidade, delegacia ou unidade prisional',
        required: false,
        icon: 'mdi-map-marker-outline',
      },
      {
        id: 'preso',
        label: 'Situação de custódia',
        title: 'A pessoa está presa neste momento?',
        help: 'Selecione a opção correspondente.',
        type: 'single',
        required: true,
        icon: 'mdi-lock-alert-outline',
        options: [
          { label: 'Sim', value: 'sim' },
          { label: 'Não', value: 'nao' },
          { label: 'Não sei informar', value: 'nao_sei' },
        ],
      },
      {
        id: 'audiencia',
        label: 'Audiência ou prazo',
        title: 'Existe audiência, prazo ou ato judicial próximo?',
        help: 'Se não souber, escolha a última opção.',
        type: 'single',
        required: true,
        icon: 'mdi-calendar-alert',
        options: [
          { label: 'Sim, nas próximas 24 horas', value: '24h' },
          { label: 'Sim, nos próximos dias', value: 'dias' },
          { label: 'Não que eu saiba', value: 'nao' },
          { label: 'Não sei informar', value: 'nao_sei' },
        ],
      },
      {
        id: 'data_audiencia',
        label: 'Data de audiência ou prazo',
        title: 'Qual é a data da audiência ou do prazo?',
        help: 'Preencha se souber. Caso contrário, deixe em branco.',
        type: 'text',
        placeholder: 'Ex.: 10/12/2026',
        required: false,
        icon: 'mdi-calendar-outline',
        showIf: { question: 'audiencia', is: ['24h', 'dias'] },
      },
      {
        id: 'processo',
        label: 'Número do processo ou inquérito',
        title: 'Você tem o número do processo ou do inquérito?',
        help: 'Campo opcional. Não há problema se não tiver essa informação.',
        type: 'text',
        placeholder: 'Número, se disponível',
        required: false,
        icon: 'mdi-file-document-outline',
      },
      {
        id: 'relato',
        label: 'Resumo da situação',
        title: 'Gostaria de explicar brevemente o que aconteceu?',
        help: 'Escreva apenas o necessário para que a equipe compreenda o motivo do contato. Os detalhes poderão ser tratados diretamente com a advogada.',
        type: 'textarea',
        placeholder: 'Conte brevemente a situação...',
        required: false,
        icon: 'mdi-text-box-outline',
      },
      {
        id: 'telefone',
        label: 'Telefone para retorno',
        title: 'Qual telefone podemos utilizar para retornar?',
        help: 'Informe um número com DDD.',
        type: 'phone',
        placeholder: '(00) 00000-0000',
        required: true,
        icon: 'mdi-phone-outline',
      },
      {
        id: 'atendimento',
        label: 'Formato de atendimento',
        title: 'Como prefere iniciar o atendimento?',
        help: 'O primeiro contato pode ser feito pelo WhatsApp.',
        type: 'single',
        required: true,
        icon: 'mdi-video-outline',
        options: [
          { label: 'Pelo WhatsApp', value: 'whatsapp' },
          { label: 'Por ligação telefônica', value: 'ligacao' },
          { label: 'Atendimento presencial, mediante agendamento', value: 'presencial' },
        ],
      },
    ],
  },

  privacy: {
    enabled: true,
    lastUpdate: '03/12/2026',
    controllerName: 'Cristiane Aguiar Advocacia Criminal',
    document: '',
    contactEmail: '',
    retentionNote: 'As informações encaminhadas pelo WhatsApp serão utilizadas para responder à solicitação de atendimento e observar as obrigações legais e profissionais aplicáveis.',
  },

  analytics: {
    enabled: false,
    ga4Id: '',
    metaPixelId: '',
    bannerTitle: 'Sua privacidade',
    bannerText: 'Podemos utilizar tecnologias de medição para compreender o uso do site e melhorar a experiência. Elas só serão ativadas se você permitir.',
  },

  blog: {
    enabled: false,
    title: 'Conteúdos jurídicos',
    eyebrow: 'Informação jurídica',
    description: 'Informações gerais sobre Direito Penal e defesa criminal.',
    showOnHome: false,
    disclaimer: 'Conteúdo informativo e geral. Não substitui a análise individual de um caso por profissional habilitado.',
    posts: [],
  },

  conversion: {
    originInMessage: true,
    floatingWhatsapp: {
      enabled: true,
    },
    sectionMessages: {
      areas: 'Olá! Estava conhecendo a atuação criminal da Dra. Cristiane Aguiar e gostaria de conversar.',
      produtos: 'Olá! Vim pelo site e gostaria de mais informações.',
      equipe: 'Olá! Gostaria de falar com a Dra. Cristiane Aguiar.',
      artigos: 'Olá! Vim pelo site e gostaria de orientação jurídica criminal.',
      avaliacoes: 'Olá! Vim pelo site e gostaria de atendimento.',
      contato: 'Olá! Preciso de atendimento jurídico criminal. Gostaria de conversar.',
    },
  },

  googleReviews: {
    enabled: false,
    showOnLinkBio: false,
    endpoint: '/api/google-reviews',
    title: 'Avaliações no Google',
    description: 'Consulte as avaliações públicas do perfil profissional.',
    profileUrl: 'https://www.google.com/maps/search/?api=1&query=Cristiane+Aguiar+Advocacia+Criminal+Belo+Horizonte',
    writeReviewUrl: '',
  },

  about: {
    title: 'Defesa criminal com atenção a cada história',
    photo: '/media/Banner3.png',
    photoAlt: 'Cristiane Aguiar Advocacia Criminal',
    text: 'Cristiane Aguiar apresenta uma proposta de atuação criminal baseada em defesa técnica, estratégia e atendimento humanizado. O trabalho é direcionado à análise cuidadosa de cada situação, ao acompanhamento dos procedimentos e à orientação clara de clientes e familiares. As informações sobre formação, trajetória, experiência e qualificações profissionais devem ser confirmadas pela advogada antes da publicação.',
    subtitle: 'Atuação criminal em casos de tráfico de drogas, homicídios e outras demandas penais.',
    cards: [
      {
        icon: 'fa-solid fa-scale-balanced',
        title: 'Defesa técnica',
        desc: 'Análise jurídica cuidadosa e atuação responsável em cada etapa do caso.',
      },
      {
        icon: 'fa-solid fa-chess',
        title: 'Estratégia individual',
        desc: 'Cada situação é examinada conforme suas particularidades e elementos disponíveis.',
      },
      {
        icon: 'fa-solid fa-hand-holding-heart',
        title: 'Atendimento humanizado',
        desc: 'Escuta, respeito e comunicação clara com clientes e familiares.',
      },
      {
        icon: 'fa-solid fa-clock',
        title: 'Urgência 24 horas',
        desc: 'Canal de contato para solicitações urgentes, inclusive fora do horário comercial.',
      },
    ],
  },

  practiceAreas: [
    {
      slug: 'trafico-de-drogas',
      page: true,
      title: 'Tráfico de drogas',
      description: 'Defesa técnica em investigações e processos relacionados a acusações de tráfico de drogas.',
      icon: 'fa-solid fa-scale-balanced',
      pageTitle: 'Defesa criminal em casos de tráfico de drogas',
      intro: 'Acusações relacionadas à Lei de Drogas exigem análise cuidadosa dos fatos, dos documentos e dos procedimentos realizados. A atuação profissional depende das particularidades de cada caso.',
      topics: [
        'Acompanhamento de inquéritos policiais',
        'Defesa em processos criminais',
        'Atuação em audiências de custódia',
        'Análise de prisões em flagrante e medidas cautelares',
        'Orientação a familiares de pessoas investigadas ou presas',
      ],
      faq: [
        {
          question: 'Um familiar pode procurar a advogada?',
          answer: 'Sim. Familiares podem iniciar o contato e apresentar as informações disponíveis. A advogada orientará sobre os próximos passos e sobre a documentação necessária.',
        },
        {
          question: 'O que devo informar no primeiro contato?',
          answer: 'Se possível, informe o nome da pessoa, onde ela está, a cidade, a delegacia ou unidade prisional e se existe audiência ou prazo próximo.',
        },
      ],
    },
    {
      slug: 'homicidios',
      page: true,
      title: 'Homicídios',
      description: 'Atuação em defesa criminal em investigações e processos relacionados a crimes contra a vida.',
      icon: 'fa-solid fa-gavel',
      pageTitle: 'Defesa criminal em casos de homicídio',
      intro: 'Casos relacionados a crimes contra a vida demandam acompanhamento jurídico atento, análise dos elementos do processo e respeito às garantias legais. Cada situação exige avaliação individual.',
      topics: [
        'Acompanhamento de investigação criminal',
        'Defesa em processo por crime contra a vida',
        'Atuação nas etapas processuais pertinentes',
        'Acompanhamento de audiências e prazos',
        'Orientação a familiares',
      ],
      faq: [
        {
          question: 'Quando devo procurar orientação criminal?',
          answer: 'É recomendável buscar orientação assim que houver notícia de investigação, intimação, prisão ou processo criminal. Em situações urgentes, entre em contato pelo WhatsApp.',
        },
        {
          question: 'A advogada pode conversar com familiares?',
          answer: 'Sim. O familiar pode iniciar o contato e receber orientações sobre como encaminhar a solicitação de atendimento.',
        },
      ],
    },
    {
      slug: 'urgencia-criminal',
      page: true,
      title: 'Urgência criminal 24 horas',
      description: 'Canal de contato para situações criminais urgentes, como prisão recente, flagrante ou audiência próxima.',
      icon: 'fa-solid fa-phone-volume',
      pageTitle: 'Atendimento de urgência criminal 24 horas',
      intro: 'Em situações urgentes, é importante organizar as informações essenciais e buscar orientação jurídica. Entre em contato pelo WhatsApp e informe onde a situação está acontecendo e se há algum prazo próximo.',
      topics: [
        'Contato em caso de prisão recente',
        'Orientação inicial a familiares',
        'Informações sobre audiência de custódia',
        'Encaminhamento de dados sobre delegacia ou unidade prisional',
      ],
      faq: [
        {
          question: 'O atendimento de urgência funciona 24 horas?',
          answer: 'O canal de contato para urgências está disponível 24 horas pelo WhatsApp. A disponibilidade e as condições de atendimento devem ser confirmadas diretamente com a profissional.',
        },
        {
          question: 'O envio de mensagem garante atendimento imediato?',
          answer: 'Não. O envio da mensagem registra uma solicitação de contato, mas não garante resposta instantânea nem substitui os serviços públicos de emergência.',
        },
      ],
    },
    {
      slug: 'acompanhamento-inquerito',
      page: true,
      title: 'Inquéritos e investigações',
      description: 'Orientação e acompanhamento jurídico durante investigações e procedimentos policiais.',
      icon: 'fa-solid fa-magnifying-glass',
      pageTitle: 'Acompanhamento de inquéritos e investigações criminais',
      intro: 'A fase de investigação possui procedimentos e garantias legais próprios. A análise do caso permite orientar a pessoa envolvida sobre seus direitos e os caminhos jurídicos cabíveis.',
      topics: [
        'Orientação após intimação policial',
        'Acompanhamento de procedimentos investigativos',
        'Análise de documentos e decisões',
        'Orientação a investigados e familiares',
      ],
      faq: [
        {
          question: 'Recebi uma intimação policial. O que fazer?',
          answer: 'Guarde o documento, observe a data e procure orientação jurídica antes de prestar esclarecimentos. A análise depende do conteúdo da intimação e do contexto do caso.',
        },
        {
          question: 'Preciso ter o número do inquérito?',
          answer: 'Não necessariamente. Informe os dados que possuir; a equipe poderá orientar sobre as informações necessárias.',
        },
      ],
    },
  ],

  serviceJourney: [
    {
      icon: 'mdi-message-text-outline',
      title: 'Primeiro contato',
      text: 'Entre em contato pelo WhatsApp ou preencha o questionário para apresentar as informações iniciais.',
    },
    {
      icon: 'mdi-file-search-outline',
      title: 'Análise inicial',
      text: 'A profissional verifica as informações disponíveis, a urgência e os documentos relacionados à situação.',
    },
    {
      icon: 'mdi-scale-balance',
      title: 'Orientação jurídica',
      text: 'Após a análise, são explicados os caminhos jurídicos possíveis e as condições para eventual atuação.',
    },
  ],

  faq: [
    {
      question: 'Quais são as áreas de atuação divulgadas?',
      answer: 'A apresentação do escritório destaca a defesa criminal, especialmente em casos de tráfico de drogas e homicídios, além de acompanhamento de investigações e situações urgentes.',
    },
    {
      question: 'Como entrar em contato com a advogada?',
      answer: 'Pelo WhatsApp (31) 98807-6683. O canal é divulgado para solicitações de atendimento e situações criminais urgentes.',
    },
    {
      question: 'O atendimento de urgência funciona 24 horas?',
      answer: 'O canal de contato para urgências é divulgado como disponível 24 horas. A confirmação do atendimento e de sua disponibilidade deve ocorrer diretamente com a profissional.',
    },
    {
      question: 'Um familiar pode solicitar atendimento?',
      answer: 'Sim. Um familiar pode iniciar o contato, explicar a situação e fornecer as informações disponíveis.',
    },
    {
      question: 'Quais informações ajudam no primeiro contato?',
      answer: 'Nome da pessoa envolvida, cidade, local onde ela está, situação atual, número do processo ou inquérito, se houver, e informação sobre audiência ou prazo próximo.',
    },
    {
      question: 'O escritório garante resultado no processo?',
      answer: 'Não. A atuação jurídica é uma obrigação profissional de meio, e não há garantia de resultado. Cada caso depende de seus elementos e das decisões das autoridades competentes.',
    },
    {
      question: 'Onde fica o escritório?',
      answer: 'O endereço exibido neste protótipo é fictício e está configurado apenas para demonstração. O endereço real deverá ser informado pela profissional antes da publicação.',
    },
    {
      question: 'O atendimento pode começar online?',
      answer: 'O primeiro contato pode ser realizado pelo WhatsApp. As condições de atendimento remoto ou presencial devem ser confirmadas diretamente com a profissional.',
    },
    {
      question: 'As informações do questionário ficam salvas no site?',
      answer: 'O questionário foi configurado para organizar as respostas no próprio aparelho e permitir o envio voluntário pelo WhatsApp. Revise a implementação técnica e a política de privacidade antes da publicação.',
    },
  ],

  team: [
    {
      name: 'Cristiane Aguiar',
      role: 'Advogada Criminal',
      description: 'Atuação voltada à defesa criminal, com proposta de atendimento técnico, estratégico e humanizado. Número de inscrição na OAB e informações curriculares pendentes de confirmação.',
      photo: '/IMGADV/6.jpg',
      instagram: '',
      linkedin: '',
    },
  ],

  testimonials: [],

  seo: {
    title: 'Cristiane Aguiar | Advocacia Criminal em Belo Horizonte',
    description: 'Cristiane Aguiar Advocacia Criminal. Defesa técnica, estratégica e humanizada em casos de tráfico de drogas, homicídios e urgências criminais. WhatsApp: (31) 98807-6683.',
    siteUrl: '',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Cristiane Aguiar Advocacia Criminal',
  },

  whatsappWidget: {
    messages: [
      'Precisa de orientação em uma situação criminal? Entre em contato com Cristiane Aguiar.',
      'Defesa técnica, estratégica e humanizada. Canal para urgências criminais 24 horas.',
    ],
    firstDelay: 12000,
    interval: 60000,
  },
})

export const whatsappUrl = customMessage => {
  const base = customMessage || siteConfig.contact.whatsappMessage
  const origin = siteConfig.conversion?.originInMessage && !base.includes('(Origem:') ? originSuffix() : ''
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(base + origin)}`
}