export type BrazilianRegion = "Sudeste" | "Nordeste" | "Sul" | "Centro-Oeste" | "Norte";
export type EventFormat = "Presencial" | "Híbrido" | "Online e Presencial";

export interface NationalEvent {
  id: string;
  name: string;
  organizer: string;
  region: BrazilianRegion;
  city: string;
  state: string;
  period: string;
  format: EventFormat;
  description: string;
  highlights: string[];
  url: string;
  featured?: boolean;
}

export const regionOrder: BrazilianRegion[] = [
  "Sudeste",
  "Nordeste",
  "Sul",
  "Centro-Oeste",
  "Norte",
];

export const nationalEvents: NationalEvent[] = [
  {
    id: "dunamis-conference",
    name: "Dunamis Conference",
    organizer: "Dunamis Movement",
    region: "Sudeste",
    city: "São Paulo",
    state: "SP",
    period: "Anual (geralmente no 2º semestre)",
    format: "Online e Presencial",
    description:
      "Conferência anual do movimento Dunamis reunindo milhares de jovens e líderes cristãos de todo o Brasil para ensino bíblico, adoração e envio missionário.",
    highlights: ["Avivamento universitário e jovem", "Transmissão ao vivo e presencial", "Pregações e oficinas"],
    url: "https://dunamiscon.com.br/",
    featured: true,
  },
  {
    id: "dunamis-farm-awakening",
    name: "Dunamis Farm / Awakening",
    organizer: "Dunamis Movement",
    region: "Sudeste",
    city: "Monteiro Lobato (Dunamis Farm)",
    state: "SP",
    period: "Temporadas ao longo do ano",
    format: "Presencial",
    description:
      "Imersões espirituais e escolas de discipulado na Dunamis Farm voltadas a consagração, vida devocional, formação de caráter e vocação no Reino.",
    highlights: ["Retiro de consagração", "Discipulado intensivo", "Comunhão e missão"],
    url: "https://dunamismovement.com/",
    featured: true,
  },
  {
    id: "conferencia-jesuscopy",
    name: "Conferência JesusCopy",
    organizer: "JesusCopy",
    region: "Sudeste",
    city: "São Paulo / Jundiaí",
    state: "SP",
    period: "Anual",
    format: "Online e Presencial",
    description:
      "Encontro nacional do ministério JesusCopy focado em despertar uma geração para imitar Jesus na vida prática, na igreja local e na sociedade.",
    highlights: ["Ensino sobre discipulado radical", "Liderança jovem", "Acesso posterior a mensagens no YouTube"],
    url: "https://jesuscopy.com/",
    featured: true,
  },
  {
    id: "conferencia-bola-de-neve",
    name: "Conferência Bola de Neve",
    organizer: "Bola de Neve Church",
    region: "Sudeste",
    city: "São Paulo",
    state: "SP",
    period: "Anual",
    format: "Online e Presencial",
    description:
      "Encontro nacional da Bola de Neve Church reunindo igrejas, ministérios e novos convertidos de todo o país em torno da Palavra, adoração e ação evangelística.",
    highlights: ["Unidade de igrejas e células", "Teologia pentecostal aplicada", "Evangelismo e cultura"],
    url: "https://boladeneve.com/",
    featured: true,
  },
  {
    id: "confrajovem-lagoinha",
    name: "Confrajovem",
    organizer: "Igreja Batista da Lagoinha",
    region: "Sudeste",
    city: "Belo Horizonte",
    state: "MG",
    period: "Anual (Semana Santa / Abril)",
    format: "Online e Presencial",
    description:
      "Tradicional congresso de jovens da Lagoinha que atrai caravanas de todo o país para dias de louvor, pregação bíblica e despertamento espiritual.",
    highlights: ["Caravanas de vários estados", "Foco na juventude cristã", "Plenárias e vigílias"],
    url: "https://lagoinha.com/",
  },
  {
    id: "consciencia-crista",
    name: "Encontro para a Consciência Cristã",
    organizer: "VINACC",
    region: "Nordeste",
    city: "Campina Grande",
    state: "PB",
    period: "Anual (período de Carnaval)",
    format: "Online e Presencial",
    description:
      "Um dos maiores encontros cristãos de ensino bíblico e teologia do Brasil, com entrada gratuita para plenárias e forte participação de igrejas de todo o Nordeste.",
    highlights: ["Entrada franca nas plenárias", "Teologia, apologética e família", "Feira literária cristã"],
    url: "https://conscienciacrista.org.br/",
    featured: true,
  },
  {
    id: "dunamis-nordeste-pocket",
    name: "Dunamis Pockets — Edição Nordeste",
    organizer: "Dunamis Movement",
    region: "Nordeste",
    city: "Recife / Fortaleza",
    state: "PE",
    period: "Edições regionais semestrais",
    format: "Presencial",
    description:
      "Encontros regionais itinerantes do movimento Dunamis levando ensino sobre avivamento, evangelismo universitário e oração às capitais nordestinas.",
    highlights: ["Conexão entre jovens e campi universitários", "Adoração e envio local", "Acolhimento interdenominacional"],
    url: "https://dunamismovement.com/",
  },
  {
    id: "gideoes-missionarios",
    name: "Congresso Internacional dos Gideões Missionários",
    organizer: "Gideões Missionários da Última Hora",
    region: "Sul",
    city: "Camboriú",
    state: "SC",
    period: "Anual (Abril/Maio)",
    format: "Online e Presencial",
    description:
      "Um dos maiores congressos missionários da América Latina, reunindo igrejas pentecostais e evangélicas em torno da obra missionária no Brasil e no exterior.",
    highlights: ["Relatórios missionários", "Oração pelas nações", "Grande concentração no Sul"],
    url: "https://gideoes.com.br/",
    featured: true,
  },
  {
    id: "conferencia-pib-curitiba",
    name: "Conferência Anual de Igreja em Células — PIB Curitiba",
    organizer: "Primeira Igreja Batista de Curitiba",
    region: "Sul",
    city: "Curitiba",
    state: "PR",
    period: "Anual",
    format: "Híbrido",
    description:
      "Capacitação para pastores, líderes de célula e membros sobre discipulado, cuidado pastoral e evangelismo urbano no Sul do Brasil.",
    highlights: ["Treinamento de líderes de célula", "Oficinas práticas", "Integração de novos convertidos"],
    url: "https://pibcuritiba.org.br/",
  },
  {
    id: "arena-jovem-brasilia",
    name: "Conferência Arena Jovem Nacional",
    organizer: "Sara Nossa Terra",
    region: "Centro-Oeste",
    city: "Brasília",
    state: "DF",
    period: "Anual",
    format: "Online e Presencial",
    description:
      "Grande encontro juvenil na capital federal com foco em identidade cristã, serviço na igreja local e liderança em células.",
    highlights: ["Mobilização do Centro-Oeste", "Cultos temáticos para jovens", "Forte presença de células"],
    url: "https://saranossaterra.com.br/",
  },
  {
    id: "conferencia-radicais-livres",
    name: "Conferência Radicais Livres",
    organizer: "Igreja Videira",
    region: "Centro-Oeste",
    city: "Goiânia",
    state: "GO",
    period: "Anual",
    format: "Online e Presencial",
    description:
      "Evento nacional sediado em Goiânia voltado à juventude cristã, enfatizando vida de oração, santidade, evangelismo e multiplicação de células.",
    highlights: ["Encontro de juventude em Goiânia", "Ensino sobre células e discipulado", "Plenárias abertas"],
    url: "https://videira.com.br/",
    featured: true,
  },
  {
    id: "congresso-amazonia-missoes",
    name: "Congresso Internacional de Visão e Missões na Amazônia",
    organizer: "Ministério Internacional da Restauração",
    region: "Norte",
    city: "Manaus",
    state: "AM",
    period: "Anual (Junho)",
    format: "Online e Presencial",
    description:
      "Grande encontro cristão da região Norte reunindo igrejas amazônicas e caravanas ribeirinhas em torno de adoração, discipulado em células e missões.",
    highlights: ["Foco na região Norte e povos amazônicos", "Discipulado e família", "Caravanas de estados vizinhos"],
    url: "https://mir12.com.br/",
    featured: true,
  },
  {
    id: "despertar-belem-norte",
    name: "Congresso da UMADBEL — Assembleia de Deus em Belém",
    organizer: "Assembleia de Deus em Belém (Igreja-Mãe)",
    region: "Norte",
    city: "Belém",
    state: "PA",
    period: "Anual (2º semestre)",
    format: "Online e Presencial",
    description:
      "Tradicional congresso da juventude e igrejas em Belém do Pará — berço do pentecostalismo no Brasil — dedicado à Palavra, oração e envio missionário na Amazônia.",
    highlights: ["Igreja-Mãe em Belém do Pará", "Foco evangelístico e missionário no Norte", "Mobilização de jovens"],
    url: "https://adbelem.org.br/",
  },
];
