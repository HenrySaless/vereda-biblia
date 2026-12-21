<!-- onp-spec:documentation-contract=v1 -->

# Spec: Vereda site

> feature: vereda-site
> status: implementada

## Contexto

Quem quer ler e entender a Bíblia não encontra num só lugar, em português, uma curadoria gratuita e confiável de Bíblias, contexto histórico, curiosidades explicadas, cursos de teologia e livros. O Vereda faz essa curadoria no formato de diretório do facul.dev.

## Histórias

### US-001 — Página inicial como mapa do site

Como visitante, quero ver na página inicial todas as áreas do site, para que eu saiba por onde começar.

#### AC-001 — Página inicial mostra a marca e o acesso a todas as áreas

- **Dado** que o site foi publicado
- **Quando** o visitante abre a página inicial
- **Então** vê a marca "Vereda" e links para Bíblias grátis, Contexto histórico, Por quê?, Cursos, Livros e Sobre

### US-002 — Encontrar Bíblias gratuitas

Como leitor, quero uma lista de apps e sites que oferecem a Bíblia de graça, para que eu escolha onde ler.

#### AC-002 — Lista de Bíblias gratuitas completa e verificável

- **Dado** a página de Bíblias grátis
- **Quando** o leitor a abre
- **Então** vê pelo menos 12 recursos, cada um com nome, link https, plataformas, idiomas e recursos de estudo, todos gratuitos

#### AC-003 — Filtro por plataforma mostra só o que funciona nela

- **Dado** a lista de Bíblias
- **Quando** o leitor filtra por "Android"
- **Então** só aparecem recursos disponíveis no Android

### US-003 — Contexto histórico

Como leitor, quero uma linha do tempo das épocas bíblicas, para que eu entenda o cenário de cada livro.

#### AC-004 — Linha do tempo em ordem cronológica

- **Dado** a página de Contexto histórico
- **Quando** o leitor a abre
- **Então** vê pelo menos 8 épocas em ordem cronológica, cada uma com período, cenário, livros relacionados e referências

### US-004 — Curiosidades e o porquê

Como leitor, quero explicações de detalhes do texto (como os cantos do galo), para que eu entenda por que foi daquela forma.

#### AC-005 — Cada curiosidade traz referências e grau de consenso

- **Dado** a página Por quê?
- **Quando** o leitor a abre
- **Então** vê pelo menos 10 curiosidades, cada uma com resposta curta, referências bíblicas e o grau de consenso entre estudiosos

#### AC-006 — Página dos cantos do galo explica Marcos e João 21

- **Dado** a curiosidade sobre os cantos do galo
- **Quando** o leitor abre a página dela
- **Então** a explicação cita Marcos 14:30 e João 21:15-17

### US-005 — Cursos de teologia gratuitos

Como estudante, quero uma lista filtrável de cursos gratuitos de teologia, para que eu monte meus estudos sem pagar.

#### AC-007 — Cursos com metadados completos

- **Dado** a página de Cursos
- **Quando** o estudante a abre
- **Então** vê pelo menos 12 cursos gratuitos, cada um com área, idioma, nível, formato e informação de certificado

#### AC-008 — Filtros combinados

- **Dado** a lista de cursos
- **Quando** o estudante filtra por área "Línguas originais" e idioma "Inglês"
- **Então** só aparecem cursos que atendem aos dois filtros

### US-006 — Livros recomendados com afiliado Amazon

Como leitor, quero indicações de livros cristãos respeitados, para que eu compre com confiança; como dono do site, quero receber comissão de afiliado.

#### AC-009 — Links de livros levam à Amazon com o tag de associado

- **Dado** que o tag de associado está configurado
- **Quando** o leitor clica em um livro
- **Então** vai para a Amazon Brasil com o tag no link, e o link é marcado como patrocinado

#### AC-010 — Livros incluem C.S. Lewis e Billy Graham e o aviso de afiliado

- **Dado** a página de Livros
- **Quando** o leitor a abre
- **Então** encontra livros de C.S. Lewis e de Billy Graham e um aviso de que os links são de afiliado

### US-007 — Busca no site

Como visitante, quero buscar qualquer item do site, para que eu chegue rápido ao que procuro.

#### AC-011 — Busca encontra itens de várias áreas

- **Dado** o índice de busca do site
- **Quando** o visitante busca "galo"
- **Então** aparece a curiosidade dos cantos do galo com link para a página dela

### US-008 — Sobre o projeto

Como visitante, quero saber quem faz e como os itens são escolhidos, para que eu confie na curadoria.

#### AC-012 — Página Sobre explica critérios e afiliados

- **Dado** a página Sobre
- **Quando** o visitante a abre
- **Então** lê os critérios de curadoria e o aviso sobre links de afiliado

## Fora de escopo

- Hospedar o texto bíblico (o site aponta para fontes gratuitas).
- Contas de usuário, login, comentários ou progresso salvo em servidor.
- Versão em inglês (v1 só em português).
- Domínio próprio (v1 usa subdomínio gratuito da Vercel).

## Suposições

| ID | Suposição | Status | Resolução |
|---|---|---|---|
| ASM-001 | Links de busca da Amazon Brasil com parâmetro `tag` são aceitos pelo Programa de Associados | confirmada | Links gerados via `amazon.com.br/s?k=...&i=stripbooks&tag=<AMAZON_TAG>` e marcados com `rel="sponsored"` |
| ASM-002 | Os apps, sites e cursos listados são gratuitos na data de publicação | confirmada | Curadoria feita apenas com fontes abertas/gratuitas (certificados pagos opcionais sinalizados) |
| ASM-003 | Subdomínio gratuito da Vercel (`vereda-biblia.vercel.app` ou equivalente disponível) atende a v1 | confirmada | Aprovado pelo usuário na entrevista inicial |

## Perguntas em aberto

| ID | Pergunta | Status | Resposta |
|---|---|---|---|
| Q-001 | Qual o ID de Associado da Amazon? | respondida | "Deixar uma variável de ambiente AMAZON_TAG (preencho depois quando tiver o ID de Associado)" |
| Q-002 | Nome e identidade do site | respondida | "VEREDA — Bíblia em contexto (usar a identidade enviada)" |
| Q-003 | Domínio | respondida | "Subdomínio gratuito da Vercel" |

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)
