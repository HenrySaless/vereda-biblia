import type { BibleProjectVideo } from "../lib/types.ts";
import { getBibleBook } from "./bible-catalog.ts";

export const BIBLEPROJECT_CHANNEL_PLAYLISTS_URL =
  "https://www.youtube.com/@BibleProject-Portugu%C3%AAs/playlists";

export const BIBLEPROJECT_OT_PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG";

export const BIBLEPROJECT_NT_PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC";

export const bibleProjectVideos: BibleProjectVideo[] = [
  {
    id: "bp-genesis-1-11",
    title: "Visão Geral: Gênesis 1–11",
    bookIds: ["gn"],
    topic: "Criação, Queda e Aliança",
    duration: "8 min",
    youtubeUrl: "https://www.youtube.com/watch?v=syzvUKr4f44",
    embedUrl: "https://www.youtube-nocookie.com/embed/syzvUKr4f44",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Mostra a bondade original da criação, a ruptura humana no Éden e como Deus inicia a promessa de restauração.",
  },
  {
    id: "bp-genesis-12-50",
    title: "Visão Geral: Gênesis 12–50",
    bookIds: ["gn"],
    topic: "Patriarcas e Promessa",
    duration: "8 min",
    youtubeUrl: "https://www.youtube.com/watch?v=VaZdOfekgo8",
    embedUrl: "https://www.youtube-nocookie.com/embed/VaZdOfekgo8",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Acompanha Abraão, Isaque, Jacó e José na formação da família pela qual todas as nações serão abençoadas.",
  },
  {
    id: "bp-exodo-caminho",
    title: "O Caminho do Êxodo",
    bookIds: ["ex", "lv", "nm", "dt"],
    topic: "Libertação e Aliança no Sinai",
    duration: "6 min",
    youtubeUrl: "https://www.youtube.com/watch?v=TF6whgRN6AM",
    embedUrl: "https://www.youtube-nocookie.com/embed/TF6whgRN6AM",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Explica o padrão bíblico de libertação da escravidão, travessia das águas e habitação de Deus com seu povo.",
  },
  {
    id: "bp-jo",
    title: "Visão Geral: Jó",
    bookIds: ["job"],
    topic: "Sabedoria e Sofrimento",
    duration: "11 min",
    youtubeUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Explora a pergunta sobre justiça divina, dor humana e confiança na sabedoria soberana de Deus.",
  },
  {
    id: "bp-proverbios",
    title: "Visão Geral: Provérbios",
    bookIds: ["pv", "ec", "ct"],
    topic: "Literatura de Sabedoria",
    duration: "8 min",
    youtubeUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Apresenta o temor do Senhor como princípio da sabedoria prática para a vida cotidiana.",
  },
  {
    id: "bp-salmos-at",
    title: "Panoramas do Antigo Testamento: Salmos e Poesia",
    bookIds: ["sl", "lm"],
    topic: "Oração, Louvor e Lamento",
    duration: "8 min",
    youtubeUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Playlist oficial do BibleProject Português com os panoramas de Salmos, livros poéticos e história de Israel.",
  },
  {
    id: "bp-profetas-at",
    title: "Panoramas do Antigo Testamento: Profetas e Messias",
    bookIds: ["is", "jr", "ez", "dn", "os", "jl", "am", "ob", "jn", "mq", "na", "hc", "sf", "ag", "zc", "ml"],
    topic: "Justiça, Arrependimento e Esperança Messiânica",
    duration: "9 min",
    youtubeUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG",
    playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
    description:
      "Como os profetas confrontaram Israel e apontaram para o Servo Sofredor e o novo coração prometido por Deus.",
  },
  {
    id: "bp-mateus-1-13",
    title: "Visão Geral: Mateus 1–13",
    bookIds: ["mt"],
    topic: "O Reino dos Céus na Terra",
    duration: "8 min",
    youtubeUrl: "https://www.youtube.com/watch?v=VskOdIySJQI",
    embedUrl: "https://www.youtube-nocookie.com/embed/VskOdIySJQI",
    playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    description:
      "Destaca Jesus como o novo Moisés e Filho de Davi inaugurando o Reino dos Céus no Sermão do Monte.",
  },
  {
    id: "bp-marcos",
    title: "Visão Geral: Evangelho de Marcos",
    bookIds: ["mc"],
    topic: "O Servo Rei e a Cruz",
    duration: "9 min",
    youtubeUrl: "https://www.youtube.com/watch?v=EOT1Mo_YERM",
    embedUrl: "https://www.youtube-nocookie.com/embed/EOT1Mo_YERM",
    playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    description:
      "Retrata o ritmo urgente do ministério de Jesus, sua compaixão e o clímax na cruz e ressurreição.",
  },
  {
    id: "bp-evangelhos-atos",
    title: "Panoramas do Novo Testamento: Lucas, João e Atos",
    bookIds: ["lc", "jo", "at"],
    topic: "Encarnação, Espírito Santo e Missão",
    duration: "9 min",
    youtubeUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC",
    playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    description:
      "Série oficial em português cobrindo os Evangelhos e a descida do Espírito Santo em Atos dos Apóstolos.",
  },
  {
    id: "bp-redencao",
    title: "Redenção e o Cordeiro de Deus",
    bookIds: ["rm", "1co", "2co", "gl", "ef", "fp", "cl", "hb", "1pe", "ap"],
    topic: "Graça, Cruz e Nova Criação",
    duration: "6 min",
    youtubeUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC",
    playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    description:
      "Tema bíblico de resgate e reconciliação que atravessa o Êxodo, as cartas apostólicas e o Apocalipse.",
  },
  {
    id: "bp-nt-geral",
    title: "Panoramas do Novo Testamento — Cartas e Apocalipse",
    bookIds: [
      "rm",
      "1co",
      "2co",
      "gl",
      "ef",
      "fp",
      "cl",
      "1ts",
      "2ts",
      "1tm",
      "2tm",
      "tt",
      "fm",
      "hb",
      "tg",
      "1pe",
      "2pe",
      "1jo",
      "2jo",
      "3jo",
      "jd",
      "ap",
    ],
    topic: "Vida da Igreja e Consumação",
    duration: "10 min",
    youtubeUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC",
    playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
    description:
      "Playlist completa do BibleProject Português para acompanhar as cartas paulinas, cartas gerais e Apocalipse.",
  },
];

export function getVideosForBook(bookId: string): BibleProjectVideo[] {
  const cleanId = bookId.trim().toLowerCase();
  const matches = bibleProjectVideos.filter((video) => video.bookIds.includes(cleanId));
  if (matches.length > 0) {
    return matches;
  }

  const book = getBibleBook(cleanId);
  if (book?.testament === "NT") {
    return [
      {
        id: `bp-fallback-nt-${book.id}`,
        title: `Panorama do Novo Testamento (${book.name})`,
        bookIds: [book.id],
        topic: "Novo Testamento — BibleProject Português",
        duration: "Playlist",
        youtubeUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
        embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q67kCva2KVrFIYo8pEcRosC",
        playlistUrl: BIBLEPROJECT_NT_PLAYLIST_URL,
        description: `Assista ao panorama de ${book.name} e dos demais livros do Novo Testamento nas playlists oficiais do BibleProject Português.`,
      },
    ];
  }

  return [
    {
      id: `bp-fallback-at-${book?.id ?? cleanId}`,
      title: `Panorama do Antigo Testamento (${book?.name ?? "Escrituras"})`,
      bookIds: [book?.id ?? cleanId],
      topic: "Antigo Testamento — BibleProject Português",
      duration: "Playlist",
      youtubeUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
      embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL1qDeGAh03Q6ZlvtNB9Ml6Idw43o7_mLG",
      playlistUrl: BIBLEPROJECT_OT_PLAYLIST_URL,
      description: `Explore a estrutura literária e os temas de ${book?.name ?? "cada livro"} na playlist oficial do BibleProject Português.`,
    },
  ];
}
