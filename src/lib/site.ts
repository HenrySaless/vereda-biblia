export const SITE = {
  name: "Vereda",
  tagline: "Bíblia em contexto",
  description:
    "Onde ler a Bíblia de graça, o mundo em que ela foi escrita, o porquê dos detalhes, cursos de teologia gratuitos e livros recomendados.",
  repo: "https://github.com/HenrySaless/vereda-biblia",
};

export type NavGroupId = "palavra" | "entendimento" | "formacao" | "comunhao";

export interface NavItem {
  href: string;
  label: string;
  group: string;
}

export interface NavGroup {
  id: NavGroupId;
  label: string;
  subtitle: string;
  items: readonly NavItem[];
}

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: "palavra",
    label: "Palavra",
    subtitle: "Ler e orar",
    items: [
      { href: "/biblias", label: "Bíblia e leitura", group: "Palavra" },
      { href: "/devocional", label: "Devocional", group: "Palavra" },
      { href: "/contexto", label: "Contexto histórico", group: "Palavra" },
    ],
  },
  {
    id: "entendimento",
    label: "Entendimento",
    subtitle: "Fé e diálogo",
    items: [
      { href: "/por-que", label: "Por quê?", group: "Entendimento" },
      { href: "/comunidade", label: "Comunidade", group: "Entendimento" },
    ],
  },
  {
    id: "formacao",
    label: "Formação",
    subtitle: "Estudo e edificação",
    items: [
      { href: "/cursos", label: "Cursos", group: "Formação" },
      { href: "/pregacoes", label: "Grandes pregações", group: "Formação" },
      { href: "/livros", label: "Livros", group: "Formação" },
    ],
  },
  {
    id: "comunhao",
    label: "Comunhão",
    subtitle: "Igreja e missão",
    items: [
      { href: "/igrejas", label: "Igrejas próximas", group: "Comunhão" },
      { href: "/eventos", label: "Eventos nacionais", group: "Comunhão" },
      { href: "/apoie", label: "Apoie o projeto", group: "Comunhão" },
      { href: "/sobre", label: "Sobre", group: "Comunhão" },
    ],
  },
] as const;

export const NAV: readonly NavItem[] = NAV_GROUPS.flatMap((group) => group.items);
