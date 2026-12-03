// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Barbara Bilhalva"): endereço, telefone, acessibilidade, formas de
//   pagamento, nota 5,0 (10 avaliações), depoimentos e as fotos da clínica e do consultório.
// - Cartão de visita publicado no perfil do Google: nome completo, CRN2 19196-D e a clínica (AK Concept).
// - Post "Atendimento Nutricional" no perfil do Google: lista de serviços.
// - Imagem do fundo do topo (hero): enviada pelo Studio Tchê.
// - Instagram @nutri.barbarabilhalva: identidade visual (ameixa e dourado) e bio
//   ("Emagrecimento com método e estratégia · Consultas online & presenciais") e a foto da seção "Sobre" (capa de um reel).

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Barbara+Bilhalva/@-29.9554461,-51.1692814,17z/data=!4m6!3m5!1s0x951971743224ae79:0x1b55559b4f01c859!8m2!3d-29.9554461!4d-51.1692814!16s%2Fg%2F11ym1n6gs_";

export const site = {
  name: "Bárbara Bilhalva",
  shortName: "Nutri Bárbara",
  role: "Nutricionista",
  fullRole: "Nutricionista em emagrecimento, nutrição clínica e esportiva",
  city: "Canoas",
  state: "RS",
  region: "Canoas · Niterói",
  neighborhood: "bairro Niterói",
  crn: "CRN2 19196-D",
  credentials:
    "Nutricionista · CRN2 19196-D · Emagrecimento · Hipertrofia · Nutrição Clínica e Esportiva",
  phoneDisplay: "(51) 99965-8091",
  phoneLink: "5551999658091",
  telLink: "tel:+5551999658091",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora do site enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutri.barbarabilhalva/",
  // Sem página no Facebook nem perfil no Doctoralia encontrados: os links ficam de fora enquanto vazios.
  facebook: "",
  doctoralia: "",
  hours: [
    {
      days: "Atendimento com hora marcada",
      time: "Presencial no bairro Niterói e online · Agendamento via WhatsApp",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
  },
  geo: {
    latitude: -29.9554461,
    longitude: -51.1692814,
  },
  streetAddress: "R. Júlio de Castilhos, 658, Sala 201",
  postalCode: "92120-030",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.9554461,-51.1692814&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Canoas | Bárbara Bilhalva · Emagrecimento e Nutrição Esportiva",
    description:
      "Nutricionista em Canoas/RS. Bárbara Bilhalva (CRN2 19196-D): emagrecimento com método e estratégia, hipertrofia, nutrição clínica e pré e pós-operatório. Consultas no bairro Niterói e online.",
    url: "https://studiotche.github.io/nutricionista-barbara-bilhalva/",
    ogImage: "/assets/images/hero-barbara-bilhalva.webp",
  },
  hero: {
    eyebrow: "Emagrecimento & Nutrição Esportiva · Canoas",
    title: "Nutricionista em Canoas, Bárbara Bilhalva",
    titleHighlight: "Bárbara Bilhalva",
    floatingKicker: "Emagrecimento",
    floatingTitle: "com método e estratégia.",
    description:
      "Cuide de você com leveza, consciência e equilíbrio: emagrecimento, hipertrofia e nutrição clínica com método e estratégia, em consultas presenciais no bairro Niterói, em Canoas, e online.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Bárbara!",
    title: "Emagrecimento com método e estratégia",
    titleHighlight: "com método e estratégia",
    paragraphs: [
      "Sou nutricionista e acompanho pessoas que querem emagrecer, ganhar massa magra e cuidar da saúde com método e estratégia.",
      "Acredito que você não precisa de mais uma dieta, e sim de um acompanhamento que funcione: avaliação corporal, plano alimentar individualizado e ajustes ao longo do caminho, para transformar a sua relação com a comida e com você.",
      "Atendo na AK Concept, no bairro Niterói, em Canoas, e também online. Os agendamentos são feitos pelo WhatsApp.",
    ],
    monogram: "BB",
    monogramCaption: "nutrição clínica e esportiva",
  },
  trust: [
    "Emagrecimento com método e estratégia",
    "Avaliação corporal e plano individualizado",
    "Consultas presenciais e online",
  ],
  // Textos alternativos das quatro imagens que mudam por cliente.
  alts: {
    hero: "Nutricionista Bárbara Bilhalva, de jaleco branco, no consultório",
    about: "Retrato da nutricionista Bárbara Bilhalva, sorrindo, de cabelos longos",
    consultorio:
      "Recepção da AK Concept, clínica onde fica o consultório da nutricionista Bárbara Bilhalva no bairro Niterói, em Canoas",
    atendimento: "Mesa de atendimento do consultório da nutricionista Bárbara Bilhalva",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-barbara-bilhalva.svg",
    logoWhite: "/assets/images/logo-nutricionista-barbara-bilhalva-branco.svg",
    hero: "/assets/images/hero-barbara-bilhalva.webp",
    heroMobile: "/assets/images/hero-mobile-barbara-bilhalva.webp",
    about: "/assets/images/sobre-barbara-bilhalva.webp",
    processBg: "/assets/images/fundo-folhas-barbara-bilhalva.webp",
    favicon: "/assets/images/favicon-barbara-bilhalva.webp",
    consultorio: "/assets/images/consultorio-barbara-bilhalva.webp",
    atendimento: "/assets/images/atendimento-barbara-bilhalva.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento e Reeducação Alimentar",
    text: "Emagrecimento com método e estratégia, sem dietas da moda: um plano que respeita a sua rotina, o seu gosto e o seu ritmo.",
  },
  {
    number: "02",
    icon: "/assets/images/corrida.svg",
    title: "Hipertrofia e Nutrição Esportiva",
    text: "Alimentação para ganho de massa magra, desempenho e recuperação, alinhada aos seus treinos e à sua avaliação corporal.",
  },
  {
    number: "03",
    icon: "/assets/images/folha.svg",
    title: "Nutrição Clínica e Pré e Pós-operatório",
    text: "Plano alimentar individualizado para a sua saúde e acompanhamento nutricional antes e depois de cirurgias.",
  },
] as const;

export const pillars = [
  {
    title: "Avaliação corporal",
    text: "Composição corporal, rotina e histórico analisados juntos para entender o seu ponto de partida.",
    icon: "/assets/images/pagina.svg",
  },
  {
    title: "Plano individualizado",
    text: "Um plano alimentar feito para você, com estratégia para emagrecer, ganhar massa magra ou cuidar da saúde.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento próximo",
    text: "Retornos e ajustes ao longo do caminho, com atenção às suas dúvidas, para você chegar ao resultado.",
    icon: "/assets/images/pessoas.svg",
  },
] as const;

// Avaliações reais do perfil da Bárbara no Google (nota 5,0 · 10 avaliações, publicadas há cerca de um ano).
// Textos das pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Larissa Costa",
    text: "Profissional excelente e muito dedicada, que realmente acompanha os pacientes diariamente, me fez alcançar um resultado satisfatório em pouco tempo.",
    profile: site.googleProfile,
  },
  {
    name: "Letícia Alves Goulart",
    text: "Profissional maravilhosa, atenciosa, sempre muito prestativa e dedicada. Indiquei até minha irmã e estamos adorando!",
    profile: site.googleProfile,
  },
  {
    name: "Marta Lima",
    text: "A melhor nutri! Muito competente, atenciosa, carinhosa, atendimento excepcional. Já indiquei pra algumas amigas.",
    profile: site.googleProfile,
  },
  {
    name: "Fernanda Santos",
    text: "Nutricionista abençoada. Não tem pressa para sanar nossas dúvidas, além de sempre ser muito atenciosa.",
    profile: site.googleProfile,
  },
  {
    name: "Bianca dos Santos",
    text: "Indico de olhos fechados! Excelente profissional.",
    profile: site.googleProfile,
  },
  {
    name: "Daniela Silva Vicente",
    text: "Amei! Profissional maravilhosa. Super recomendo.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Canoas",
    address: "R. Júlio de Castilhos, 658 · Sala 201",
    district: "Niterói · Canoas/RS · CEP 92120-030",
    note: "AK Concept · Entrada e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Online · Particular",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "Presencialmente na AK Concept, na R. Júlio de Castilhos, 658, sala 201, no bairro Niterói, em Canoas/RS. Também atendo online, para quem mora em outras cidades.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} ou no direct do Instagram e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Como funciona o acompanhamento para emagrecer?",
    "Começa por uma avaliação corporal e da sua rotina. A partir dela, monto um plano alimentar individualizado, com estratégia para o seu objetivo, e acompanho de perto para ajustar o que for preciso.",
  ],
  [
    "Atende quem treina e quer ganhar massa magra?",
    "Sim. A nutrição esportiva é uma das áreas de atuação, com plano alimentar para hipertrofia, desempenho e recuperação, alinhado aos seus treinos.",
  ],
  [
    "Você faz acompanhamento de pré e pós-operatório?",
    "Sim. O acompanhamento nutricional antes e depois de cirurgias ajuda na preparação e na recuperação, sempre em conjunto com a equipe médica que te acompanha.",
  ],
  [
    "O atendimento é por convênio?",
    "Não. O atendimento é particular, com hora marcada. No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Bárbara! Gostaria de mais informações para agendar uma consulta.")}`;
