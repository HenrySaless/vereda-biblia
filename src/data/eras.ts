import type { Era } from "../lib/types.ts";

/** Datas aproximadas; anos negativos = a.C. */
export const eras: Era[] = [
  {
    id: "patriarcas",
    order: 1,
    name: "Os patriarcas",
    period: "c. 2000 – 1700 a.C.",
    startYear: -2000,
    setting:
      "Clãs seminômades no Crescente Fértil, entre a Mesopotâmia e o Egito. Acordos eram selados com rituais públicos, e a família estendida era a unidade de proteção e herança.",
    whyItMatters:
      "Explica gestos que parecem estranhos hoje, como Abraão cortando animais ao meio (um ritual de aliança) ou a disputa pela primogenitura entre Jacó e Esaú.",
    books: ["Gênesis 12–50", "Jó (cenário provável)"],
    references: ["Gênesis 12:1-3", "Gênesis 15:9-18"],
  },
  {
    id: "egito-exodo",
    order: 2,
    name: "Egito e Êxodo",
    period: "c. 1700 – 1400/1250 a.C.",
    startYear: -1700,
    setting:
      "Os descendentes de Jacó vivem no Egito e são escravizados. A data da saída é debatida: há quem defenda o século 15 a.C. e quem prefira o século 13 a.C.",
    whyItMatters:
      "As pragas confrontam deuses egípcios específicos (o Nilo, o sol, o gado), e a Páscoa se torna a festa que Jesus celebra na última ceia.",
    books: ["Êxodo", "Levítico", "Números", "Deuteronômio"],
    references: ["Êxodo 12:12", "Êxodo 20:1-17"],
  },
  {
    id: "conquista-juizes",
    order: 3,
    name: "Conquista e juízes",
    period: "c. 1400/1200 – 1050 a.C.",
    startYear: -1250,
    setting:
      "Tribos sem governo central em Canaã, cercadas por cidades-estado e pelos filisteus, que dominavam o ferro.",
    whyItMatters:
      "O refrão de Juízes, 'naquele tempo não havia rei', prepara o pedido por um rei e a história de Davi.",
    books: ["Josué", "Juízes", "Rute"],
    references: ["Juízes 21:25", "1 Samuel 13:19-22"],
  },
  {
    id: "reino-unido",
    order: 4,
    name: "Reino unido",
    period: "c. 1050 – 930 a.C.",
    startYear: -1050,
    setting: "Saul, Davi e Salomão. Jerusalém vira capital e o templo é construído.",
    whyItMatters:
      "A promessa a Davi de um descendente com reino eterno é a base para chamarem Jesus de 'Filho de Davi'.",
    books: ["1 e 2 Samuel", "1 Reis 1–11", "Salmos", "Provérbios", "Eclesiastes", "Cântico dos Cânticos"],
    references: ["2 Samuel 7:12-16", "Mateus 1:1"],
  },
  {
    id: "reino-dividido",
    order: 5,
    name: "Reino dividido e profetas",
    period: "930 – 586 a.C.",
    startYear: -930,
    setting:
      "Israel (norte) e Judá (sul) se separam. A Assíria destrói o norte em 722 a.C.; a Babilônia destrói Jerusalém e o templo em 586 a.C.",
    whyItMatters:
      "A queda do norte e a mistura de povos dão origem aos samaritanos. Os profetas falam a reis e povos em crises políticas concretas.",
    books: ["1 Reis 12 – 2 Reis", "Isaías", "Jeremias", "Amós", "Oseias", "Miqueias", "outros profetas"],
    references: ["2 Reis 17:6, 24", "2 Reis 25:8-10"],
  },
  {
    id: "exilio-retorno",
    order: 6,
    name: "Exílio e retorno",
    period: "586 – 400 a.C.",
    startYear: -586,
    setting:
      "Judeus exilados na Babilônia. Ciro, rei da Pérsia, permite a volta em 538 a.C.; o templo é reconstruído e Neemias reergue os muros.",
    whyItMatters:
      "Sem templo, a fé passa a girar em torno das Escrituras e da sinagoga, o ambiente em que Jesus vai ensinar.",
    books: ["Daniel", "Ezequiel", "Esdras", "Neemias", "Ester", "Ageu", "Zacarias", "Malaquias"],
    references: ["Esdras 1:1-4", "Neemias 8:1-8"],
  },
  {
    id: "intertestamentario",
    order: 7,
    name: "Entre os testamentos",
    period: "400 – 4 a.C.",
    startYear: -400,
    setting:
      "Alexandre, o Grande, espalha o grego. Os Macabeus se revoltam contra Antíoco IV (167 a.C.). Roma toma Jerusalém em 63 a.C., e Herodes vira rei.",
    whyItMatters:
      "Surgem fariseus, saduceus e essênios; a festa de Hanucá (João 10:22) e a tradução grega Septuaginta, que o Novo Testamento cita, vêm daqui.",
    books: ["1 e 2 Macabeus (deuterocanônicos)", "contexto de todo o Novo Testamento"],
    references: ["João 10:22", "Daniel 11 (leitura histórica)"],
  },
  {
    id: "jesus",
    order: 8,
    name: "Vida de Jesus",
    period: "c. 4 a.C. – 30/33 d.C.",
    startYear: -4,
    setting:
      "Judeia sob Roma, governada por Herodes e depois por prefeitos como Pôncio Pilatos. A Galileia é agrícola e bilíngue (aramaico e grego).",
    whyItMatters:
      "Pagar impostos a César, a crucificação (pena romana) e o papel do sumo sacerdote só fazem sentido nesse jogo de poder entre Roma e o templo.",
    books: ["Mateus", "Marcos", "Lucas", "João"],
    references: ["Lucas 2:1-2", "Lucas 3:1-2"],
  },
  {
    id: "igreja-primitiva",
    order: 9,
    name: "Igreja primitiva",
    period: "30 – 100 d.C.",
    startYear: 30,
    setting:
      "A fé se espalha pelas cidades do Império Romano. Em 70 d.C. Roma destrói o templo de Jerusalém.",
    whyItMatters:
      "As cartas respondem a problemas reais de igrejas reais: comida oferecida a ídolos, judeus e gentios à mesma mesa, perseguição.",
    books: ["Atos", "Cartas de Paulo", "Hebreus", "Cartas gerais", "Apocalipse"],
    references: ["Atos 15:1-29", "1 Coríntios 8:1-13"],
  },
];
