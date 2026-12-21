# Vereda — Bíblia em contexto

Curadoria aberta e gratuita para ler e entender a Bíblia, inspirada no formato de diretório do [facul.dev](https://www.facul.dev/pt/about).

## O que tem no site

- **Bíblias grátis** (`/biblias`): apps e sites que disponibilizam a Bíblia gratuitamente em várias versões, áudio, offline e línguas originais, com filtros por plataforma, idioma, tradição e recursos.
- **Contexto histórico** (`/contexto`): linha do tempo das grandes épocas bíblicas, dos patriarcas à igreja primitiva.
- **Por quê?** (`/por-que` e `/por-que/[slug]`): curiosidades e insights históricos/textuais (como os cantos do galo em Marcos e a restauração de Pedro em João 21), com passagens bíblicas e grau de consenso.
- **Cursos de teologia grátis** (`/cursos`): diretório filtrável por área, idioma, nível, tipo, formato e certificado.
- **Livros recomendados** (`/livros`): clássicos aceitos pela maioria das denominações (C.S. Lewis, Billy Graham, John Stott, Bonhoeffer e outros) com links para a Amazon Brasil via variável de ambiente `AMAZON_TAG`.
- **Busca global** (`Ctrl+K`) e **tema claro/escuro**.

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Monetização (Associados Amazon)

Defina a variável de ambiente `AMAZON_TAG` na Vercel (ou em `.env.local` localmente) com o seu ID de Associado da Amazon Brasil (ex.: `vereda-20`) e faça um novo deploy:

```env
AMAZON_TAG=seu-id-20
```

## Testes e auditoria spec-driven

```bash
npm run build
npm test
npm run spec:verify
npm run spec:audit
```
