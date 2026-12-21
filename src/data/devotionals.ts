import { bibleCatalog, getBibleBook } from "./bible-catalog.ts";

export interface DevotionalDay {
  day: number;
  title: string;
  theme: string;
  book: string;
  bookName: string;
  chapter: number;
  verseRange: string;
  readerHref: string;
  meditation: string;
  reflectionQuestion: string;
  prayer: string;
}

export interface ChronologicalReading {
  id: string;
  label: string;
  book: string;
  bookName: string;
  chapter: number;
  focus: string;
  readerHref: string;
}

export interface ChronologicalBlock {
  id: string;
  order: number;
  era: string;
  period: string;
  title: string;
  historicalContext: string;
  readings: ChronologicalReading[];
}

export type DevotionalTheme =
  | "Fundamentos da fé"
  | "Vida no Espírito e oração"
  | "Sabedoria diária"
  | "Evangelhos e discipulado"
  | "Esperança e perseverança";

export type DevotionalDuration = 7 | 14 | 21 | 30;
export type DevotionalPace = "Leve" | "Moderado" | "Profundo";

export interface CustomDevotionalConfig {
  theme: DevotionalTheme;
  duration: DevotionalDuration;
  pace: DevotionalPace;
}

export interface CustomDevotionalEntry {
  day: number;
  title: string;
  book: string;
  bookName: string;
  chapter: number;
  readerHref: string;
  focus: string;
  meditation: string;
  practice: string;
  prayer: string;
}

export interface CustomDevotionalPlan {
  config: CustomDevotionalConfig;
  summary: string;
  paceGuide: string;
  entries: CustomDevotionalEntry[];
}

export const DEVOTIONAL_THEMES: readonly DevotionalTheme[] = [
  "Fundamentos da fé",
  "Vida no Espírito e oração",
  "Sabedoria diária",
  "Evangelhos e discipulado",
  "Esperança e perseverança",
] as const;

export const DEVOTIONAL_DURATIONS: readonly DevotionalDuration[] = [7, 14, 21, 30] as const;
export const DEVOTIONAL_PACES: readonly DevotionalPace[] = ["Leve", "Moderado", "Profundo"] as const;

interface AnchorDevotional {
  title: string;
  theme: string;
  book: string;
  chapter: number;
  verseRange: string;
  meditation: string;
  reflectionQuestion: string;
  prayer: string;
}

const ANCHOR_BY_DAY: Record<number, AnchorDevotional> = {
  1: {
    title: "A luz que inaugura o novo tempo",
    theme: "Criação e propósito",
    book: "gn",
    chapter: 1,
    verseRange: "Gênesis 1:1-5, 26-31",
    meditation:
      "Toda caminhada com Deus começa reconhecendo quem Ele é: o Criador cuja palavra traz ordem ao caos e luz às trevas. Antes de qualquer tarefa ou meta deste ano, somos lembrados de que fomos feitos à imagem de Deus para caminhar em comunhão com Ele.",
    reflectionQuestion: "Em qual área da sua rotina hoje você precisa ouvir a voz de Deus dizendo 'Haja luz'?",
    prayer: "Senhor Criador, ordena meus passos neste novo ciclo e renova em mim a consciência da tua presença.",
  },
  2: {
    title: "O Verbo que armou tenda entre nós",
    theme: "Encarnação e graça",
    book: "jo",
    chapter: 1,
    verseRange: "João 1:1-16",
    meditation:
      "A Palavra eterna não permaneceu distante em abstrações filosóficas: fez-se carne e habitou entre nós, cheia de graça e verdade. A espiritualidade cristã nasce do encontro real com Jesus, de cuja plenitude recebemos graça sobre graça.",
    reflectionQuestion: "Como a certeza de que Cristo caminha perto muda sua maneira de lidar com os desafios de hoje?",
    prayer: "Jesus, Palavra viva do Pai, ensina-me a receber tua graça e a refletir tua luz nas minhas atitudes.",
  },
  23: {
    title: "Descanso mesmo no vale escuro",
    theme: "Cuidado pastoral de Deus",
    book: "sl",
    chapter: 23,
    verseRange: "Salmos 23:1-6",
    meditation:
      "Davi não promete um caminho sem vales sombrios, mas afirma uma companhia invencível dentro deles. Quando o Senhor é o nosso pastor, a provisão, o refrigério e a direção caminham juntas até mesmo diante de opositores.",
    reflectionQuestion: "O que você tem tentado controlar sozinho que precisa entregar hoje ao cuidado do Bom Pastor?",
    prayer: "Senhor, meu pastor, acalma minha ansiedade e guia-me pelas veredas da justiça por amor do teu nome.",
  },
  40: {
    title: "As bem-aventuranças do Reino",
    theme: "Caráter do discípulo",
    book: "mt",
    chapter: 5,
    verseRange: "Mateus 5:3-16",
    meditation:
      "No Sermão do Monte, Jesus inverte os valores de poder deste mundo: os humildes de espírito, os mansos e os pacificadores são chamados bem-aventurados. Ser sal da terra e luz do mundo é viver essa coerência no cotidiano.",
    reflectionQuestion: "Qual das bem-aventuranças confronta mais diretamente suas reações nesta semana?",
    prayer: "Pai celestial, molda meu caráter segundo o ensino de Jesus para que minhas obras glorifiquem o teu nome.",
  },
  53: {
    title: "O Servo que carregou nossas dores",
    theme: "Cruz e redenção",
    book: "is",
    chapter: 53,
    verseRange: "Isaías 53:1-12",
    meditation:
      "Séculos antes da crucificação, Isaías anunciou o Servo justo que não fugiu da dor humana, mas assumiu nossas transgressões para nos dar paz. A cruz não foi um acidente histórico; foi o coração redentor de Deus em ação.",
    reflectionQuestion: "De que forma a obra redentora de Cristo traz descanso à sua consciência hoje?",
    prayer: "Obrigado, Senhor Jesus, porque o castigo que nos traz a paz esteve sobre ti. Ensina-me a viver em gratidão.",
  },
  90: {
    title: "Nascer de novo pelo Espírito",
    theme: "Novo nascimento",
    book: "jo",
    chapter: 3,
    verseRange: "João 3:1-17",
    meditation:
      "Nicodemos tinha conhecimento religioso e prestígio, mas Jesus lhe mostrou que a entrada no Reino exige um novo nascimento operado pelo Espírito Santo. Como o vento que não se aprisiona, a ação de Deus transforma de dentro para fora.",
    reflectionQuestion: "Sua fé hoje está apoiada apenas em hábitos externos ou em uma renovação viva pelo Espírito?",
    prayer: "Espírito de Deus, sopra vida nova sobre meu coração e fortalece minha confiança no amor do Pai.",
  },
  119: {
    title: "Lâmpada para os passos diários",
    theme: "Amor às Escrituras",
    book: "sl",
    chapter: 119,
    verseRange: "Salmos 119:1-11, 89-105",
    meditation:
      "A Palavra de Deus não ilumina quilômetros à frente de uma só vez, mas funciona como lâmpada para os pés — dá clareza exata para o próximo passo em obediência. Guardar as Escrituras no coração protege nossas escolhas.",
    reflectionQuestion: "Qual versículo você pode memorizar hoje para guiar suas decisões nesta semana?",
    prayer: "Senhor, abre meus olhos para contemplar as maravilhas da tua Palavra e firma meus passos no teu caminho.",
  },
  150: {
    title: "O derramamento do Espírito e a igreja viva",
    theme: "Pentecostes e missão",
    book: "at",
    chapter: 2,
    verseRange: "Atos 2:1-17, 38-42",
    meditation:
      "Em Pentecostes, discípulos comuns reunidos em oração foram revestidos do Espírito Santo para testemunhar com ousadia. A igreja nasceu marcada por ensino apostólico, comunhão sincera, partir do pão e oração perseverante.",
    reflectionQuestion: "Qual prática de Atos 2:42 precisa ganhar mais espaço na sua vida comunitária?",
    prayer: "Vem, Espírito Santo, enche nossa vida de ousadia, amor fraternal e fidelidade ao Evangelho.",
  },
  200: {
    title: "O caminho mais excelente do amor",
    theme: "Amor cristão",
    book: "1co",
    chapter: 13,
    verseRange: "1 Coríntios 13:1-13",
    meditation:
      "Dons espirituais, conhecimento e coragem perdem o centro quando não são governados pelo amor paciente e bondoso. Paulo lembra que profecias passarão, mas fé, esperança e amor permanecem — e o maior deles é o amor.",
    reflectionQuestion: "Com quem Deus está chamando você a exercitar paciência e bondade concretas hoje?",
    prayer: "Pai de amor, livra-me de buscar apenas dons sem caráter; derrama teu amor em meu coração.",
  },
  250: {
    title: "Salvos pela graça para boas obras",
    theme: "Graça e vocação",
    book: "ef",
    chapter: 2,
    verseRange: "Efésios 2:1-10",
    meditation:
      "Não nos salvamos por desempenho moral; é pela graça, mediante a fé, que recebemos vida com Cristo. Ainda assim, a graça nunca nos deixa passivos: fomos recriados em Cristo Jesus como obra-prima para praticar boas obras.",
    reflectionQuestion: "Você tem vivido mais sob o peso da culpa ou sob a liberdade grata da graça?",
    prayer: "Deus rico em misericórdia, obrigado pela salvação gratuita. Guia-me nas boas obras que preparaste para hoje.",
  },
  300: {
    title: "A paz que guarda mente e coração",
    theme: "Alegria e oração",
    book: "fp",
    chapter: 4,
    verseRange: "Filipenses 4:4-13",
    meditation:
      "Escrevendo de uma prisão, Paulo ensina o antídoto para a ansiedade: transformar preocupações em oração acompanhada de ações de graças. A resposta prometida é a paz de Deus fazendo guarda ao redor da mente e do coração.",
    reflectionQuestion: "Que preocupação específica você pode converter agora em oração e gratidão?",
    prayer: "Senhor, entrego minhas inquietações em tuas mãos e recebo a paz que excede todo o entendimento.",
  },
  359: {
    title: "Boas novas de grande alegria",
    theme: "Natal e humildade",
    book: "lc",
    chapter: 2,
    verseRange: "Lucas 2:6-14",
    meditation:
      "O Salvador do mundo não foi anunciado primeiro nos palácios de Roma, mas a pastores simples vigiando seus rebanhos à noite. O Reino de Deus irrompe com humildade, trazendo glória a Deus nas alturas e paz na terra.",
    reflectionQuestion: "Como cultivar um coração simples e atento para perceber o agir de Deus hoje?",
    prayer: "Cristo Salvador, renova em mim a alegria da tua chegada e faz de mim instrumento da tua paz.",
  },
  365: {
    title: "Eis que faço novas todas as coisas",
    theme: "Nova criação e esperança",
    book: "ap",
    chapter: 21,
    verseRange: "Apocalipse 21:1-5",
    meditation:
      "A história bíblica termina não em fuga deste mundo, mas na renovação plena de céus e terra onde o próprio Deus habita com o seu povo. Toda lágrima será enxugada, pois Aquele que está no trono faz novas todas as coisas.",
    reflectionQuestion: "Como a esperança da Nova Jerusalém fortalece sua perseverança para o próximo ano?",
    prayer: "Senhor eterno, sustenta minha esperança até o dia em que veremos face a face a tua glória. Amém.",
  },
};

const MONTHLY_THEMES: string[] = [
  "Princípios e aliança",
  "Identidade e vocação",
  "Fidelidade no deserto",
  "Cruz e ressurreição",
  "Vida no Espírito",
  "Sabedoria prática",
  "Oração e louvor",
  "Amor e comunhão",
  "Justiça e misericórdia",
  "Perseverança na prova",
  "Gratidão e contentamento",
  "Esperança eterna",
];

const CURATED_ROTATION_PASSAGES: {
  book: string;
  chapter: number;
  title: string;
  meditation: string;
  question: string;
  prayer: string;
}[] = [
  {
    book: "gn",
    chapter: 1,
    title: "A ordem que nasce da Palavra",
    meditation:
      "Diante do vazio e da confusão, a voz de Deus estabelece sentido, beleza e propósito para toda a criação.",
    question: "Onde você precisa confiar na soberania criadora de Deus hoje?",
    prayer: "Senhor, traz clareza e ordem aos meus pensamentos e decisões neste dia.",
  },
  {
    book: "sl",
    chapter: 23,
    title: "Suficiência no Bom Pastor",
    meditation:
      "A verdadeira segurança não vem da ausência de perigos, mas da presença fiel do Pastor que conduz a águas tranquilas.",
    question: "O que significa descansar em Deus em meio às demandas desta semana?",
    prayer: "Bom Pastor, restaura minha alma e ensina-me a confiar na tua provisão.",
  },
  {
    book: "sl",
    chapter: 119,
    title: "Caminho iluminado pelas Escrituras",
    meditation:
      "Meditar diariamente na Palavra forma convicções firmes antes que as tempestades cheguem.",
    question: "Qual tempo fixo você tem separado para ouvir Deus através da Bíblia?",
    prayer: "Deus fiel, firma meu coração nos teus ensinamentos.",
  },
  {
    book: "is",
    chapter: 53,
    title: "A força que vem pela entrega",
    meditation:
      "O Messias prometido vence não pela violência, mas pela entrega sacrificial em favor de muitos.",
    question: "Como a humildade de Cristo inspira seus relacionamentos hoje?",
    prayer: "Senhor Jesus, obrigado por carregares nossas dores e nos reconciliares com o Pai.",
  },
  {
    book: "mt",
    chapter: 5,
    title: "Luz visível no cotidiano",
    meditation:
      "A espiritualidade do Sermão do Monte não se esconde do mundo; ela o transforma por meio da mansidão e da misericórdia.",
    question: "Que atitude prática de bondade você pode exercer hoje sem esperar retorno?",
    prayer: "Pai, faz minha vida refletir o caráter do teu Reino diante das pessoas.",
  },
  {
    book: "mc",
    chapter: 14,
    title: "Graça maior que nossas quedas",
    meditation:
      "Mesmo diante da fraqueza de Pedro na noite da traição, Jesus já preparava o caminho da restauração e do perdão.",
    question: "Há alguma falha do passado que você ainda precisa entregar à graça de Cristo?",
    prayer: "Senhor, guarda-me da autossuficiência e sustenta minha fidelidade na prova.",
  },
  {
    book: "lc",
    chapter: 2,
    title: "A glória revelada aos simples",
    meditation:
      "Deus escolheu anunciar o maior evento da história a trabalhadores comuns na vigília da noite.",
    question: "Você tem cultivado humildade para reconhecer Deus nas coisas simples?",
    prayer: "Senhor, dá-me um coração atento e grato pela boa notícia do Salvador.",
  },
  {
    book: "jo",
    chapter: 1,
    title: "Luz que as trevas não vencem",
    meditation:
      "Nenhuma escuridão histórica ou pessoal tem poder para apagar a luz do Verbo encarnado.",
    question: "Em que situação você precisa reafirmar hoje que Cristo é maior que as trevas?",
    prayer: "Jesus, luz do mundo, brilha sobre minha casa e minha vocação.",
  },
  {
    book: "jo",
    chapter: 3,
    title: "Amor que envia e salva",
    meditation:
      "O Evangelho não nasce de condenação, mas do amor generoso do Pai que entregou o Filho para dar vida eterna.",
    question: "Como você pode compartilhar hoje essa mensagem de esperança com alguém próximo?",
    prayer: "Pai, aprofunda minha fé no teu amor e renova meu coração pelo teu Espírito.",
  },
  {
    book: "jo",
    chapter: 4,
    title: "Adoração em espírito e em verdade",
    meditation:
      "Jesus rompe barreiras culturais junto ao poço de Jacó para oferecer água viva e ensinar que o culto verdadeiro nasce do íntimo.",
    question: "Sua adoração está presa a lugares e rituais ou flui de um relacionamento sincero?",
    prayer: "Senhor, mata minha sede espiritual com tua água viva e ensina-me a adorar-te em verdade.",
  },
  {
    book: "jo",
    chapter: 21,
    title: "Chamado renovado após o fracasso",
    meditation:
      "Na praia da Galileia, Jesus não humilha Pedro pelas três negações; Ele restaura sua vocação com três convites ao amor e ao serviço.",
    question: "Como responder hoje com amor fiel ao chamado que Jesus confiou a você?",
    prayer: "Senhor, tu sabes todas as coisas e sabes que te amo; capacita-me a servir aos teus.",
  },
  {
    book: "at",
    chapter: 2,
    title: "Unidade e poder para testemunhar",
    meditation:
      "O Espírito Santo é derramado não para exibir indivíduos, mas para formar uma comunidade adoradora e missionária.",
    question: "De que forma você pode fortalecer a comunhão da sua igreja local esta semana?",
    prayer: "Espírito Santo, renova em nós o fervor da oração e o amor pela tua igreja.",
  },
  {
    book: "rm",
    chapter: 8,
    title: "Nenhuma condenação e nenhuma separação",
    meditation:
      "Em Cristo, vivemos sob a dupla certeza da libertação da culpa e de um amor do qual nada na criação pode nos separar.",
    question: "Qual medo atual perde força quando você se lembra de Romanos 8:38-39?",
    prayer: "Pai, obrigado porque em Cristo somos mais que vencedores pelo teu amor.",
  },
  {
    book: "1co",
    chapter: 13,
    title: "A medida eterna do amor",
    meditation:
      "Sem amor, até a eloquência espiritual vira ruído; com amor, os gestos simples ganham peso eterno.",
    question: "Qual aspecto do amor em 1 Coríntios 13 você precisa praticar com mais intencionalidade hoje?",
    prayer: "Senhor, ensina-me a amar com paciência, verdade e perseverança.",
  },
  {
    book: "1co",
    chapter: 14,
    title: "Dons orientados para a edificação",
    meditation:
      "Toda manifestação espiritual na igreja tem um critério claro: edificar, exortar e consolar o corpo de Cristo.",
    question: "Como seus dons e talentos têm abençoado outras pessoas ao seu redor?",
    prayer: "Espírito de Deus, usa minha vida para edificar e consolar a tua igreja.",
  },
  {
    book: "ef",
    chapter: 2,
    title: "Obra-prima da graça divina",
    meditation:
      "A graça resgata quem estava morto nos pecados e o transforma em habitação do Espírito junto com irmãos de todo povo.",
    question: "Como a graça recebida de Deus deve moldar a maneira como você acolhe o próximo?",
    prayer: "Deus de misericórdia, obrigado por nos fazer tua família em Cristo Jesus.",
  },
  {
    book: "fp",
    chapter: 4,
    title: "Mente guardada pela paz de Deus",
    meditation:
      "Disciplinar os pensamentos no que é verdadeiro, nobre e digno de louvor abre espaço para o contentamento em Cristo.",
    question: "Que pensamentos ansiosos precisam ser substituídos pela gratidão hoje?",
    prayer: "Senhor, guarda meu coração e minha mente em Cristo Jesus.",
  },
  {
    book: "ap",
    chapter: 21,
    title: "Deus habitando com seu povo",
    meditation:
      "A promessa final das Escrituras assegura que o sofrimento tem prazo de validade, mas a comunhão com Deus é eterna.",
    question: "Como essa esperança transforma a maneira como você enfrenta o dia de hoje?",
    prayer: "Senhor, sustenta minha fé até o pleno cumprimento das tuas promessas.",
  },
];

// Sequência canônica contínua para complementar os 365 dias além dos capítulos-âncora
const CANON_CHAPTER_SEQUENCE: { book: string; chapter: number }[] = bibleCatalog.flatMap(
  (book) =>
    Array.from({ length: book.chapters }, (_, idx) => ({
      book: book.id,
      chapter: idx + 1,
    })),
);

export function getDayOfYear(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDayMs = 1000 * 60 * 60 * 24;
  const rawDay = Math.floor(diff / oneDayMs);
  return Math.max(1, Math.min(365, rawDay));
}

export function getDevotionalDay(day: number): DevotionalDay {
  const clampedDay = Math.max(
    1,
    Math.min(365, Math.floor(Number.isFinite(day) ? day : 1)),
  );

  const anchor = ANCHOR_BY_DAY[clampedDay];
  if (anchor) {
    const bookMeta = getBibleBook(anchor.book) ?? bibleCatalog[0];
    return {
      day: clampedDay,
      title: anchor.title,
      theme: anchor.theme,
      book: bookMeta.id,
      bookName: bookMeta.name,
      chapter: anchor.chapter,
      verseRange: anchor.verseRange,
      readerHref: `/biblias?book=${encodeURIComponent(bookMeta.id)}&chapter=${anchor.chapter}&version=NVI`,
      meditation: anchor.meditation,
      reflectionQuestion: anchor.reflectionQuestion,
      prayer: anchor.prayer,
    };
  }

  const rotation =
    CURATED_ROTATION_PASSAGES[(clampedDay - 1) % CURATED_ROTATION_PASSAGES.length];
  const canonIdx = Math.floor(((clampedDay - 1) * CANON_CHAPTER_SEQUENCE.length) / 365);
  const canonRef =
    clampedDay % 3 === 0
      ? rotation
      : (CANON_CHAPTER_SEQUENCE[canonIdx] ?? rotation);

  const bookMeta = getBibleBook(canonRef.book) ?? bibleCatalog[0];
  const monthIdx = Math.min(11, Math.floor((clampedDay - 1) / 30.5));
  const theme = MONTHLY_THEMES[monthIdx];

  return {
    day: clampedDay,
    title: `${rotation.title} — Dia ${clampedDay}`,
    theme,
    book: bookMeta.id,
    bookName: bookMeta.name,
    chapter: canonRef.chapter,
    verseRange: `${bookMeta.name} ${canonRef.chapter}`,
    readerHref: `/biblias?book=${encodeURIComponent(bookMeta.id)}&chapter=${canonRef.chapter}&version=NVI`,
    meditation: `${rotation.meditation} Na leitura de ${bookMeta.name} ${canonRef.chapter}, observe como a fidelidade de Deus sustenta a caminhada diária dentro do tema "${theme}".`,
    reflectionQuestion: rotation.question,
    prayer: rotation.prayer,
  };
}

export const chronologicalBlocks: ChronologicalBlock[] = [
  {
    id: "crono-origens",
    order: 1,
    era: "Criação e Origens",
    period: "Origens – c. 2000 a.C.",
    title: "Criação, queda e o sofrimento de Jó",
    historicalContext:
      "A narrativa bíblica inicia estabelecendo Deus como Criador bom. Estudiosos situam o cenário patriarcal do livro de Jó neste período antigo do Crescente Fértil.",
    readings: [
      {
        id: "cr-gn-1",
        label: "Gênesis 1",
        book: "gn",
        bookName: "Gênesis",
        chapter: 1,
        focus: "Criação ordenada pela Palavra de Deus e vocação humana.",
        readerHref: "/biblias?book=gn&chapter=1&version=NVI",
      },
      {
        id: "cr-job-1",
        label: "Jó 1",
        book: "job",
        bookName: "Jó",
        chapter: 1,
        focus: "Integridade diante da prova antes mesmo da Lei mosaica.",
        readerHref: "/biblias?book=job&chapter=1&version=NVI",
      },
      {
        id: "cr-gn-12",
        label: "Gênesis 12",
        book: "gn",
        bookName: "Gênesis",
        chapter: 12,
        focus: "Chamado de Abraão e promessa de bênção para todas as famílias da terra.",
        readerHref: "/biblias?book=gn&chapter=12&version=NVI",
      },
    ],
  },
  {
    id: "crono-exodo-alianca",
    order: 2,
    era: "Êxodo e Aliança",
    period: "c. 1700 – 1250 a.C.",
    title: "Libertação do Egito e formação de um povo",
    historicalContext:
      "Israel sai da escravidão no Egito, recebe a Torá no Sinai e aprende a viver como comunidade santa ao redor do Tabernáculo.",
    readings: [
      {
        id: "cr-ex-12",
        label: "Êxodo 12",
        book: "ex",
        bookName: "Êxodo",
        chapter: 12,
        focus: "O cordeiro da Páscoa e o livramento pelo sangue na porta.",
        readerHref: "/biblias?book=ex&chapter=12&version=NVI",
      },
      {
        id: "cr-dt-6",
        label: "Deuteronômio 6",
        book: "dt",
        bookName: "Deuteronômio",
        chapter: 6,
        focus: "O Shemá: amar ao Senhor de todo coração e ensinar aos filhos.",
        readerHref: "/biblias?book=dt&chapter=6&version=NVI",
      },
    ],
  },
  {
    id: "crono-reino-poesia",
    order: 3,
    era: "Reino Unido e Sabedoria",
    period: "c. 1050 – 930 a.C.",
    title: "Salmos de Davi e sabedoria de Salomão",
    historicalContext:
      "Com Jerusalém estabelecida como capital e o culto organizado no templo, florescem os cânticos de adoração e a literatura sapiencial de Israel.",
    readings: [
      {
        id: "cr-sl-23",
        label: "Salmos 23",
        book: "sl",
        bookName: "Salmos",
        chapter: 23,
        focus: "Confiança pessoal de Davi no Senhor como Pastor.",
        readerHref: "/biblias?book=sl&chapter=23&version=NVI",
      },
      {
        id: "cr-sl-119",
        label: "Salmos 119",
        book: "sl",
        bookName: "Salmos",
        chapter: 119,
        focus: "Devoção meditativa à Palavra como lâmpada e luz.",
        readerHref: "/biblias?book=sl&chapter=119&version=NVI",
      },
      {
        id: "cr-pv-3",
        label: "Provérbios 3",
        book: "pv",
        bookName: "Provérbios",
        chapter: 3,
        focus: "Sabedoria prática e confiança no Senhor em todo caminho.",
        readerHref: "/biblias?book=pv&chapter=3&version=NVI",
      },
    ],
  },
  {
    id: "crono-profetas-exilio",
    order: 4,
    era: "Profetas, Exílio e Retorno",
    period: "930 – 400 a.C.",
    title: "Juízo, consolo e promessa messiânica",
    historicalContext:
      "Diante da divisão do reino, das invasões assíria e babilônica e da reconstrução pós-exílio, os profetas apontam para o Servo Sofredor e a nova aliança.",
    readings: [
      {
        id: "cr-is-53",
        label: "Isaías 53",
        book: "is",
        bookName: "Isaías",
        chapter: 53,
        focus: "O Servo Sofredor que toma sobre si nossas transgressões.",
        readerHref: "/biblias?book=is&chapter=53&version=NVI",
      },
      {
        id: "cr-jr-31",
        label: "Jeremias 31",
        book: "jr",
        bookName: "Jeremias",
        chapter: 31,
        focus: "Promessa da nova aliança gravada no coração.",
        readerHref: "/biblias?book=jr&chapter=31&version=NVI",
      },
    ],
  },
  {
    id: "crono-evangelhos",
    order: 5,
    era: "Vida e Ministério de Jesus",
    period: "c. 4 a.C. – 30/33 d.C.",
    title: "Encarnação, Reino dos Céus, cruz e ressurreição",
    historicalContext:
      "Na Judeia e na Galileia sob domínio romano, Jesus inaugura o Reino de Deus em palavras e sinais, morre na cruz na Páscoa e ressuscita ao terceiro dia.",
    readings: [
      {
        id: "cr-lc-2",
        label: "Lucas 2",
        book: "lc",
        bookName: "Lucas",
        chapter: 2,
        focus: "Nascimento em Belém e boas novas aos pastores.",
        readerHref: "/biblias?book=lc&chapter=2&version=NVI",
      },
      {
        id: "cr-jo-1",
        label: "João 1",
        book: "jo",
        bookName: "João",
        chapter: 1,
        focus: "O Verbo eterno habitando entre nós.",
        readerHref: "/biblias?book=jo&chapter=1&version=NVI",
      },
      {
        id: "cr-mt-5",
        label: "Mateus 5",
        book: "mt",
        bookName: "Mateus",
        chapter: 5,
        focus: "Sermão do Monte: ética e caráter do Reino.",
        readerHref: "/biblias?book=mt&chapter=5&version=NVI",
      },
      {
        id: "cr-jo-3",
        label: "João 3",
        book: "jo",
        bookName: "João",
        chapter: 3,
        focus: "Novo nascimento e o amor salvador de Deus.",
        readerHref: "/biblias?book=jo&chapter=3&version=NVI",
      },
      {
        id: "cr-jo-4",
        label: "João 4",
        book: "jo",
        bookName: "João",
        chapter: 4,
        focus: "Água viva e adoração em espírito e em verdade.",
        readerHref: "/biblias?book=jo&chapter=4&version=NVI",
      },
      {
        id: "cr-mc-14",
        label: "Marcos 14",
        book: "mc",
        bookName: "Marcos",
        chapter: 14,
        focus: "Última ceia, Getsêmani e o aviso antes dos cantos do galo.",
        readerHref: "/biblias?book=mc&chapter=14&version=NVI",
      },
      {
        id: "cr-jo-21",
        label: "João 21",
        book: "jo",
        bookName: "João",
        chapter: 21,
        focus: "Jesus ressurreto restaura Pedro à beira do mar.",
        readerHref: "/biblias?book=jo&chapter=21&version=NVI",
      },
    ],
  },
  {
    id: "crono-igreja-primitiva",
    order: 6,
    era: "Igreja Primitiva e Consumação",
    period: "30 – 100 d.C.",
    title: "Pentecoste, cartas apostólicas e nova criação",
    historicalContext:
      "Do derramamento do Espírito em Jerusalém às igrejas de Roma, Corinto, Éfeso e Filipos, os apóstolos ensinam a viver pelo Espírito até a volta de Cristo.",
    readings: [
      {
        id: "cr-at-2",
        label: "Atos 2",
        book: "at",
        bookName: "Atos",
        chapter: 2,
        focus: "Pentecoste e os pilares da comunidade apostólica.",
        readerHref: "/biblias?book=at&chapter=2&version=NVI",
      },
      {
        id: "cr-1co-13",
        label: "1 Coríntios 13",
        book: "1co",
        bookName: "1 Coríntios",
        chapter: 13,
        focus: "O amor como excelência acima de todo dom.",
        readerHref: "/biblias?book=1co&chapter=13&version=NVI",
      },
      {
        id: "cr-1co-14",
        label: "1 Coríntios 14",
        book: "1co",
        bookName: "1 Coríntios",
        chapter: 14,
        focus: "Dons espirituais e culto para edificação mútua.",
        readerHref: "/biblias?book=1co&chapter=14&version=NVI",
      },
      {
        id: "cr-rm-8",
        label: "Romanos 8",
        book: "rm",
        bookName: "Romanos",
        chapter: 8,
        focus: "Vida no Espírito e amor inseparável de Deus.",
        readerHref: "/biblias?book=rm&chapter=8&version=NVI",
      },
      {
        id: "cr-ef-2",
        label: "Efésios 2",
        book: "ef",
        bookName: "Efésios",
        chapter: 2,
        focus: "Salvação pela graça e unidade em Cristo.",
        readerHref: "/biblias?book=ef&chapter=2&version=NVI",
      },
      {
        id: "cr-fp-4",
        label: "Filipenses 4",
        book: "fp",
        bookName: "Filipenses",
        chapter: 4,
        focus: "Alegria, oração grata e paz que guarda a mente.",
        readerHref: "/biblias?book=fp&chapter=4&version=NVI",
      },
      {
        id: "cr-ap-21",
        label: "Apocalipse 21",
        book: "ap",
        bookName: "Apocalipse",
        chapter: 21,
        focus: "Novos céus, nova terra e a presença eterna de Deus.",
        readerHref: "/biblias?book=ap&chapter=21&version=NVI",
      },
    ],
  },
];

const THEME_PLAYLISTS: Record<
  DevotionalTheme,
  { book: string; chapter: number; title: string; focus: string; meditation: string; prayer: string }[]
> = {
  "Fundamentos da fé": [
    {
      book: "gn",
      chapter: 1,
      title: "Deus, o Criador",
      focus: "Origem do mundo, bondade da criação e dignidade humana.",
      meditation: "A fé bíblica começa reconhecendo que o universo não é fruto do acaso, mas da palavra amorosa de Deus.",
      prayer: "Criador eterno, firma minha mente na verdade da tua soberania.",
    },
    {
      book: "jo",
      chapter: 1,
      title: "Cristo, a Palavra viva",
      focus: "Divindade e encarnação de Jesus.",
      meditation: "Em Jesus contemplamos exatamente quem Deus é: cheio de graça e verdade.",
      prayer: "Senhor Jesus, revela-te a mim com clareza através das Escrituras.",
    },
    {
      book: "jo",
      chapter: 3,
      title: "Novo nascimento e salvação",
      focus: "Ação do Espírito e o amor do Pai em João 3:16.",
      meditation: "Entrar no Reino não é reforma superficial, mas vida nova gerada pelo Espírito.",
      prayer: "Pai, aprofunda minha confiança no sacrifício de Cristo.",
    },
    {
      book: "ef",
      chapter: 2,
      title: "Pela graça, mediante a fé",
      focus: "Salvação como dom e vocação para boas obras.",
      meditation: "A graça elimina tanto o orgulho moralista quanto o desespero diante das próprias falhas.",
      prayer: "Obrigado pela salvação gratuita que me chama a servir com alegria.",
    },
    {
      book: "rm",
      chapter: 8,
      title: "Segurança do filho de Deus",
      focus: "Nenhuma condenação em Cristo Jesus.",
      meditation: "O Espírito testemunha ao nosso espírito que somos filhos amados e herdeiros com Cristo.",
      prayer: "Senhor, afasta todo medo e confirma em mim a certeza do teu amor.",
    },
    {
      book: "is",
      chapter: 53,
      title: "O Cordeiro prometido",
      focus: "A cruz anunciada pelos profetas.",
      meditation: "Toda a Escritura converge para o Servo justo que nos trouxe paz pelas suas feridas.",
      prayer: "Jesus, sou grato por tua entrega perfeita em meu lugar.",
    },
    {
      book: "ap",
      chapter: 21,
      title: "A esperança que sustenta a fé",
      focus: "Promessa da nova criação.",
      meditation: "Nosso destino final não é incerto: Deus fará novas todas as coisas.",
      prayer: "Sustenta minha fé até o dia da tua vinda.",
    },
  ],
  "Vida no Espírito e oração": [
    {
      book: "at",
      chapter: 2,
      title: "Cheios do Espírito Santo",
      focus: "Pentecoste, oração unida e testemunho.",
      meditation: "O mesmo Espírito derramado no Cenáculo capacita a igreja hoje a orar e proclamar com ousadia.",
      prayer: "Espírito Santo, renova teu fogo e tua direção sobre minha vida.",
    },
    {
      book: "rm",
      chapter: 8,
      title: "O Espírito intercede por nós",
      focus: "Fraqueza humana socorrida por Deus (Rm 8:26).",
      meditation: "Mesmo quando faltam palavras na oração, o próprio Espírito intercede segundo a vontade de Deus.",
      prayer: "Ajuda-me em minhas fraquezas e ensina-me a orar conforme o teu coração.",
    },
    {
      book: "jo",
      chapter: 4,
      title: "Adoradores em espírito e verdade",
      focus: "Fonte de água viva e culto verdadeiro.",
      meditation: "A verdadeira oração brota de uma fonte interior alimentada pelo Espírito.",
      prayer: "Pai, purifica minha adoração de toda aparência vazia.",
    },
    {
      book: "1co",
      chapter: 14,
      title: "Dons que edificam o corpo",
      focus: "Zelo pelos dons espirituais com amor e ordem.",
      meditation: "Buscar os dons do Espírito é desejar que a igreja seja fortalecida, exortada e consolada.",
      prayer: "Senhor, desperta em mim dons para abençoar minha comunidade.",
    },
    {
      book: "1co",
      chapter: 13,
      title: "O fruto que sustenta o dom",
      focus: "Amor como raiz de toda espiritualidade.",
      meditation: "Poder espiritual sem amor perde o sentido; é o amor que torna o testemunho crível.",
      prayer: "Derrama teu amor em meu coração para que eu sirva sem vaidade.",
    },
    {
      book: "fp",
      chapter: 4,
      title: "Oração que vence a ansiedade",
      focus: "Súplica com ações de graças e paz interior.",
      meditation: "Trocar o ciclo da preocupação pela oração grata abre espaço para a paz sobrenatural de Deus.",
      prayer: "Entrego minhas ansiedades hoje e recebo a tua paz.",
    },
    {
      book: "sl",
      chapter: 23,
      title: "Repouso na presença do Pastor",
      focus: "Silêncio e refrigério junto às águas tranquilas.",
      meditation: "Orar também é aprender a aquietar a alma diante do cuidado constante de Deus.",
      prayer: "Senhor, refrigera minha alma nesta caminhada.",
    },
  ],
  "Sabedoria diária": [
    {
      book: "sl",
      chapter: 119,
      title: "Lâmpada para as escolhas",
      focus: "Pureza de caminho através da Palavra.",
      meditation: "A sabedoria começa quando deixamos a Palavra corrigir nossos hábitos antes da crise.",
      prayer: "Ensina-me a amar e guardar os teus mandamentos.",
    },
    {
      book: "sl",
      chapter: 23,
      title: "Direção nas veredas certas",
      focus: "Confiar no guia mais que nas circunstâncias.",
      meditation: "Quem segue o Pastor não precisa correr atrás de cada impulso passageiro.",
      prayer: "Guia meus passos e decisões hoje por amor do teu nome.",
    },
    {
      book: "mt",
      chapter: 5,
      title: "Mansidão e justiça no dia a dia",
      focus: "Ética do Sermão do Monte nas relações comuns.",
      meditation: "A sabedoria do Reino responde ao mal com firmeza mansa e paz ativa.",
      prayer: "Dá-me sabedoria para ser sal e luz onde trabalho e vivo.",
    },
    {
      book: "fp",
      chapter: 4,
      title: "Disciplina da mente cristã",
      focus: "Pensar no que é verdadeiro, justo e amável (Fp 4:8).",
      meditation: "Nossas escolhas nascem daquilo que alimentamos continuamente em nossos pensamentos.",
      prayer: "Senhor, renova minha mente com pensamentos que honram a ti.",
    },
    {
      book: "1co",
      chapter: 13,
      title: "Sabedoria relacional do amor",
      focus: "Paciência e controle da ira.",
      meditation: "Grande parte da sabedoria bíblica se prova em como tratamos pessoas difíceis.",
      prayer: "Livra-me da impulsividade e ensina-me a amar com sabedoria.",
    },
    {
      book: "gn",
      chapter: 1,
      title: "Propósito no trabalho e descanso",
      focus: "Cuidar da criação no ritmo estabelecido por Deus.",
      meditation: "Trabalhar com responsabilidade e descansar em fé fazem parte da sabedoria original.",
      prayer: "Abençoa o trabalho das minhas mãos e meu descanso em ti.",
    },
    {
      book: "ef",
      chapter: 2,
      title: "Caminhar nas boas obras",
      focus: "Propósito preparado por Deus.",
      meditation: "Cada dia traz oportunidades reais preparadas por Deus para fazermos o bem.",
      prayer: "Abre meus olhos para enxergar a quem posso abençoar hoje.",
    },
  ],
  "Evangelhos e discipulado": [
    {
      book: "lc",
      chapter: 2,
      title: "Humildade do Rei recém-nascido",
      focus: "Jesus entre os humildes desde a manjedoura.",
      meditation: "Seguir Jesus começa desaprendendo a busca por status e reconhecendo a beleza do serviço.",
      prayer: "Jesus, molda em mim um coração humilde como o teu.",
    },
    {
      book: "jo",
      chapter: 1,
      title: "Receber e crer no Filho",
      focus: "Adoção como filhos de Deus.",
      meditation: "Discipulado é mais que admirar Jesus; é recebê-lo como Senhor e viver como filho.",
      prayer: "Obrigado por me chamares de filho; ensina-me a andar contigo.",
    },
    {
      book: "mt",
      chapter: 5,
      title: "O custo e a beleza de seguir",
      focus: "Amor ao próximo e aos inimigos.",
      meditation: "Imitar Jesus significa amar além do círculo confortável de quem nos retribui.",
      prayer: "Fortalece minha disposição de obedecer aos teus ensinos.",
    },
    {
      book: "jo",
      chapter: 4,
      title: "Cruzar fronteiras pelo Evangelho",
      focus: "Diálogo compassivo com a mulher samaritana.",
      meditation: "Um discípulo de Jesus enxerga pessoas onde outros veem apenas preconceitos.",
      prayer: "Dá-me compaixão e sensibilidade espiritual pelas pessoas ao meu redor.",
    },
    {
      book: "mc",
      chapter: 14,
      title: "Vigiar na hora da tentação",
      focus: "Getsêmani e lições da fragilidade humana.",
      meditation: "Mesmo discípulos sinceros falham quando confiam mais na própria coragem do que na oração.",
      prayer: "Senhor, mantém meu coração vigilante e dependente de ti.",
    },
    {
      book: "jo",
      chapter: 21,
      title: "Restauração e cuidado das ovelhas",
      focus: "Amor a Cristo expresso no cuidado mútuo.",
      meditation: "Quando Jesus restaura um discípulo caído, Ele o devolve à missão de amar e apascentar outros.",
      prayer: "Capacita-me a amar a ti e a cuidar de quem colocas no meu caminho.",
    },
    {
      book: "at",
      chapter: 2,
      title: "Discípulos em comunidade",
      focus: "Perseverança na doutrina e comunhão.",
      meditation: "Não existe discipulado isolado: crescemos juntos ao redor da Palavra e da mesa.",
      prayer: "Une-me a irmãos fiéis para caminharmos juntos no Evangelho.",
    },
  ],
  "Esperança e perseverança": [
    {
      book: "sl",
      chapter: 23,
      title: "Coragem dentro do vale",
      focus: "Presença de Deus na travessia difícil.",
      meditation: "O vale faz parte da jornada até a casa do Senhor, mas nunca estamos desacompanhados nele.",
      prayer: "Senhor, sustenta meus passos quando o caminho parecer escuro.",
    },
    {
      book: "is",
      chapter: 53,
      title: "Um Salvador que entende a dor",
      focus: "Cristo, homem de dores que venceu o sofrimento.",
      meditation: "Não servimos a um Deus distante da dor humana; Ele mesmo a atravessou por amor.",
      prayer: "Consola meu coração na certeza de que entendes minhas lutas.",
    },
    {
      book: "rm",
      chapter: 8,
      title: "Mais que vencedores",
      focus: "Todas as coisas cooperando para o bem (Rm 8:28-39).",
      meditation: "Perseverar não é ignorar a dor, mas saber que nada pode romper o amor de Deus em Cristo.",
      prayer: "Renova minha esperança na tua fidelidade inabalável.",
    },
    {
      book: "fp",
      chapter: 4,
      title: "Força em qualquer estação",
      focus: "Contentamento aprendido em Cristo (Fp 4:13).",
      meditation: "Cristo é suficiente tanto nos dias de fartura quanto nos períodos de escassez.",
      prayer: "Fortalece-me hoje em tudo o que precisar enfrentar.",
    },
    {
      book: "jo",
      chapter: 21,
      title: "Recomeços pela graça",
      focus: "Depois da noite sem pesca, o encontro com o Ressurreto.",
      meditation: "Nenhuma noite frustrada define o fim da história quando Jesus aparece na manhã seguinte.",
      prayer: "Senhor ressurreto, renova meu ânimo e minha esperança.",
    },
    {
      book: "1co",
      chapter: 13,
      title: "O amor que tudo espera",
      focus: "Esperança firme ligada ao amor que nunca acaba.",
      meditation: "A esperança cristã permanece de pé porque está ancorada no amor eterno de Deus.",
      prayer: "Não deixes minha esperança esfriar diante dos desafios.",
    },
    {
      book: "ap",
      chapter: 21,
      title: "Sem mais lágrimas nem morte",
      focus: "Promessa final de restauração completa.",
      meditation: "Cada passo perseverante hoje ecoa na eternidade em que Deus enxugará toda lágrima.",
      prayer: "Vem, Senhor Jesus, e firma meus olhos na tua promessa eterna.",
    },
  ],
};

const PACE_GUIDANCE: Record<DevotionalPace, string> = {
  Leve: "10 a 15 min/dia — leia os versículos principais com calma, responda mentalmente ao foco do dia e faça a oração final.",
  Moderado: "20 a 25 min/dia — leia o capítulo completo no leitor Vereda, grife pelo menos 1 versículo-chave e escreva sua aplicação.",
  Profundo: "35 a 45 min/dia — leia o capítulo em duas versões (ex.: NVI e NAA/KJA), assista ao vídeo do BibleProject ao lado e grife palavras-chave.",
};

export function generateCustomDevotional(config: CustomDevotionalConfig): CustomDevotionalPlan {
  const pool = THEME_PLAYLISTS[config.theme] ?? THEME_PLAYLISTS["Fundamentos da fé"];
  const entries: CustomDevotionalEntry[] = [];

  for (let i = 0; i < config.duration; i += 1) {
    const dayNum = i + 1;
    const item = pool[i % pool.length];
    const bookMeta = getBibleBook(item.book) ?? bibleCatalog[0];
    const cycleSuffix = i >= pool.length ? ` (Aprofundamento ${Math.floor(i / pool.length) + 1})` : "";

    const practiceByPace: Record<DevotionalPace, string> = {
      Leve: `Leia ${bookMeta.name} ${item.chapter} e destaque uma frase para lembrar durante o dia.`,
      Moderado: `Leia ${bookMeta.name} ${item.chapter} completo e registre um grifo em versículo no leitor Vereda.`,
      Profundo: `Compare ${bookMeta.name} ${item.chapter} entre NVI e NAA/KJA, grife uma palavra-chave e assista ao panorama do BibleProject Português.`,
    };

    entries.push({
      day: dayNum,
      title: `${item.title}${cycleSuffix}`,
      book: bookMeta.id,
      bookName: bookMeta.name,
      chapter: item.chapter,
      readerHref: `/biblias?book=${encodeURIComponent(bookMeta.id)}&chapter=${item.chapter}&version=NVI`,
      focus: item.focus,
      meditation: item.meditation,
      practice: practiceByPace[config.pace],
      prayer: item.prayer,
    });
  }

  return {
    config,
    summary: `Plano personalizado de ${config.duration} dias sobre "${config.theme}" em ritmo ${config.pace.toLowerCase()}.`,
    paceGuide: PACE_GUIDANCE[config.pace],
    entries,
  };
}

export const devotionalModalitiesSummary = [
  {
    id: "365-dias",
    title: "Devocional de 365 dias",
    description:
      "Leitura diária estruturada para todo o ano com passagem ligada ao leitor bíblico, meditação clássica, pergunta reflexiva e oração.",
  },
  {
    id: "ordem-cronologica",
    title: "Devocional em ordem cronológica",
    description:
      "Percorre as grandes eras históricas das Escrituras — da Criação e Patriarcas aos Evangelhos, Atos e Apocalipse — na ordem dos acontecimentos.",
  },
  {
    id: "personalizado",
    title: "Devocional personalizado",
    description:
      "Monte sua jornada escolhendo tema espiritual, duração (7, 14, 21 ou 30 dias) e ritmo diário (Leve, Moderado ou Profundo).",
  },
];
