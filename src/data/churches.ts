export type ChurchAudience =
  | "Ênfase em jovens"
  | "Perfil moderno"
  | "Perfil tradicional"
  | "Famílias";

export type ChurchModel =
  | "Igreja contemporânea"
  | "Igreja em células"
  | "Igreja tradicional / litúrgica"
  | "Campus / multissede";

export interface ChurchService {
  day: string;
  time: string;
  label?: string;
}

export interface Church {
  id: string;
  name: string;
  denomination: string;
  city: string;
  state: string;
  neighborhood: string;
  lat: number;
  lng: number;
  audience: ChurchAudience[];
  model: ChurchModel;
  hasCelula: boolean;
  celulaLabel: "Com célula" | "Sem célula";
  description: string;
  services: ChurchService[];
  weeklyInstagramSchedule?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
}

export interface CityPreset {
  label: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export const cityPresets: CityPreset[] = [
  { label: "São Paulo (SP)", city: "São Paulo", state: "SP", lat: -23.5505, lng: -46.6333 },
  { label: "Rio de Janeiro (RJ)", city: "Rio de Janeiro", state: "RJ", lat: -22.9068, lng: -43.1729 },
  { label: "Belo Horizonte (MG)", city: "Belo Horizonte", state: "MG", lat: -19.9167, lng: -43.9345 },
  { label: "Curitiba (PR)", city: "Curitiba", state: "PR", lat: -25.4284, lng: -49.2733 },
  { label: "Porto Alegre (RS)", city: "Porto Alegre", state: "RS", lat: -30.0346, lng: -51.2177 },
  { label: "Florianópolis (SC)", city: "Florianópolis", state: "SC", lat: -27.5954, lng: -48.548 },
  { label: "Brasília (DF)", city: "Brasília", state: "DF", lat: -15.7975, lng: -47.8919 },
  { label: "Salvador (BA)", city: "Salvador", state: "BA", lat: -12.9714, lng: -38.5014 },
  { label: "Recife (PE)", city: "Recife", state: "PE", lat: -8.0476, lng: -34.877 },
  { label: "Goiânia (GO)", city: "Goiânia", state: "GO", lat: -16.6869, lng: -49.2648 },
  { label: "Manaus (AM)", city: "Manaus", state: "AM", lat: -3.119, lng: -60.0217 },
  { label: "Fortaleza (CE)", city: "Fortaleza", state: "CE", lat: -3.7319, lng: -38.5267 },
];

export const churches: Church[] = [
  {
    id: "bola-de-neve-sede-sp",
    name: "Bola de Neve Church — Sede Lapa",
    denomination: "Bola de Neve Church",
    city: "São Paulo",
    state: "SP",
    neighborhood: "Lapa",
    lat: -23.5245,
    lng: -46.6976,
    audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja pentecostal contemporânea com linguagem acessível, forte acolhimento de novos convertidos, cultos vibrantes e rede ativa de células nos bairros.",
    services: [
      { day: "Quinta-feira", time: "20h00", label: "Culto da Palavra" },
      { day: "Sábado", time: "19h00", label: "Culto de Jovens" },
      { day: "Domingo", time: "10h00, 17h00 e 19h30", label: "Cultos da Família" },
    ],
    weeklyInstagramSchedule:
      "Agenda semanal publicada toda segunda-feira no Instagram com horários de cultos, vigílias e endereço das células.",
    instagramUrl: "https://www.instagram.com/boladeneveoficial/",
    youtubeUrl: "https://www.youtube.com/@boladenevechurch",
  },
  {
    id: "zoe-church-sp",
    name: "Zion Church — São Paulo",
    denomination: "Zion Church",
    city: "São Paulo",
    state: "SP",
    neighborhood: "Brooklin / Morumbi",
    lat: -23.6143,
    lng: -46.6941,
    audience: ["Ênfase em jovens", "Perfil moderno"],
    model: "Igreja contemporânea",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Comunidade ligada ao movimento Dunamis com ênfase em adoração, ensino bíblico prático, discipulado juvenil e atuação missionária nas cidades.",
    services: [
      { day: "Sábado", time: "18h00", label: "Culto Geral" },
      { day: "Domingo", time: "10h00, 12h00, 17h00 e 19h30", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Destaques semanais no Instagram com programação dos campi, encontros de jovens e reuniões de célula.",
    instagramUrl: "https://www.instagram.com/zionchurch/",
    youtubeUrl: "https://www.youtube.com/@ZionChurchBr",
  },
  {
    id: "batista-do-morumbi-sp",
    name: "Igreja Batista do Morumbi",
    denomination: "Batista",
    city: "São Paulo",
    state: "SP",
    neighborhood: "Morumbi",
    lat: -23.5975,
    lng: -46.7165,
    audience: ["Famílias", "Perfil tradicional", "Perfil moderno"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja histórica com pregação expositiva, ministérios para todas as idades e acompanhamento pastoral próximo por meio de células semanais.",
    services: [
      { day: "Quarta-feira", time: "20h00", label: "Culto de Oração e Estudo" },
      { day: "Domingo", time: "09h30 e 18h30", label: "Cultos Solenes" },
    ],
    weeklyInstagramSchedule:
      "Card semanal nos stories e feed do Instagram detalhando os cultos, séries de mensagens e ministério infantil.",
    instagramUrl: "https://www.instagram.com/ibmorumbi/",
    youtubeUrl: "https://www.youtube.com/@ibmorumbi",
  },
  {
    id: "presbiteriana-jardim-botanico-rj",
    name: "Igreja Presbiteriana da Barra / Rio",
    denomination: "Presbiteriana",
    city: "Rio de Janeiro",
    state: "RJ",
    neighborhood: "Barra da Tijuca",
    lat: -23.0004,
    lng: -43.3659,
    audience: ["Perfil tradicional", "Famílias"],
    model: "Igreja tradicional / litúrgica",
    hasCelula: false,
    celulaLabel: "Sem célula",
    description:
      "Comunidade reformada com liturgia reverente, ensino bíblico expositivo e Escola Bíblica Dominical estruturada para visitantes e membros.",
    services: [
      { day: "Domingo", time: "09h30", label: "Escola Bíblica Dominical" },
      { day: "Domingo", time: "18h30", label: "Culto Vespertino" },
      { day: "Quinta-feira", time: "20h00", label: "Reunião de Oração" },
    ],
    instagramUrl: "https://www.instagram.com/ipbbarra/",
    youtubeUrl: "https://www.youtube.com/@ipbbarra",
  },
  {
    id: "bola-de-neve-rio-rj",
    name: "Bola de Neve Church — Rio de Janeiro",
    denomination: "Bola de Neve Church",
    city: "Rio de Janeiro",
    state: "RJ",
    neighborhood: "Barra da Tijuca",
    lat: -22.9998,
    lng: -43.3501,
    audience: ["Ênfase em jovens", "Perfil moderno"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Ambiente acolhedor para quem busca recomeço espiritual, música contemporânea, pregação bíblica direta e células espalhadas pela capital fluminense.",
    services: [
      { day: "Quinta-feira", time: "20h00", label: "Culto de Ensino" },
      { day: "Domingo", time: "10h00 e 19h00", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Programação semanal divulgada às terças no Instagram com horários dos cultos e escalas de célula.",
    instagramUrl: "https://www.instagram.com/boladeneveoficial/",
    youtubeUrl: "https://www.youtube.com/@boladenevechurch",
  },
  {
    id: "lagoinha-sede-mg",
    name: "Igreja Batista da Lagoinha — Sede",
    denomination: "Batista",
    city: "Belo Horizonte",
    state: "MG",
    neighborhood: "São Cristóvão",
    lat: -19.8979,
    lng: -43.9412,
    audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"],
    model: "Campus / multissede",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja com grande estrutura de acolhimento para novos convertidos, cultos temáticos ao longo da semana e rede extensa de células em toda a cidade.",
    services: [
      { day: "Terça-feira", time: "19h30", label: "Culto Fé" },
      { day: "Sábado", time: "19h00", label: "Culto da Mocidade" },
      { day: "Domingo", time: "10h00 e 18h00", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Grade semanal completa no Instagram com todos os cultos no templo principal e programação jovem.",
    instagramUrl: "https://www.instagram.com/igrejabatistadalagoinha/",
    youtubeUrl: "https://www.youtube.com/@IgrejaBatistadaLagoinha",
  },
  {
    id: "presbiteriana-catedral-mg",
    name: "Primeira Igreja Presbiteriana de Belo Horizonte",
    denomination: "Presbiteriana",
    city: "Belo Horizonte",
    state: "MG",
    neighborhood: "Funcionários",
    lat: -19.9327,
    lng: -43.9301,
    audience: ["Perfil tradicional", "Famílias"],
    model: "Igreja tradicional / litúrgica",
    hasCelula: false,
    celulaLabel: "Sem célula",
    description:
      "Igreja histórica no centro-sul de Belo Horizonte, marcada por hinologia clássica, corais, pregação expositiva e acolhimento sereno aos viajantes.",
    services: [
      { day: "Domingo", time: "09h00", label: "Culto Matinal e EBD" },
      { day: "Domingo", time: "19h00", label: "Culto Solene" },
    ],
    youtubeUrl: "https://www.youtube.com/@pibbh",
  },
  {
    id: "pib-curitiba-pr",
    name: "Primeira Igreja Batista de Curitiba",
    denomination: "Batista",
    city: "Curitiba",
    state: "PR",
    neighborhood: "Batel",
    lat: -25.4426,
    lng: -49.2861,
    audience: ["Famílias", "Perfil moderno", "Ênfase em jovens"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Comunidade organizada em células por região, com forte atuação social, cursos para novos na fé e cultos bem estruturados no centro de Curitiba.",
    services: [
      { day: "Quarta-feira", time: "20h00", label: "Culto da Semana" },
      { day: "Sábado", time: "19h30", label: "Culto de Jovens" },
      { day: "Domingo", time: "09h00, 11h00 e 19h00", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Publicação semanal no Instagram com agenda de cultos, cursos de integração e contatos para participar de uma célula.",
    instagramUrl: "https://www.instagram.com/pibcuritiba/",
    youtubeUrl: "https://www.youtube.com/@pibcuritiba",
  },
  {
    id: "ad-porto-alegre-rs",
    name: "Assembleia de Deus — Templo Central",
    denomination: "Assembleia de Deus",
    city: "Porto Alegre",
    state: "RS",
    neighborhood: "Cidade Baixa / Centro",
    lat: -30.0419,
    lng: -51.2244,
    audience: ["Perfil tradicional", "Famílias"],
    model: "Igreja tradicional / litúrgica",
    hasCelula: false,
    celulaLabel: "Sem célula",
    description:
      "Igreja pentecostal clássica com cultos de ensino bíblico, oração pela família e recepção fraterna a viajantes e irmãos de outras cidades.",
    services: [
      { day: "Terça-feira", time: "19h30", label: "Culto de Doutrina" },
      { day: "Quinta-feira", time: "19h30", label: "Culto de Oração" },
      { day: "Domingo", time: "18h30", label: "Culto da Família" },
    ],
    instagramUrl: "https://www.instagram.com/adportoalegre/",
    youtubeUrl: "https://www.youtube.com/@adportoalegre",
  },
  {
    id: "bola-de-neve-florianopolis-sc",
    name: "Bola de Neve Church — Florianópolis",
    denomination: "Bola de Neve Church",
    city: "Florianópolis",
    state: "SC",
    neighborhood: "Centro / Itacorubi",
    lat: -27.5831,
    lng: -48.5112,
    audience: ["Ênfase em jovens", "Perfil moderno"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Comunidade jovem e acolhedora na ilha, unindo evangelismo na cultura praiana e esportiva, louvor contemporâneo e rede de células semanais.",
    services: [
      { day: "Quinta-feira", time: "20h00", label: "Culto da Palavra" },
      { day: "Domingo", time: "10h00 e 19h00", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Programação semanal nos stories e feed do Instagram com endereço das células por bairro na Grande Florianópolis.",
    instagramUrl: "https://www.instagram.com/boladeneveoficial/",
    youtubeUrl: "https://www.youtube.com/@boladenevechurch",
  },
  {
    id: "sara-nossa-terra-df",
    name: "Sara Nossa Terra — Campus Arena Brasília",
    denomination: "Sara Nossa Terra",
    city: "Brasília",
    state: "DF",
    neighborhood: "Sudoeste / Asa Sul",
    lat: -15.8054,
    lng: -47.9261,
    audience: ["Ênfase em jovens", "Perfil moderno"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja contemporânea com forte presença jovem no Distrito Federal, trilhas de integração para novos convertidos e células em regiões administrativas.",
    services: [
      { day: "Sábado", time: "19h30", label: "Arena Jovem" },
      { day: "Domingo", time: "10h00 e 18h30", label: "Cultos da Família" },
    ],
    weeklyInstagramSchedule:
      "Agenda semanal postada no Instagram com horários dos cultos e roteiro das células.",
    instagramUrl: "https://www.instagram.com/saranossaterraoficial/",
    youtubeUrl: "https://www.youtube.com/@SaraNossaTerraOficial",
  },
  {
    id: "memorial-brasilia-df",
    name: "Igreja Batista Memorial de Brasília",
    denomination: "Batista",
    city: "Brasília",
    state: "DF",
    neighborhood: "Asa Sul",
    lat: -15.8185,
    lng: -47.9082,
    audience: ["Perfil tradicional", "Famílias"],
    model: "Igreja tradicional / litúrgica",
    hasCelula: false,
    celulaLabel: "Sem célula",
    description:
      "Comunidade tradicional na Asa Sul com pregação expositiva consistente, corais e Escola Bíblica Dominical para visitantes e famílias.",
    services: [
      { day: "Domingo", time: "09h30", label: "Escola Bíblica" },
      { day: "Domingo", time: "18h30", label: "Culto de Adoração" },
      { day: "Quarta-feira", time: "19h30", label: "Culto de Oração" },
    ],
    youtubeUrl: "https://www.youtube.com/@memorialbsb",
  },
  {
    id: "ibc-salvador-ba",
    name: "Igreja Batista Caminho das Árvores",
    denomination: "Batista",
    city: "Salvador",
    state: "BA",
    neighborhood: "Caminho das Árvores",
    lat: -12.9817,
    lng: -38.4581,
    audience: ["Famílias", "Perfil moderno", "Ênfase em jovens"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja acolhedora em Salvador com foco em ensino bíblico, discipulado de novos convertidos e células semanais nos bairros da capital baiana.",
    services: [
      { day: "Quarta-feira", time: "19h30", label: "Culto da Palavra" },
      { day: "Domingo", time: "09h00, 11h00 e 18h30", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Card semanal no Instagram informando tema das mensagens, programação infantil e células abertas.",
    instagramUrl: "https://www.instagram.com/ibcaoficial/",
    youtubeUrl: "https://www.youtube.com/@ibcaoficial",
  },
  {
    id: "ad-recife-pe",
    name: "Assembleia de Deus em Pernambuco — Templo Central",
    denomination: "Assembleia de Deus",
    city: "Recife",
    state: "PE",
    neighborhood: "Santo Amaro",
    lat: -8.0468,
    lng: -34.8835,
    audience: ["Perfil tradicional", "Famílias"],
    model: "Igreja tradicional / litúrgica",
    hasCelula: false,
    celulaLabel: "Sem célula",
    description:
      "Igreja pentecostal histórica no Recife, reconhecida pela ortodoxia bíblica, oração fervorosa e recepção calorosa a irmãos em trânsito.",
    services: [
      { day: "Terça-feira", time: "19h00", label: "Culto de Ensino" },
      { day: "Sexta-feira", time: "19h00", label: "Culto de Oração" },
      { day: "Domingo", time: "18h00", label: "Culto Evangélico" },
    ],
    instagramUrl: "https://www.instagram.com/ieadpeoficial/",
    youtubeUrl: "https://www.youtube.com/@RedeBrasilOficial",
  },
  {
    id: "videira-goiania-go",
    name: "Igreja Videira — Goiânia",
    denomination: "Videira",
    city: "Goiânia",
    state: "GO",
    neighborhood: "Setor Bueno",
    lat: -16.7058,
    lng: -49.2665,
    audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Modelo centrado em células nas casas para comunhão e cuidado mútuo, com cultos de celebração aos finais de semana e trilha para novos convertidos.",
    services: [
      { day: "Sábado", time: "19h30", label: "Culto de Jovens" },
      { day: "Domingo", time: "10h00 e 18h30", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Agenda semanal publicada no Instagram com horários de celebrações, encontros de célula e cursos de maturidade.",
    instagramUrl: "https://www.instagram.com/igrejavideira/",
    youtubeUrl: "https://www.youtube.com/@IgrejaVideiraGoiania",
  },
  {
    id: "mir-manaus-am",
    name: "Ministério Internacional da Restauração — Manaus",
    denomination: "Ministério da Restauração",
    city: "Manaus",
    state: "AM",
    neighborhood: "Ponta Negra / Santo Agostinho",
    lat: -3.0811,
    lng: -60.0725,
    audience: ["Famílias", "Perfil moderno", "Ênfase em jovens"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Comunidade pentecostal estruturada em células por toda Manaus, com forte ênfase em discipulado, família e missões na região amazônica.",
    services: [
      { day: "Quarta-feira", time: "19h30", label: "Culto da Palavra" },
      { day: "Sábado", time: "19h00", label: "Culto de Jovens" },
      { day: "Domingo", time: "18h00", label: "Culto da Família" },
    ],
    weeklyInstagramSchedule:
      "Programação semanal divulgada no Instagram com agenda de cultos, congressos e localização de células.",
    instagramUrl: "https://www.instagram.com/mirsede/",
    youtubeUrl: "https://www.youtube.com/@MIRAmazonas",
  },
  {
    id: "canaan-fortaleza-ce",
    name: "Igreja Batista Central de Fortaleza",
    denomination: "Batista",
    city: "Fortaleza",
    state: "CE",
    neighborhood: "Aldeota / Dunas",
    lat: -3.7435,
    lng: -38.4744,
    audience: ["Perfil moderno", "Ênfase em jovens", "Famílias"],
    model: "Igreja em células",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Igreja urbana com linguagem clara, acolhimento intencional de visitantes, pregação bíblica aplicável e células semanais em Fortaleza.",
    services: [
      { day: "Quarta-feira", time: "19h30", label: "Culto de Ensino" },
      { day: "Domingo", time: "09h30, 17h00 e 19h30", label: "Cultos de Celebração" },
    ],
    weeklyInstagramSchedule:
      "Postagem semanal no Instagram com horários dos cultos e formulário rápido para visitar uma célula.",
    instagramUrl: "https://www.instagram.com/ibcfortaleza/",
    youtubeUrl: "https://www.youtube.com/@IBCFortaleza",
  },
  {
    id: "jesuscopy-church-jundiai-sp",
    name: "Igreja JesusCopy — Jundiaí",
    denomination: "JesusCopy",
    city: "Jundiaí",
    state: "SP",
    neighborhood: "Vila Arens / Centro",
    lat: -23.1952,
    lng: -46.8806,
    audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"],
    model: "Igreja contemporânea",
    hasCelula: true,
    celulaLabel: "Com célula",
    description:
      "Comunidade local nascida do movimento JesusCopy, dedicada a formar discípulos apaixonados por Jesus, pela Palavra e pela vida em célula.",
    services: [
      { day: "Quinta-feira", time: "20h00", label: "Culto de Ensino e Oração" },
      { day: "Domingo", time: "10h00 e 18h30", label: "Cultos da Família" },
    ],
    weeklyInstagramSchedule:
      "Publicação semanal no Instagram com agenda de cultos, escola de discipulado e encontros em célula.",
    instagramUrl: "https://www.instagram.com/jesuscopy/",
    youtubeUrl: "https://www.youtube.com/@JesusCopy",
  },
];
