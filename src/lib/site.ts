export const SITE = {
  name: "Vereda",
  tagline: "Bíblia em contexto",
  description:
    "Onde ler a Bíblia de graça, o mundo em que ela foi escrita, o porquê dos detalhes, cursos de teologia gratuitos e livros recomendados.",
  repo: "https://github.com/HenrySaless/vereda-biblia",
};

export const NAV = [
  { href: "/biblias", label: "Bíblias grátis" },
  { href: "/contexto", label: "Contexto histórico" },
  { href: "/por-que", label: "Por quê?" },
  { href: "/cursos", label: "Cursos" },
  { href: "/livros", label: "Livros" },
  { href: "/sobre", label: "Sobre" },
] as const;
