import type { BibleProjectVideo } from "../lib/types.ts";
import { getBibleBook } from "./bible-catalog.ts";

export const BIBLEPROJECT_CHANNEL_PLAYLISTS_URL =
  "https://www.youtube.com/@BibleProject-Portugu%C3%AAs/playlists";

export const BIBLEPROJECT_OT_PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG";

export const BIBLEPROJECT_NT_PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC";

export function buildYouTubeBookSearchUrl(bookName: string): string {
  const query = `BibleProject Português ${bookName}`.trim();
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function ytVideo(
  id: string,
  videoId: string,
  title: string,
  bookIds: string[],
  testament: "AT" | "NT",
  topic: string,
  duration: string,
  description: string,
  chapterStart?: number,
  chapterEnd?: number,
): BibleProjectVideo {
  const playlistUrl = testament === "AT" ? BIBLEPROJECT_OT_PLAYLIST_URL : BIBLEPROJECT_NT_PLAYLIST_URL;
  return {
    id,
    title,
    bookIds,
    ...(chapterStart !== undefined ? { chapterStart } : {}),
    ...(chapterEnd !== undefined ? { chapterEnd } : {}),
    topic,
    duration,
    youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    playlistUrl,
    description,
  };
}

/**
 * Mapeamento completo dos 66 livros canônicos com os vídeos oficiais do canal BibleProject Português.
 * Livros divididos em 2 partes trazem chapterStart/chapterEnd para trocar automaticamente conforme o capítulo lido.
 */
export const bibleProjectVideos: BibleProjectVideo[] = [
  // === ANTIGO TESTAMENTO ===
  ytVideo("bp-gn-1", "syzvUKr4f44", "Visão Geral: Gênesis 1–11", ["gn"], "AT", "Criação, Queda e Aliança", "8 min", "A bondade original da criação, a queda humana e o início da promessa de restauração.", 1, 11),
  ytVideo("bp-gn-2", "VaZdOfekgo8", "Visão Geral: Gênesis 12–50", ["gn"], "AT", "Patriarcas e Promessa", "8 min", "Abraão, Isaque, Jacó e José na formação da família pela qual todas as nações serão abençoadas.", 12, 50),
  ytVideo("bp-ex-1", "TF6whgRN6AM", "Visão Geral: Êxodo 1–18", ["ex"], "AT", "Libertação do Egito", "6 min", "A libertação de Israel da escravidão, a Páscoa e a travessia do Mar Vermelho.", 1, 18),
  ytVideo("bp-ex-2", "cfZVX_ns8ds", "Visão Geral: Êxodo 19–40", ["ex"], "AT", "Aliança no Sinai e Tabernáculo", "6 min", "A aliança no Monte Sinai, a rebelião do bezerro de ouro e a glória de Deus habitando no Tabernáculo.", 19, 40),
  ytVideo("bp-lv", "bR5qA3fmpEM", "Visão Geral: Levítico", ["lv"], "AT", "Santidade e Sacrifícios", "8 min", "Como um povo imperfeito pode viver na presença de um Deus santo por meio de rituais e justiça.", 1, 27),
  ytVideo("bp-nm", "6MtqQzOTukQ", "Visão Geral: Números", ["nm"], "AT", "Jornada pelo Deserto", "7 min", "A caminhada do Sinai até as planícies de Moabe, marcada por rebelião humana e fidelidade divina.", 1, 36),
  ytVideo("bp-dt", "udwkeytvMPI", "Visão Geral: Deuteronômio", ["dt"], "AT", "Renovação da Aliança", "8 min", "Os discursos finais de Moisés convocando a nova geração a amar a Deus de todo o coração.", 1, 34),
  ytVideo("bp-js", "OjB3aTBrgS8", "Visão Geral: Josué", ["js"], "AT", "Terra Prometida", "8 min", "A liderança de Josué, a entrada em Canaã e a escolha de servir fielmente ao Senhor.", 1, 24),
  ytVideo("bp-jz", "cPu3SHxOFDo", "Visão Geral: Juízes", ["jz"], "AT", "Ciclo de Corrupção e Livramento", "7 min", "A espiral moral de Israel sem um rei fiel e a misericórdia de Deus levantando libertadores.", 1, 21),
  ytVideo("bp-rt", "m3voBpWv5Ig", "Visão Geral: Rute", ["rt"], "AT", "Bondade e Redenção", "6 min", "A fidelidade de Rute e Boaz apontando para a linhagem do rei Davi e do Messias.", 1, 4),
  ytVideo("bp-1sm", "othkYCAsskc", "Visão Geral: 1 Samuel", ["1sm"], "AT", "Samuel, Saul e Davi", "7 min", "A transição dos juízes para a monarquia e o contraste entre o orgulho de Saul e a humildade de Davi.", 1, 31),
  ytVideo("bp-2sm", "YApXtfUyODg", "Visão Geral: 2 Samuel", ["2sm"], "AT", "O Reinado de Davi", "7 min", "A aliança davídica, as falhas trágicas de Davi e a esperança de um Rei verdadeiramente justo.", 1, 24),
  ytVideo("bp-rs", "6R5wFQWFDL4", "Visão Geral: 1–2 Reis", ["1rs", "2rs"], "AT", "Reino Dividido e Exílio", "9 min", "De Salomão à queda de Israel e Judá, revelando a fidelidade profética diante da idolatria.", 1, 25),
  ytVideo("bp-cr", "1PnrE58L5Fg", "Visão Geral: 1–2 Crônicas", ["1cr", "2cr"], "AT", "Templo e Esperança Messiânica", "8 min", "Uma releitura da história de Israel focada na linhagem de Davi, no templo e no retorno do exílio.", 1, 36),
  ytVideo("bp-ed-ne", "TTVEz3s22yE", "Visão Geral: Esdras–Neemias", ["ed", "ne"], "AT", "Reconstrução após o Exílio", "9 min", "A reconstrução do templo, da comunidade e dos muros de Jerusalém, aguardando a renovação do coração.", 1, 13),
  ytVideo("bp-et", "0ZLyAPhbORU", "Visão Geral: Ester", ["et"], "AT", "Providência Divina", "9 min", "Mesmo sem mencionar o nome de Deus, o livro mostra Sua providência preservando Israel na Pérsia.", 1, 10),
  ytVideo("bp-job", "6rCWVsNyIqg", "Visão Geral: Jó", ["job"], "AT", "Sabedoria e Sofrimento", "12 min", "O debate sobre dor, justiça divina e confiança na sabedoria soberana do Criador.", 1, 42),
  ytVideo("bp-sl", "fOPF8khGeII", "Visão Geral: Salmos", ["sl"], "AT", "Oração, Louvor e Lamento", "9 min", "A arquitetura dos cinco livros de Salmos como guia de oração e esperança no Reino messiânico.", 1, 150),
  ytVideo("bp-pv", "W2zeUOSXMjA", "Visão Geral: Provérbios", ["pv"], "AT", "Temor do Senhor e Sabedoria", "8 min", "A sabedoria prática de Deus aplicada às escolhas diárias, palavras e relacionamentos.", 1, 31),
  ytVideo("bp-ec", "E-nMyBL46bQ", "Visão Geral: Eclesiastes", ["ec"], "AT", "Sentido da Vida", "8 min", "Uma reflexão honesta sobre a fugacidade da vida debaixo do sol e a alegria de temer a Deus.", 1, 12),
  ytVideo("bp-ct", "0QXA35lz9rA", "Visão Geral: Cântico dos Cânticos", ["ct"], "AT", "Amor e Aliança", "7 min", "Poesia celebrando a beleza, o desejo e a fidelidade do amor humano como dom de Deus.", 1, 8),
  ytVideo("bp-is-1", "EZ5LTlriVLs", "Visão Geral: Isaías 1–39", ["is"], "AT", "Juízo e Esperança de Jerusalém", "9 min", "O chamado de Isaías, o confronto à injustiça e a promessa do Emanuel em meio à crise assíria.", 1, 39),
  ytVideo("bp-is-2", "tAWKUvWe5JI", "Visão Geral: Isaías 40–66", ["is"], "AT", "Consolo e o Servo Sofredor", "9 min", "O anúncio da libertação do exílio, o Servo Sofredor e a promessa de novos céus e nova terra.", 40, 66),
  ytVideo("bp-jr", "1eSlWcmPxH4", "Visão Geral: Jeremias", ["jr"], "AT", "Nova Aliança no Coração", "8 min", "O ministério do profeta diante da queda de Jerusalém e a promessa de uma Nova Aliança escrita no coração.", 1, 52),
  ytVideo("bp-lm", "g43dhirNO9Y", "Visão Geral: Lamentações", ["lm"], "AT", "Lamento e Misericórdia", "7 min", "Poemas de luto pela destruição de Jerusalém que transformam a dor em oração honesta.", 1, 5),
  ytVideo("bp-ez-1", "isBjPaTB5Rk", "Visão Geral: Ezequiel 1–33", ["ez"], "AT", "Glória de Deus no Exílio", "7 min", "As visões de Ezequiel na Babilônia explicando o afastamento da glória do templo e o chamado ao arrependimento.", 1, 33),
  ytVideo("bp-ez-2", "TyNUYAy7zp4", "Visão Geral: Ezequiel 34–48", ["ez"], "AT", "Restauração e Novo Templo", "7 min", "O vale de ossos secos, o novo coração pelo Espírito e o rio de vida que brota do novo templo.", 34, 48),
  ytVideo("bp-dn", "pfsmbv0L0bo", "Visão Geral: Daniel", ["dn"], "AT", "Fidelidade no Exílio e Reino Eterno", "10 min", "Fidelidade sob impérios pagãos e as visões do Filho do Homem cujo Reino jamais será destruído.", 1, 12),
  ytVideo("bp-os", "wGozU771I_w", "Visão Geral: Oséias", ["os"], "AT", "Amor Fiel de Deus", "7 min", "A metáfora do casamento de Oséias retratando a infidelidade de Israel e a compaixão incansável de Deus.", 1, 14),
  ytVideo("bp-jl", "uQoMheoe904", "Visão Geral: Joel", ["jl"], "AT", "O Dia do Senhor e o Espírito", "7 min", "Do arrependimento sincero à promessa do derramamento do Espírito sobre toda a carne.", 1, 3),
  ytVideo("bp-am", "NXnDB-paGV4", "Visão Geral: Amós", ["am"], "AT", "Justiça e Retidão", "8 min", "O clamor do profeta contra a religiosidade hipócrita e a opressão aos pobres.", 1, 9),
  ytVideo("bp-ob", "ZsNqqDZiG1Y", "Visão Geral: Obadias", ["ob"], "AT", "Queda do Orgulho", "5 min", "A mensagem contra a soberba de Edom e o triunfo final do Reino do Senhor.", 1, 1),
  ytVideo("bp-jn", "FB-E5jUZas0", "Visão Geral: Jonas", ["jn"], "AT", "Misericórdia para as Nações", "9 min", "A sátira profética sobre um profeta relutante diante do Deus compassivo que ama até Nínive.", 1, 4),
  ytVideo("bp-mq", "06A48hAXQA8", "Visão Geral: Miquéias", ["mq"], "AT", "Justiça, Misericórdia e Belém", "7 min", "Alternando juízo e esperança, anuncia o governante que nasceria em Belém e o perdão de Deus.", 1, 7),
  ytVideo("bp-na", "Sm3Ag-faQr0", "Visão Geral: Naum", ["na"], "AT", "Juízo sobre a Violência Imperial", "5 min", "A queda de Nínive como sinal de que impérios opressores não permanecem para sempre.", 1, 3),
  ytVideo("bp-hc", "X9mMgfw2AFM", "Visão Geral: Habacuque", ["hc"], "AT", "O Justo Viverá pela Fé", "7 min", "O diálogo franco do profeta com Deus diante do mal e a escolha de confiar mesmo sem ver.", 1, 3),
  ytVideo("bp-sf", "VirAEdcrQG0", "Visão Geral: Sofonias", ["sf"], "AT", "Purificação e Júbilo", "6 min", "O fogo purificador do Dia do Senhor e a promessa de Deus se alegrando sobre Seu povo restaurado.", 1, 3),
  ytVideo("bp-ag", "VM5OH90xmjE", "Visão Geral: Ageu", ["ag"], "AT", "Prioridades e Reconstrução", "6 min", "O chamado para priorizar a casa de Deus e a promessa de uma glória futura ainda maior.", 1, 2),
  ytVideo("bp-zc", "fgM4uynP7LU", "Visão Geral: Zacarias", ["zc"], "AT", "Visões do Rei Humilde", "9 min", "Visões noturnas e profecias do Rei humilde que entra em Jerusalém trazendo paz.", 1, 14),
  ytVideo("bp-ml", "-HEQoeS1NtM", "Visão Geral: Malaquias", ["ml"], "AT", "Fidelidade e o Mensageiro", "7 min", "Seis diálogos confrontando o culto frio e apontando para o mensageiro que prepara o caminho do Senhor.", 1, 4),

  // === NOVO TESTAMENTO ===
  ytVideo("bp-mt-1", "VskOdIySJQI", "Visão Geral: Mateus 1–13", ["mt"], "NT", "O Reino dos Céus na Terra", "8 min", "Jesus como o novo Moisés e Filho de Davi inaugurando o Reino no Sermão do Monte e nas parábolas.", 1, 13),
  ytVideo("bp-mt-2", "4E-Ju-WKe1k", "Visão Geral: Mateus 14–28", ["mt"], "NT", "A Cruz e a Grande Comissão", "8 min", "A revelação do Messias sofredor, a entrada em Jerusalém, a ressurreição e o envio às nações.", 14, 28),
  ytVideo("bp-mc", "EOT1Mo_YERM", "Visão Geral: Marcos", ["mc"], "NT", "O Servo Rei e a Cruz", "9 min", "O ritmo urgente do ministério de Jesus, Seus milagres e o clímax na cruz e no túmulo vazio.", 1, 16),
  ytVideo("bp-lc-1", "ubXUcaXu8bQ", "Visão Geral: Lucas 1–9", ["lc"], "NT", "Boas Novas para Todos", "9 min", "O nascimento de Jesus, o anúncio do Jubileu pelo Espírito e o ministério na Galileia.", 1, 9),
  ytVideo("bp-lc-2", "UeUAAAs7hec", "Visão Geral: Lucas 10–24", ["lc"], "NT", "Caminho para Jerusalém", "9 min", "Parábolas de graça, a jornada até a cruz e o encontro no caminho de Emaús.", 10, 24),
  ytVideo("bp-jo-1", "x2Q23ddS1TM", "Visão Geral: João 1–12", ["jo"], "NT", "O Verbo e os Sinais", "8 min", "O Verbo feito carne, os sete sinais e os encontros transformadores que revelam quem Jesus é.", 1, 12),
  ytVideo("bp-jo-2", "bKIiCTvr8CA", "Visão Geral: João 13–21", ["jo"], "NT", "O Novo Mandamento e a Glória na Cruz", "8 min", "O lava-pés, a promessa do Espírito Consolador, a cruz e a restauração de Pedro.", 13, 21),
  ytVideo("bp-at-1", "9HdS25PV9JQ", "Visão Geral: Atos 1–12", ["at"], "NT", "Pentecostes e a Igreja em Jerusalém", "8 min", "O derramamento do Espírito Santo em Atos 2, o crescimento da igreja e a abertura aos gentios.", 1, 12),
  ytVideo("bp-at-2", "29q6CEle764", "Visão Geral: Atos 13–28", ["at"], "NT", "Missões até os Confins da Terra", "8 min", "As viagens missionárias de Paulo levando o Evangelho pelo Império Romano até Roma.", 13, 28),
  ytVideo("bp-rm-1", "uGLbrGF1JJk", "Visão Geral: Romanos 1–4", ["rm"], "NT", "Justificação pela Fé", "8 min", "O diagnóstico do pecado humano e a justiça de Deus revelada pela fé em Cristo.", 1, 4),
  ytVideo("bp-rm-2", "w5rkwQb3cFM", "Visão Geral: Romanos 5–16", ["rm"], "NT", "Vida no Espírito e Nova Humanidade", "9 min", "A liberdade em Romanos 8, a fidelidade de Deus a Israel e a prática do amor na igreja.", 5, 16),
  ytVideo("bp-1co", "XVVM-AP3IB0", "Visão Geral: 1 Coríntios", ["1co"], "NT", "Unidade, Cruz e Dons Espirituais", "9 min", "Paulo aplica o Evangelho às divisões, à ética, aos dons do Espírito e à ressurreição.", 1, 16),
  ytVideo("bp-2co", "BgFBb0uAuLY", "Visão Geral: 2 Coríntios", ["2co"], "NT", "Poder na Fraqueza", "9 min", "O paradoxo da cruz: o poder de Deus se aperfeiçoa na fraqueza dos servos de Cristo.", 1, 13),
  ytVideo("bp-gl", "UdP2LsHsAyY", "Visão Geral: Gálatas", ["gl"], "NT", "Liberdade pela Graça e Espírito", "9 min", "A defesa da graça contra o legalismo e a vida guiada pelo fruto do Espírito.", 1, 6),
  ytVideo("bp-ef", "HgQeAMIJZ8Q", "Visão Geral: Efésios", ["ef"], "NT", "A Nova Família em Cristo", "9 min", "A reconciliação de todas as coisas em Cristo e o andar diário na armadura de Deus.", 1, 6),
  ytVideo("bp-fp", "OtJkruVf4b0", "Visão Geral: Filipenses", ["fp"], "NT", "Alegria e Humildade de Cristo", "9 min", "A alegria inabalável na prisão e o hino da humildade de Jesus em Filipenses 2.", 1, 4),
  ytVideo("bp-cl", "25udRufsBzE", "Visão Geral: Colossenses", ["cl"], "NT", "Supremacia de Cristo", "9 min", "Cristo como Senhor sobre toda a criação e a transformação de toda a vida nEle.", 1, 4),
  ytVideo("bp-1ts", "HEjuHQagEfY", "Visão Geral: 1 Tessalonicenses", ["1ts"], "NT", "Esperança na Volta de Jesus", "7 min", "Encorajamento a uma igreja jovem sob perseguição para viver em santidade e esperança.", 1, 5),
  ytVideo("bp-2ts", "rxaPUrNzCTQ", "Visão Geral: 2 Tessalonicenses", ["2ts"], "NT", "Firmeza e Trabalho Fiel", "7 min", "Esclarecimentos sobre o Dia do Senhor e exortação à constância sem ociosidade.", 1, 3),
  ytVideo("bp-1tm", "EK43-lXnV50", "Visão Geral: 1 Timóteo", ["1tm"], "NT", "Sã Doutrina e Liderança", "9 min", "Orientações pastorais sobre liderança íntegra, adoração e cuidado com a igreja em Éfeso.", 1, 6),
  ytVideo("bp-2tm", "AxTyLu521XU", "Visão Geral: 2 Timóteo", ["2tm"], "NT", "Fidelidade até o Fim", "8 min", "A carta final de Paulo exortando Timóteo a guardar o Evangelho e pregar a Palavra.", 1, 4),
  ytVideo("bp-tt", "7I-QWYLUG6A", "Visão Geral: Tito", ["tt"], "NT", "Graça que Transforma a Cultura", "9 min", "Como a graça de Deus forma comunidades íntegras que adornam o Evangelho em Creta.", 1, 3),
  ytVideo("bp-fm", "JDLfv0-e6oI", "Visão Geral: Filemom", ["fm"], "NT", "Reconciliação em Cristo", "6 min", "O poder do Evangelho transformando relações sociais em irmandade real.", 1, 1),
  ytVideo("bp-hb", "yt4uHfHfixY", "Visão Geral: Hebreus", ["hb"], "NT", "A Superioridade de Jesus", "9 min", "Jesus como o Sumo Sacerdote definitivo e o chamado a perseverar na fé.", 1, 13),
  ytVideo("bp-tg", "jkMUhg4pqSk", "Visão Geral: Tiago", ["tg"], "NT", "Fé que Age em Obras", "8 min", "Sabedoria prática inspirada no Sermão do Monte: fé viva que se prova em amor e integridade.", 1, 5),
  ytVideo("bp-1pe", "ckVR3YJUTXY", "Visão Geral: 1 Pedro", ["1pe"], "NT", "Esperança Viva nas Provações", "9 min", "Identidade do povo de Deus como estrangeiros e peregrinos respondendo ao mal com bem.", 1, 5),
  ytVideo("bp-2pe", "hipwXlqhTNM", "Visão Geral: 2 Pedro", ["2pe"], "NT", "Crescimento na Graça e Verdade", "8 min", "Alerta contra falsos mestres e confiança na paciência de Deus antes da renovação final.", 1, 3),
  ytVideo("bp-123jo", "vKZ-RGmZs-8", "Visão Geral: 1–3 João", ["1jo", "2jo", "3jo"], "NT", "Deus é Amor e Luz", "10 min", "As três cartas joaninas chamando a igreja à comunhão na verdade, santidade e amor fraterno.", 1, 5),
  ytVideo("bp-jd", "Ep975kf8vXE", "Visão Geral: Judas", ["jd"], "NT", "Batalhar pela Fé", "8 min", "Exortação concisa a discernir desvios morais e permanecer firmes no amor de Deus.", 1, 1),
  ytVideo("bp-ap-1", "BLQEAe9VDUQ", "Visão Geral: Apocalipse 1–11", ["ap"], "NT", "O Cordeiro no Trono", "12 min", "As sete cartas às igrejas, a visão do trono e o simbolismo dos selos e trombetas.", 1, 11),
  ytVideo("bp-ap-2", "eizPQBawrsU", "Visão Geral: Apocalipse 12–22", ["ap"], "NT", "Vitória do Cordeiro e Nova Criação", "12 min", "O combate espiritual, a queda da Babilônia e a descida da Nova Jerusalém onde Deus habita conosco.", 12, 22),
];

/**
 * Retorna os vídeos do BibleProject Português correspondentes ao livro e capítulo lido.
 * - Se o livro tiver Parte 1 e Parte 2 (ex.: Mateus 1-13 e Mateus 14-28), o vídeo que cobre o capítulo
 *   atual vem sempre em primeiro lugar, trocando automaticamente ao avançar de capítulo.
 * - Se não houver vídeo mapeado, retorna um fallback que abre a pesquisa no YouTube já preenchida com o livro.
 */
export function getVideosForBook(bookId: string, chapter?: number): BibleProjectVideo[] {
  const cleanId = bookId.trim().toLowerCase();
  const matches = bibleProjectVideos.filter((video) => video.bookIds.includes(cleanId));

  if (matches.length > 0) {
    if (typeof chapter === "number" && Number.isFinite(chapter) && matches.length > 1) {
      const exact = matches.filter(
        (v) =>
          (v.chapterStart === undefined || chapter >= v.chapterStart) &&
          (v.chapterEnd === undefined || chapter <= v.chapterEnd),
      );
      if (exact.length > 0) {
        const rest = matches.filter((v) => !exact.includes(v));
        return [...exact, ...rest];
      }
    }
    return matches;
  }

  const book = getBibleBook(cleanId);
  const bookName = book?.name ?? bookId;
  const searchUrl = buildYouTubeBookSearchUrl(bookName);
  const playlistUrl = book?.testament === "NT" ? BIBLEPROJECT_NT_PLAYLIST_URL : BIBLEPROJECT_OT_PLAYLIST_URL;

  return [
    {
      id: `bp-search-${cleanId}`,
      title: `Pesquisar ${bookName} no BibleProject Português`,
      bookIds: [cleanId],
      topic: "Pesquisa no YouTube",
      duration: "YouTube",
      youtubeUrl: searchUrl,
      embedUrl: "",
      playlistUrl,
      description: `Abra diretamente a busca no YouTube já preenchida com “BibleProject Português ${bookName}” para assistir aos vídeos explicativos deste livro.`,
      isSearchFallback: true,
    },
  ];
}
