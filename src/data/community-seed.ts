import type { DebateQuestion } from "../lib/types.ts";

export const seedCommunityQuestions: DebateQuestion[] = [
  {
    id: "q-dons-espirituais-ordem",
    slug: "discernimento-dons-espirituais-e-ordem-no-culto",
    question:
      "Como discernir manifestações genuínas dos dons espirituais sem cair nem no ceticismo frio nem na desordem?",
    context:
      "Em 1 Coríntios 12 a 14, Paulo combate tanto o desprezo pelos dons quanto o uso sem edificação coletiva. Na tradição pentecostal contemporânea, como equilibrar liberdade no Espírito e critério bíblico?",
    authorName: "Lucas Ferreira",
    tags: ["Pentecostalismo", "Dons espirituais", "Hermenêutica", "Culto"],
    references: ["1 Coríntios 12:1-11", "1 Coríntios 14:26-40", "1 Tessalonicenses 5:19-21"],
    upvotes: 14,
    voterIds: [
      "seed-v1",
      "seed-v2",
      "seed-v3",
      "seed-v4",
      "seed-v5",
      "seed-v6",
      "seed-v7",
      "seed-v8",
      "seed-v9",
      "seed-v10",
      "seed-v11",
      "seed-v12",
      "seed-v13",
      "seed-v14",
    ],
    stanceCounts: { agree: 2, partial: 1, disagree: 0 },
    stances: [
      {
        id: "st-dons-1",
        questionId: "q-dons-espirituais-ordem",
        stance: "agree",
        explanation:
          "Paulo resume em 1 Tessalonicenses 5:19-21: não apagar o Espírito, mas julgar tudo pela Palavra e reter o que é bom.",
        authorName: "Priscila Andrade",
        createdAt: "2026-10-12T14:20:00.000Z",
      },
      {
        id: "st-dons-2",
        questionId: "q-dons-espirituais-ordem",
        stance: "partial",
        explanation:
          "Concordo com o critério de edificação em 1 Coríntios 14, mas divirjo quando a exigência de ordem vira desculpa para engessar a oração espontânea e os dons de línguas e profecia.",
        authorName: "Mateus Rocha",
        createdAt: "2026-10-13T09:15:00.000Z",
      },
      {
        id: "st-dons-3",
        questionId: "q-dons-espirituais-ordem",
        stance: "agree",
        explanation:
          "Na prática pastoral ensinada na Bola de Neve, o dom genuíno sempre aponta para Cristo, fortalece a igreja e se submete à liderança espiritual madura.",
        authorName: "Thiago Moura",
        createdAt: "2026-10-14T18:40:00.000Z",
      },
    ],
    promoted: true,
    promotedAt: "2026-10-15T10:00:00.000Z",
    createdAt: "2026-10-11T11:00:00.000Z",
  },
  {
    id: "q-cultura-urbana-evangelho",
    slug: "evangelho-e-cultura-urbana-sem-relativizar-a-escritura",
    question:
      "Evangelho e cultura urbana: até onde adaptar a linguagem e o ambiente da igreja sem diluir a mensagem da cruz?",
    context:
      "Paulo se fez tudo para com todos (1 Coríntios 9:22) e dialogou com os gregos no Areópago (Atos 17). Movimentos como a Bola de Neve Church (Ap. Rina) e o JesusCopy alcançaram tribos urbanas mantendo pregação firme de arrependimento e santidade.",
    authorName: "Camila Nogueira",
    tags: ["Cultura", "Missão", "Bola de Neve", "JesusCopy", "Discipulado"],
    references: ["1 Coríntios 9:19-23", "Atos 17:22-31", "Romanos 12:1-2"],
    upvotes: 11,
    voterIds: [
      "seed-v1",
      "seed-v2",
      "seed-v3",
      "seed-v4",
      "seed-v5",
      "seed-v6",
      "seed-v7",
      "seed-v8",
      "seed-v9",
      "seed-v10",
      "seed-v11",
    ],
    stanceCounts: { agree: 2, partial: 1, disagree: 0 },
    stances: [
      {
        id: "st-cultura-1",
        questionId: "q-cultura-urbana-evangelho",
        stance: "agree",
        explanation:
          "A forma muda para alcançar quem está fora — música, vestimenta, linguagem —, mas o conteúdo do Evangelho sobre pecado, graça e senhorio de Cristo permanece inegociável.",
        authorName: "Rafael Cunha",
        createdAt: "2026-10-16T16:00:00.000Z",
      },
      {
        id: "st-cultura-2",
        questionId: "q-cultura-urbana-evangelho",
        stance: "partial",
        explanation:
          "Concordo com a ponte cultural para evangelismo, porém discordo quando a estética contemporânea passa a entreter mais do que formar discípulos em oração e Escritura.",
        authorName: "Helena Duarte",
        createdAt: "2026-10-17T11:30:00.000Z",
      },
      {
        id: "st-cultura-3",
        questionId: "q-cultura-urbana-evangelho",
        stance: "agree",
        authorName: "Gabriel Pires",
        createdAt: "2026-10-18T19:10:00.000Z",
      },
    ],
    promoted: true,
    promotedAt: "2026-10-19T08:00:00.000Z",
    createdAt: "2026-10-15T12:30:00.000Z",
  },
  {
    id: "q-batismo-espirito-santo",
    slug: "batismo-no-espirito-santo-experiencia-subsequente-ou-conversao",
    question:
      "O batismo no Espírito Santo em Atos é um revestimento de poder subsequente à conversão ou ocorre na regeneração?",
    context:
      "Em Atos 2, 8, 10 e 19, Lucas descreve momentos distintos de derramamento do Espírito para testemunho e poder (Atos 1:8), enquanto 1 Coríntios 12:13 fala de todos batizados em um só corpo.",
    authorName: "Daniel Souza",
    tags: ["Pentecostalismo", "Espírito Santo", "Atos", "Dons espirituais"],
    references: ["Atos 1:8", "Atos 2:1-4", "Atos 8:14-17", "1 Coríntios 12:13"],
    upvotes: 4,
    voterIds: ["seed-v1", "seed-v2", "seed-v3", "seed-v4"],
    stanceCounts: { agree: 1, partial: 1, disagree: 0 },
    stances: [
      {
        id: "st-batismo-1",
        questionId: "q-batismo-espirito-santo",
        stance: "agree",
        explanation:
          "Na leitura pentecostal clássica, todo salvo tem o Espírito (Romanos 8:9), mas existe um revestimento específico de poder para missão e operação dos dons.",
        authorName: "André Viana",
        createdAt: "2026-10-20T10:15:00.000Z",
      },
      {
        id: "st-batismo-2",
        questionId: "q-batismo-espirito-santo",
        stance: "partial",
        explanation:
          "Concordo que há enchimentos contínuos do Espírito em Efésios 5:18, mas divirjo da ideia de usar falar em línguas como única evidência obrigatória desse revestimento.",
        authorName: "Beatriz Ramos",
        createdAt: "2026-10-21T14:45:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-19T15:00:00.000Z",
  },
  {
    id: "q-discipulado-em-celulas",
    slug: "discipulado-em-celulas-versus-encontros-informais",
    question:
      "O que diferencia uma célula bíblica de discipulado de um encontro social apenas informal entre irmãos?",
    context:
      "Em Atos 2:42-47, a igreja primitiva se reunia no templo e de casa em casa com perseverança na doutrina dos apóstolos, comunhão, partir do pão e orações.",
    authorName: "Mariana Lopes",
    tags: ["Célula", "Discipulado", "Bola de Neve", "Igreja primitiva"],
    references: ["Atos 2:42-47", "Mateus 28:18-20", "2 Timóteo 2:2"],
    upvotes: 4,
    voterIds: ["seed-v2", "seed-v5", "seed-v7", "seed-v9"],
    stanceCounts: { agree: 1, partial: 1, disagree: 0 },
    stances: [
      {
        id: "st-celula-1",
        questionId: "q-discipulado-em-celulas",
        stance: "agree",
        explanation:
          "Sem Palavra aplicada, prestação de contas em amor e cuidado pastoral próximo, o encontro nas casas vira apenas confraternização.",
        authorName: "Eduardo Martins",
        createdAt: "2026-10-22T20:00:00.000Z",
      },
      {
        id: "st-celula-2",
        questionId: "q-discipulado-em-celulas",
        stance: "partial",
        explanation:
          "Concordo que o foco precisa ser Cristo e a Palavra, mas discordo quando a célula fica rígida demais com metas numéricas e perde o acolhimento espontâneo de novos convertidos.",
        authorName: "Juliana Costa",
        createdAt: "2026-10-23T09:40:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-21T18:20:00.000Z",
  },
  {
    id: "q-vida-no-altar-rotina",
    slug: "vida-no-altar-na-rotina-profissional-e-academica",
    question:
      "Como viver a 'vida no altar' (Romanos 12:1) no trabalho, na faculdade e nas decisões cotidianas sem dicotomia entre sagrado e secular?",
    context:
      "Tanto os ensinamentos do Ap. Rina sobre vida no altar quanto a mensagem do JesusCopy enfatizam que ser discípulo é entregar a vida inteira, não apenas horas de culto no domingo.",
    authorName: "Felipe Tavares",
    tags: ["Vida no altar", "Discipulado", "Bola de Neve", "JesusCopy"],
    references: ["Romanos 12:1-2", "Colossenses 3:23-24", "Mateus 16:24"],
    upvotes: 3,
    voterIds: ["seed-v1", "seed-v3", "seed-v6"],
    stanceCounts: { agree: 2, partial: 0, disagree: 0 },
    stances: [
      {
        id: "st-altar-1",
        questionId: "q-vida-no-altar-rotina",
        stance: "agree",
        explanation:
          "Colossenses 3:23 mostra que excelência ética, integridade e serviço no trabalho são formas reais de adoração ao Senhor.",
        authorName: "Renata Almeida",
        createdAt: "2026-10-24T13:10:00.000Z",
      },
      {
        id: "st-altar-2",
        questionId: "q-vida-no-altar-rotina",
        stance: "agree",
        authorName: "João Pedro",
        createdAt: "2026-10-25T08:30:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-23T17:00:00.000Z",
  },
  {
    id: "q-guerra-at-luz-da-cruz",
    slug: "como-ler-passagens-de-juizo-no-antigo-testamento",
    question:
      "Como interpretar os relatos de guerra e juízo em Josué à luz do ensino de Jesus sobre amar os inimigos?",
    context:
      "Novos leitores da Bíblia frequentemente estranham o contraste entre os juízos nacionais no Antigo Testamento e o Sermão do Monte em Mateus 5.",
    authorName: "Sofia Mendes",
    tags: ["Hermenêutica", "Antigo Testamento", "Ética bíblica"],
    references: ["Deuteronômio 9:4-6", "Mateus 5:43-48", "Colossenses 2:15"],
    upvotes: 4,
    voterIds: ["seed-v4", "seed-v8", "seed-v10", "seed-v12"],
    stanceCounts: { agree: 0, partial: 1, disagree: 1 },
    stances: [
      {
        id: "st-at-1",
        questionId: "q-guerra-at-luz-da-cruz",
        stance: "partial",
        explanation:
          "Concordo que o juízo em Canaã tinha contexto teocrático único e não autoriza violência cristã hoje, mas discordo de leituras que tratam o Deus do AT como diferente do Deus revelado em Cristo.",
        authorName: "Henrique Dias",
        createdAt: "2026-10-26T11:05:00.000Z",
      },
      {
        id: "st-at-2",
        questionId: "q-guerra-at-luz-da-cruz",
        stance: "disagree",
        explanation:
          "Na teologia bíblica progressiva, não há oposição moral entre AT e NT; a cruz mostra tanto a justiça santa contra o pecado quanto a misericórdia de Deus.",
        authorName: "Gustavo Teixeira",
        createdAt: "2026-10-26T15:50:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-25T10:00:00.000Z",
  },
  {
    id: "q-jejum-disciplina-crista",
    slug: "jejum-cristao-disciplina-ordinaria-ou-momentos-de-crise",
    question:
      "O jejum deve fazer parte da disciplina regular do discípulo ou apenas de momentos extraordinários de crise e decisão?",
    context:
      "Jesus diz 'quando vocês jejuarem' em Mateus 6:16 e afirma que após a partida do Noivo os discípulos jejuariam (Mateus 9:15). Em Atos 13:2, a igreja jejuava enquanto servia ao Senhor.",
    authorName: "Larissa Castro",
    tags: ["Oração", "Jejum", "Disciplinas espirituais", "Pentecostalismo"],
    references: ["Mateus 6:16-18", "Mateus 9:14-15", "Atos 13:2-3"],
    upvotes: 2,
    voterIds: ["seed-v1", "seed-v7"],
    stanceCounts: { agree: 1, partial: 0, disagree: 0 },
    stances: [
      {
        id: "st-jejum-1",
        questionId: "q-jejum-disciplina-crista",
        stance: "agree",
        explanation:
          "Jesus trata o jejum no mesmo bloco de esmola e oração como prática esperada de todo discípulo, sempre longe da ostentação.",
        authorName: "Paulo Sérgio",
        createdAt: "2026-10-27T07:45:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-26T20:15:00.000Z",
  },
  {
    id: "q-fa-ou-copia-de-jesus",
    slug: "diferenca-entre-ser-fa-e-ser-copia-de-jesus",
    question:
      "Por que a mensagem do JesusCopy distingue tanto entre admirar Jesus de longe e ser uma cópia prática de Jesus?",
    context:
      "Em 1 Coríntios 11:1 e 1 João 2:6, o Novo Testamento chama o cristão a andar como Jesus andou, reproduzindo Seu caráter, compaixão e obediência ao Pai.",
    authorName: "Vinícius Prado",
    tags: ["JesusCopy", "Discipulado", "Vida no altar"],
    references: ["1 Coríntios 11:1", "1 João 2:6", "Lucas 9:23"],
    upvotes: 3,
    voterIds: ["seed-v3", "seed-v6", "seed-v9"],
    stanceCounts: { agree: 1, partial: 0, disagree: 0 },
    stances: [
      {
        id: "st-jc-1",
        questionId: "q-fa-ou-copia-de-jesus",
        stance: "agree",
        explanation:
          "Admiração não exige renúncia nem cruz diária; o discipulado bíblico implica imitar a mansidão, a santidade e a missão de Cristo.",
        authorName: "Débora Lima",
        createdAt: "2026-10-28T14:00:00.000Z",
      },
    ],
    promoted: false,
    createdAt: "2026-10-27T16:40:00.000Z",
  },
];
