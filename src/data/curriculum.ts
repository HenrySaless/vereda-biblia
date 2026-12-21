import type { Course } from "../lib/types.ts";

export interface CurriculumStage {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  summary: string;
  whatYouLearn: string[];
  prerequisites: string[];
  recommendedCourseIds: string[];
  jesusCopyFocus?: string;
}

export const curriculumStages: CurriculumStage[] = [
  {
    id: "etapa-1-fundamentos",
    order: 1,
    title: "1. Fundamentos e Panorama da Grande História",
    subtitle: "Como a Bíblia se conecta de Gênesis a Apocalipse",
    summary:
      "Antes de mergulhar em debates teológicos complexos, você aprende a enxergar a Bíblia como uma narrativa unificada da criação, queda, redenção em Cristo e nova criação.",
    whatYouLearn: [
      "Visão panorâmica dos 66 livros e das grandes alianças bíblicas",
      "Como criar rotina sustentável de leitura diária e oração",
      "Diferença entre gêneros literários (narrativa, poesia, profecia e cartas)",
      "Bases simples da fé cristã para novos convertidos e jovens discípulos",
    ],
    prerequisites: [
      "Nenhum pré-requisito acadêmico: apenas disposição para ler um capítulo por dia.",
    ],
    recommendedCourseIds: ["bibleproject-pt", "jesuscopy-panorama-fe", "harvardx-scriptures"],
    jesusCopyFocus:
      "Constância devocional e mentalidade de discípulo: aprender a ouvir a voz de Deus na Escritura antes de tentar ensinar ou debater.",
  },
  {
    id: "etapa-2-antigo-testamento",
    order: 2,
    title: "2. Antigo Testamento e Mundo do Antigo Oriente",
    subtitle: "Lei, Profetas, Escritos e a preparação do Messias",
    summary:
      "Compreender o Novo Testamento exige conhecer o solo histórico e teológico de Israel: Êxodo, Tabernáculo, Monarquia, Exílio e as promessas proféticas.",
    whatYouLearn: [
      "Contexto histórico e cultural do Antigo Oriente Próximo",
      "Estrutura do Pentateuco, livros históricos, Salmos e sabedoria",
      "O papel dos profetas na denúncia da idolatria e anúncio da Nova Aliança",
      "Como Cristo cumpre a Lei, o sacerdócio e os sacrifícios",
    ],
    prerequisites: [
      "Conclusão da Etapa 1 (Panorama da Grande História).",
      "Leitura prévia de Gênesis, Êxodo (cap. 1–20) e um livro profético curto (Amós ou Isaías 40–55).",
    ],
    recommendedCourseIds: ["yale-ot", "biblicaltraining"],
    jesusCopyFocus:
      "Santidade e temor do Senhor: entender que o Deus do Antigo Testamento é o mesmo Pai revelado perfeitamente por Jesus.",
  },
  {
    id: "etapa-3-novo-testamento-discipulado",
    order: 3,
    title: "3. Evangelhos, Novo Testamento e Discipulado Prático",
    subtitle: "A vida de Jesus, o Pentecostes e a missão da Igreja",
    summary:
      "Estudo aprofundado dos quatro Evangelhos, Atos dos Apóstolos e das epístolas, unindo história do primeiro século à imitação prática de Cristo.",
    whatYouLearn: [
      "Contexto judaico e greco-romano do século I nos Evangelhos",
      "A obra do Espírito Santo em Atos e a vida nas primeiras igrejas",
      "Estrutura argumentativa das cartas paulinas (Romanos, Gálatas, Efésios)",
      "Prática diária do discipulado: ser uma cópia fiel de Jesus no caráter e no serviço",
    ],
    prerequisites: [
      "Etapa 1 e Etapa 2 concluídas (especialmente alianças e promessas messiânicas do AT).",
      "Leitura completa de ao menos um Evangelho (Marcos ou João) e Atos dos Apóstolos.",
    ],
    recommendedCourseIds: ["jesuscopy-discipulado", "yale-nt"],
    jesusCopyFocus:
      "Núcleo do ensino JesusCopy: discipulado não é apenas acúmulo de informação bíblica, mas transformação de hábitos, caráter e compaixão pelas pessoas.",
  },
  {
    id: "etapa-4-hermeneutica",
    order: 4,
    title: "4. Hermenêutica e Interpretação em Contexto",
    subtitle: "Ferramentas para não tirar versículos do contexto",
    summary:
      "Inspirado na virada metodológica de qualquer currículo sólido: você aprende o método de observação, interpretação e aplicação fiel antes de formular doutrinas.",
    whatYouLearn: [
      "Leitura em contexto literário, histórico e canônico",
      "Regras específicas para interpretar parábolas, profecias e cartas apostólicas",
      "Como identificar o sentido original para os primeiros leitores e a ponte para hoje",
      "Discernimento espiritual e fidelidade ao texto diante de modismos culturais",
    ],
    prerequisites: [
      "Etapas 1, 2 e 3 (domínio básico da linha do tempo do AT e NT).",
      "Capacidade de resumir o argumento central de um capítulo bíblico inteiro.",
    ],
    recommendedCourseIds: ["bibleproject-classroom", "jesuscopy-escola-reino"],
    jesusCopyFocus:
      "Aplicação da Palavra sem relativismo: confrontar a cultura contemporânea com o Evangelho mantendo amor e verdade.",
  },
  {
    id: "etapa-5-sistematica-historia",
    order: 5,
    title: "5. Teologia Sistemática e História da Igreja",
    subtitle: "Doutrina cristã organizada e 20 séculos de testemunho",
    summary:
      "Organiza temas centrais da fé (Deus, Escritura, Cristo, Espírito Santo, Salvação, Igreja e Escatologia) dialogando com os concílios, a Reforma e os avivamentos.",
    whatYouLearn: [
      "Os grandes tópicos da teologia sistemática com base exegética",
      "História da Igreja dos Pais Apostólicos à Reforma e movimentos pentecostais modernos",
      "Como os credos históricos guardaram a fé contra heresias recorrentes",
      "Unidade no essencial e maturidade pastoral nas questões secundárias",
    ],
    prerequisites: [
      "Etapa 4 (Hermenêutica): saber verificar cada afirmação doutrinária no contexto bíblico.",
      "Leitura prévia de Romanos e Hebreus.",
    ],
    recommendedCourseIds: ["thirdmill-pt", "covenant-worldwide", "tgc-courses", "ryan-reeves", "christian-history"],
    jesusCopyFocus:
      "Equilíbrio entre teologia robusta e fogo espiritual: doutrina saudável sempre conduz à adoração, humildade e missão.",
  },
  {
    id: "etapa-6-linguas-apologetica",
    order: 6,
    title: "6. Línguas Originais, Apologética e Missão",
    subtitle: "Aprofundamento exegético e diálogo com a geração atual",
    summary:
      "Etapa avançada para quem deseja consultar o texto grego e hebraico com responsabilidade e responder às objeções intelectuais e existenciais do mundo contemporâneo.",
    whatYouLearn: [
      "Fundamentos de Grego Koiné (Novo Testamento) e Hebraico Bíblico (Antigo Testamento)",
      "Uso responsável de léxicos e comentários sem falácias etimológicas",
      "Apologética filosófica, histórica e existencial da fé cristã",
      "Comunicação clara do Evangelho em universidades, ambientes digitais e plantação de igrejas",
    ],
    prerequisites: [
      "Etapas 4 e 5 concluídas (hermenêutica e teologia sistemática).",
      "Disciplina semanal de revisão de vocabulário e leitura analítica.",
    ],
    recommendedCourseIds: ["mounce-greek", "daily-dose-greek", "daily-dose-hebrew", "defenders"],
    jesusCopyFocus:
      "Engajamento missional: usar profundidade acadêmica e poder do Espírito para servir a igreja local e alcançar quem está fora.",
  },
];

export function getStageCourses(stage: CurriculumStage, allCourses: Course[]): Course[] {
  const byId = new Map(allCourses.map((c) => [c.id, c]));
  return stage.recommendedCourseIds
    .map((id) => byId.get(id))
    .filter((c): c is Course => Boolean(c));
}
