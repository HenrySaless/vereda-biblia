<!-- onp-spec:documentation-contract=v1 -->

# Spec: Vereda site

> feature: vereda-site
> status: implementada

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Contexto

Quem quer ler e entender a Bíblia não encontra num só lugar, em português, uma curadoria gratuita e confiável de Bíblias, leitor bíblico interativo com vídeos do BibleProject, devocional clássica, contexto histórico, curiosidades explicadas (incluindo linha pentecostal da Bola de Neve Church / Ap. Rina e JesusCopy), comunidade de debates, trilha sequencial de cursos de teologia, grandes pregações, livros recomendados, apoio transparente, igrejas próximas e eventos nacionais. O Vereda reúne todas essas áreas preservando sua identidade visual e acessibilidade.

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

### US-009 — Navegação expandida e preservação da identidade

Como visitante, quero acessar todas as rotas novas e existentes a partir da navegação principal mantendo a identidade visual do Vereda.

#### AC-013 — Novas rotas acessíveis pela navegação, com build estático e identidade preservada

- **Dado** que a aplicação expandida foi compilada
- **Quando** o visitante abre a página inicial e navega pelas novas rotas (`/comunidade`, `/devocional`, `/pregacoes`, `/apoie`, `/igrejas`, `/eventos`)
- **Então** todas as 6 novas rotas estão presentes nos links da navegação e da Home, respondem com HTML pré-renderizado válido, integram o índice de busca global e preservam a tipografia (`Source Serif 4`, `Inter`), a paleta Vereda e o suporte a `prefers-reduced-motion`

### US-010 — Persistência compartilhada via variáveis de ambiente

Como administrador do site, quero configurar o banco de dados de comunidade e grifos por variáveis de ambiente sem depender de binários nativos.

#### AC-014 — Camada de banco resolve drivers por variáveis de ambiente com escrita atômica

- **Dado** a camada de persistência configurável em `src/lib/db.ts`
- **Quando** o ambiente define `VEREDA_DB_DRIVER` / `VEREDA_DB_FILE` / `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` / `VEREDA_PG_HTTP_URL` ou utiliza fallback local
- **Então** o adaptador seleciona deterministicamente o driver esperado (`json`, `supabase` ou `postgres-http`), emite diagnóstico adequado para `postgresql://` sem endpoint HTTP e executa leitura e gravação atômica e concorrente no arquivo configurado sem dependências nativas

### US-011 — Comunidade de debates, posicionamentos e promoção para "Por quê?"

Como participante, quero publicar perguntas, pesquisar debates, votar "up" e escolher entre três posicionamentos claros, para que temas relevantes sejam promovidos para "Por quê?".

#### AC-015 — Comunidade permite perguntas, busca, votos up e 3 posicionamentos

- **Dado** a área de Comunidade de debates
- **Quando** um usuário publica uma pergunta válida, pesquisa por termos, registra voto "up" e envia posicionamentos
- **Então** a pergunta é persistida e buscável sem diferenciação de acentos, o voto "up" é contabilizado com idempotência por `voterId` e os três posicionamentos exibem `"Concordo totalmente"`, `"Concordo em partes"` (exigindo explicação de onde difere) e `"Discordo"` (justificativa opcional)

#### AC-016 — Promoção automática da Comunidade para "Por quê?" por relevância e frequência

- **Dado** uma pergunta criada na Comunidade abaixo dos limiares `VEREDA_PROMOTE_MIN_UPVOTES` e `VEREDA_PROMOTE_MIN_FREQUENCY`
- **Quando** ela atinge simultaneamente a quantidade mínima de votos "up" (relevância) e de posicionamentos/debates relacionados (frequência)
- **Então** é marcada automaticamente como promovida (`promoted = true` com `promotedAt`) e passa a ser retornada na seção de itens promovidos para "Por quê?"

### US-012 — Linha pentecostal em "Por quê?"

Como leitor interessado na tradição pentecostal, quero ver estudos fundamentados na metodologia da Bola de Neve Church / Ap. Rina e do JesusCopy na página "Por quê?".

#### AC-017 — Página "Por quê?" integra teologia pentecostal e perguntas promovidas

- **Dado** a página "Por quê?" (`/por-que`)
- **Quando** o leitor a abre
- **Então** encontra estudos pentecostais alinhados à Bola de Neve Church / Ap. Rina e JesusCopy com referências bíblicas verificáveis e grau de consenso, além da seção integrada de perguntas promovidas pela comunidade

### US-013 — Leitor bíblico no site com grifos e vídeos do BibleProject Português

Como leitor, quero ler a Bíblia no próprio site em NVI, NAA, NAC e KJA, grifar versículos ou palavras e assistir aos vídeos correspondentes do BibleProject Português ao lado do texto.

#### AC-018 — Leitor bíblico suporta 4 versões, fallback offline e vídeos BibleProject lado a lado

- **Dado** o leitor bíblico em `/biblias` e o catálogo completo de 66 livros
- **Quando** o leitor seleciona qualquer uma das versões (`NVI`, `NAA`, `NAC`, `KJA`) e escolhe um livro e capítulo
- **Então** recebe a passagem via API/provedor configurado por ambiente ou fallback local estruturado (sem erro de rede em testes e com guia resumido para capítulos sem texto integral), acompanhada ao lado dos vídeos em português das playlists do BibleProject Português

#### AC-019 — Grifos por versículo inteiro e por palavra específica persistem no banco

- **Dado** um capítulo aberto no leitor bíblico
- **Quando** o leitor cria um grifo de versículo inteiro (`scope: "verse"`) ou de palavra específica (`scope: "word"` com `wordIndex` e `wordText`), lista e remove o destaque
- **Então** os grifos são validados, persistidos e filtráveis por leitor, versão, livro e capítulo no banco configurado por variáveis de ambiente e removidos sob demanda

### US-014 — Devocional Clássica em três modalidades

Como leitor diário, quero escolher entre devocional de 365 dias, ordem cronológica e plano personalizado para manter constância espiritual.

#### AC-020 — Devocional Clássica oferece as modalidades 365 dias, cronológica e personalizada

- **Dado** a área de Devocional Clássica (`/devocional`)
- **Quando** o leitor consulta o plano de 365 dias (qualquer dia entre 1 e 365), percorre os blocos cronológicos ou gera um plano personalizado por tema, duração e ritmo
- **Então** todas as três modalidades retornam leituras com referência bíblica ligada ao leitor (`/biblias?book=...`), meditação e oração, e constam no HTML gerado da rota `/devocional`

### US-015 — Trilha sequencial de Cursos de Teologia e JesusCopy

Como estudante, quero seguir uma ordem lógica de cursos de teologia do início ao fim com pré-requisitos claros e incluir os ensinamentos do JesusCopy.

#### AC-021 — Cursos apresentam trilha sequencial com pré-requisitos e formações do JesusCopy

- **Dado** a página de Cursos (`/cursos`)
- **Quando** o estudante consulta o roteiro curricular
- **Então** vê uma trilha sequencial em etapas inspirada no `facul.dev/pt/cs-curriculum` com objetivos de aprendizado, pré-requisitos explícitos e cursos recomendados do início ao fim, incluindo cursos gratuitos do JesusCopy

### US-016 — Grandes Pregações e Livros do JesusCopy

Como leitor e ouvinte, quero acessar pregações marcantes nacionais e internacionais no formato `facul.dev/pt/talks` e encontrar títulos do JesusCopy na curadoria de livros.

#### AC-022 — Grandes Pregações reúne pregações nacionais, internacionais e do JesusCopy

- **Dado** a página Grandes Pregações (`/pregacoes`)
- **Quando** o visitante a abre
- **Então** encontra sermões amplamente aceitos de pregadores nacionais e internacionais (incluindo JesusCopy e Bola de Neve Church) com tema, idioma, duração, referências bíblicas e link externo verificado

#### AC-023 — Página de Livros inclui títulos do JesusCopy preservando links Amazon afiliados

- **Dado** a curadoria de livros em `/livros`
- **Quando** o leitor consulta a lista e o HTML publicado
- **Então** encontra livros do JesusCopy ao lado dos clássicos cristãos, todos com links Amazon Brasil gerados com `AMAZON_TAG` e atributo `rel="sponsored nofollow noopener noreferrer"`

### US-017 — Apoie o projeto

Como visitante que deseja contribuir com a manutenção gratuita do site, quero opções claras para doar via Pix, PayPal ou Stripe.

#### AC-024 — Apoie o projeto disponibiliza Pix, PayPal e Stripe via variáveis de ambiente

- **Dado** a página Apoie o projeto (`/apoie`) e a configuração por variáveis de ambiente (`PIX_KEY`, `PAYPAL_ME_URL`, `STRIPE_DONATION_URL`)
- **Quando** a configuração é avaliada e a página é exibida
- **Então** gera payload Pix EMV Copia e Cola com checksum CRC16-CCITT válido e matriz QR determinística quando `PIX_KEY` está definida, valida URLs HTTPS de PayPal e Stripe e exibe os três cartões de doação com nota de gratuidade do projeto

### US-018 — Igrejas Próximas

Como novo convertido, pessoa sem igreja ou viajante, quero encontrar cerca de 5 igrejas próximas por vez com filtros claros e informação sobre presença de célula.

#### AC-025 — Igrejas Próximas ordena por distância, exibe 5 por página e filtra mantendo o termo "célula"

- **Dado** a página Igrejas Próximas (`/igrejas`)
- **Quando** o visitante autoriza geolocalização (ou seleciona cidade), pagina os resultados e aplica filtros de denominação, público-alvo, modelo de igreja e presença de célula
- **Então** vê solicitação de geolocalização, ordenação por distância Haversine, paginação de 5 igrejas por página, filtros funcionais usando estritamente o termo `"célula"` / `"células"` (nunca substituído por sinônimo), além de descrição, horários de cultos, programação semanal no Instagram e links de Instagram e YouTube

### US-019 — Eventos Nacionais

Como cristão interessado em conferências pelo Brasil, quero ver eventos separados por região do país com destaque para o Dunamis e outras igrejas nacionais.

#### AC-026 — Eventos Nacionais separa eventos por região do Brasil e destaca Dunamis

- **Dado** a página Eventos Nacionais (`/eventos`)
- **Quando** o visitante a abre
- **Então** vê eventos distribuídos pelas 5 regiões do Brasil (`Sudeste`, `Nordeste`, `Sul`, `Centro-Oeste`, `Norte`), com destaques nacionais incluindo eventos do Dunamis, JesusCopy, Bola de Neve e outras igrejas brasileiras

## Fora de escopo

- Contas individuais com login/senha e perfis privados nesta versão (debates e grifos funcionam de forma aberta/compartilhada com identificador anônimo de cliente).
- Processamento direto de cartão de crédito em backend próprio (doações utilizam Pix Copia e Cola / PayPal / Stripe Payment Links externos).
- Hospedagem própria de arquivos de vídeo/áudio (vídeos usam links/embeds oficiais do BibleProject Português e YouTube).
- Versão em inglês da interface completa (interface v2 permanece em português).

## Suposições

| ID | Suposição | Status | Resolução |
|---|---|---|---|
| ASM-001 | Links de busca da Amazon Brasil com parâmetro `tag` são aceitos pelo Programa de Associados | confirmada | Links gerados via `amazon.com.br/s?k=...&i=stripbooks&tag=<AMAZON_TAG>` e marcados com `rel="sponsored"` |
| ASM-002 | Os apps, sites e cursos listados são gratuitos na data de publicação | confirmada | Curadoria feita apenas com fontes abertas/gratuitas (certificados pagos opcionais sinalizados) |
| ASM-003 | Subdomínio gratuito da Vercel (`vereda-biblia.vercel.app` ou equivalente disponível) atende a v1 e v2 | confirmada | Aprovado pelo usuário na entrevista inicial |
| ASM-004 | Persistência em Vercel serverless funciona com Supabase PostgREST / Postgres HTTP via env vars e fallback JSON em `os.tmpdir()` para dev/testes | confirmada | Adaptador pure-TS implementado em `src/lib/db.ts` com esquema documentado em `supabase/schema.sql` |
| ASM-005 | As 4 versões bíblicas (`NVI`, `NAA`, `NAC`, `KJA`) podem operar via `BIBLE_API_URL` externa opcional com fallback estruturado local e guia resumido offline | confirmada | Implementado em `src/lib/bible-api.ts` e `src/data/bible-passages.ts` sem dependência de rede em testes |
| ASM-006 | Limiares padrão de promoção comunitária (`VEREDA_PROMOTE_MIN_UPVOTES=5` e `VEREDA_PROMOTE_MIN_FREQUENCY=3`) equilibram qualidade e dinamismo | confirmada | Configuráveis via variáveis de ambiente e validados em `src/lib/community.ts` |
| ASM-007 | Dados iniciais de igrejas e eventos nacionais atendem como curadoria verificável enquanto links Instagram/YouTube apontam para canais oficiais | confirmada | Catálogos curados em `src/data/churches.ts` e `src/data/events.ts` com horários e links oficiais |

## Perguntas em aberto

| ID | Pergunta | Status | Resposta |
|---|---|---|---|
| Q-001 | Qual o ID de Associado da Amazon? | respondida | "Deixar uma variável de ambiente AMAZON_TAG (preencho depois quando tiver o ID de Associado)" |
| Q-002 | Nome e identidade do site | respondida | "VEREDA — Bíblia em contexto (usar a identidade enviada)" |
| Q-003 | Domínio | respondida | "Subdomínio gratuito da Vercel" |
| Q-004 | Como configurar banco de dados, API bíblica e doações sem expor segredos no repositório? | respondida | Via variáveis de ambiente documentadas em `.env.example` (`VEREDA_DB_DRIVER`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VEREDA_PG_HTTP_URL`, `BIBLE_API_URL`, `PIX_KEY`, `PAYPAL_ME_URL`, `STRIPE_DONATION_URL`) |
| Q-005 | Qual linha teológica priorizar na expansão de "Por quê?" e na inclusão de conteúdos novos? | respondida | Teologia pentecostal, metodologia e ensinamentos da Bola de Neve Church / Ap. Rina e ensinamentos compatíveis, além de livros, cursos, ensinamentos e pregações do JesusCopy |
| Q-006 | Qual termo deve ser utilizado nas opções de grupos pequenos em "Igrejas Próximas"? | respondida | Manter estritamente o termo `"célula"` / `"células"` em todos os filtros, rótulos e badges |

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)
