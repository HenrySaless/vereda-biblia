import type { BiblePassage, BibleVerse, BibleVersion } from "../lib/types.ts";
import { getBibleBook, normalizeBookId } from "./bible-catalog.ts";

interface MultiVersionVerse {
  number: number;
  NVI: string;
  NAA: string;
  NAC: string;
  KJA: string;
}

interface CuratedChapterEntry {
  book: string;
  chapter: number;
  verses: MultiVersionVerse[];
}

const curatedChapters: CuratedChapterEntry[] = [
  {
    book: "gn",
    chapter: 1,
    verses: [
      {
        number: 1,
        NVI: "No princípio Deus criou os céus e a terra.",
        NAA: "No princípio, Deus criou os céus e a terra.",
        NAC: "No começo de tudo, Deus criou os céus e a terra.",
        KJA: "No princípio, criou Deus os céus e a terra.",
      },
      {
        number: 2,
        NVI: "Era a terra sem forma e vazia; trevas cobriam a face do abismo, e o Espírito de Deus se movia sobre a face das águas.",
        NAA: "A terra estava sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava por sobre as águas.",
        NAC: "A terra era vazia e sem forma definida; a escuridão cobria o abismo profundo, e o Espírito de Deus se movia sobre as águas.",
        KJA: "A terra, porém, estava sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava sobre as águas.",
      },
      {
        number: 3,
        NVI: "Disse Deus: 'Haja luz', e houve luz.",
        NAA: "Disse Deus: 'Haja luz!' E houve luz.",
        NAC: "Então Deus ordenou: 'Que exista luz!' E a luz passou a existir.",
        KJA: "E disse Deus: 'Haja luz!' E houve luz.",
      },
      {
        number: 4,
        NVI: "Deus viu que a luz era boa, e separou a luz das trevas.",
        NAA: "E Deus viu que a luz era boa; e fez separação entre a luz e as trevas.",
        NAC: "Deus contemplou a luz e viu que ela era boa; então separou a luz da escuridão.",
        KJA: "Viu Deus que a luz era boa; e fez separação entre a luz e as trevas.",
      },
      {
        number: 5,
        NVI: "Deus chamou à luz dia, e às trevas chamou noite. Passaram-se a tarde e a manhã; esse foi o primeiro dia.",
        NAA: "Chamou Deus à luz Dia e às trevas, Noite. Houve tarde e manhã, o primeiro dia.",
        NAC: "Deus deu à luz o nome de 'Dia' e às trevas chamou de 'Noite'. Houve tarde e houve manhã: assim terminou o primeiro dia.",
        KJA: "Chamou Deus à luz Dia, e às trevas chamou Noite. E houve tarde e manhã, o dia primeiro.",
      },
      {
        number: 26,
        NVI: "Então disse Deus: 'Façamos o homem à nossa imagem, conforme a nossa semelhança. Domine ele sobre os peixes do mar, sobre as aves do céu, sobre os grandes animais de toda a terra e sobre todos os pequenos animais que se movem rente ao chão'.",
        NAA: "Também disse Deus: 'Façamos o ser humano à nossa imagem, conforme a nossa semelhança. Tenha ele domínio sobre os peixes do mar, sobre as aves dos céus, sobre os animais domésticos, sobre toda a terra e sobre todos os animais que rastejam pela terra'.",
        NAC: "Em seguida Deus declarou: 'Criemos a humanidade à nossa imagem, parecida conosco, para que governe sobre os peixes do mar, as aves do céu, os animais domésticos, toda a terra e todo ser que se move pelo chão'.",
        KJA: "E disse Deus: 'Façamos o homem à nossa imagem, conforme a nossa semelhança; domine ele sobre os peixes do mar, sobre as aves do céu, sobre o gado, sobre toda a terra e sobre todo réptil que rasteja sobre a terra'.",
      },
      {
        number: 27,
        NVI: "Criou Deus o homem à sua imagem, à imagem de Deus o criou; homem e mulher os criou.",
        NAA: "Assim Deus criou o ser humano à sua imagem, à imagem de Deus o criou; homem e mulher os criou.",
        NAC: "Portanto, Deus criou o ser humano à sua própria imagem, à imagem de Deus o fez; ele os criou homem e mulher.",
        KJA: "Criou, pois, Deus o homem à sua imagem, à imagem de Deus o criou; macho e fêmea os criou.",
      },
      {
        number: 28,
        NVI: "Deus os abençoou e lhes disse: 'Sejam férteis e multipliquem-se! Encham e subjuguem a terra! Dominem sobre os peixes do mar, sobre as aves do céu e sobre todos os animais que se movem pela terra'.",
        NAA: "E Deus os abençoou e lhes disse: 'Sejam fecundos, multipliquem-se, encham a terra e sujeitem-na; dominem sobre os peixes do mar, sobre as aves dos céus e sobre todo animal que rasteja pela terra'.",
        NAC: "Deus abençoou os dois e lhes deu esta missão: 'Sejam férteis e tenham muitos descendentes; povoem a terra, cuidem dela e governem sobre os peixes, as aves e todos os animais'.",
        KJA: "E Deus os abençoou e lhes ordenou: 'Sede fecundos, multiplicai-vos, enchei a terra e sujeitai-a; dominai sobre os peixes do mar, sobre as aves do céu e sobre todo ser vivente que se move sobre a terra'.",
      },
      {
        number: 31,
        NVI: "E Deus viu tudo o que havia feito, e tudo havia ficado muito bom. Passaram-se a tarde e a manhã; esse foi o sexto dia.",
        NAA: "Viu Deus tudo quanto fizera, e eis que era muito bom. Houve tarde e manhã, o sexto dia.",
        NAC: "Deus olhou para tudo o que havia criado e viu que era extraordinariamente bom. Houve tarde e manhã: encerrou-se o sexto dia.",
        KJA: "E contemplou Deus tudo quanto havia feito, e eis que era muito bom. E houve tarde e manhã, o dia sexto.",
      },
    ],
  },
  {
    book: "sl",
    chapter: 23,
    verses: [
      {
        number: 1,
        NVI: "O Senhor é o meu pastor; de nada terei falta.",
        NAA: "O Senhor é o meu pastor; nada me faltará.",
        NAC: "O Senhor cuida de mim como um pastor; nada do que preciso me faltará.",
        KJA: "O SENHOR é o meu pastor; nada me faltará.",
      },
      {
        number: 2,
        NVI: "Em verdes pastagens me faz repousar e me conduz a águas tranquilas;",
        NAA: "Ele me faz repousar em pastos verdejantes. Leva-me para junto das águas de descanso;",
        NAC: "Ele me faz descansar em pastos verdes e me guia até fontes de águas calmas;",
        KJA: "Em verdes pastos me faz deitar; conduz-me mansamente a águas tranquilas.",
      },
      {
        number: 3,
        NVI: "restaura-me o vigor. Guia-me nas veredas da justiça por amor do seu nome.",
        NAA: "refrigera-me a alma. Guia-me pelas veredas da justiça por amor do seu nome.",
        NAC: "renova as minhas forças e me conduz pelos caminhos retos por causa do seu próprio nome.",
        KJA: "Refrigera-me a alma; guia-me pelas veredas da justiça, por amor do seu Nome.",
      },
      {
        number: 4,
        NVI: "Mesmo quando eu andar por um vale de trevas e morte, não temerei perigo algum, pois tu estás comigo; a tua vara e o teu cajado me protegem.",
        NAA: "Ainda que eu ande pelo vale da sombra da morte, não temerei mal nenhum, porque tu estás comigo; o teu bordão e o teu cajado me consolam.",
        NAC: "Mesmo se eu atravessar o vale mais escuro e ameaçador, não terei medo algum, porque tu caminhas comigo; tua vara e teu cajado me dão segurança.",
        KJA: "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque Tu estás comigo; a tua vara e o teu cajado me consolam.",
      },
      {
        number: 5,
        NVI: "Preparas um banquete para mim à vista dos meus inimigos. Tu me honras, ungindo a minha cabeça com óleo e fazendo transbordar o meu cálice.",
        NAA: "Preparas-me uma mesa na presença dos meus adversários, unges-me a cabeça com óleo; o meu cálice transborda.",
        NAC: "Preparas uma mesa farta diante de quem me persegue; unges minha cabeça com perfume e enches o meu cálice até derramar.",
        KJA: "Preparas uma mesa perante mim na presença dos meus inimigos; unges com óleo a minha cabeça, o meu cálice transborda.",
      },
      {
        number: 6,
        NVI: "Sei que a bondade e a fidelidade me acompanharão todos os dias da minha vida, e voltarei à casa do Senhor enquanto eu viver.",
        NAA: "Bondade e misericórdia certamente me seguirão todos os dias da minha vida; e habitarei na Casa do Senhor para todo o sempre.",
        NAC: "Tenho certeza de que a tua bondade e o teu amor leal me acompanharão por toda a vida, e na casa do Senhor habitarei para sempre.",
        KJA: "Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na Casa do SENHOR por longos dias.",
      },
    ],
  },
  {
    book: "sl",
    chapter: 119,
    verses: [
      {
        number: 1,
        NVI: "Como são felizes os que andam em caminhos irrepreensíveis, que vivem conforme a lei do Senhor!",
        NAA: "Bem-aventurados os irrepreensíveis no seu caminho, que andam na lei do Senhor.",
        NAC: "Felizes são os que mantêm conduta íntegra e caminham de acordo com a instrução do Senhor.",
        KJA: "Bem-aventurados os que são íntegros no seu caminho, que andam na Lei do SENHOR!",
      },
      {
        number: 9,
        NVI: "Como pode o jovem manter pura a sua conduta? Vivendo de acordo com a tua palavra.",
        NAA: "De que maneira poderá o jovem guardar puro o seu caminho? Observando-o segundo a tua palavra.",
        NAC: "Como um jovem pode conservar limpo o seu caminho? Guardando fielmente a tua palavra.",
        KJA: "Como purificará o jovem o seu caminho? Observando-o conforme a tua Palavra.",
      },
      {
        number: 11,
        NVI: "Guardei no coração a tua palavra para não pecar contra ti.",
        NAA: "Guardo a tua palavra no meu coração para não pecar contra ti.",
        NAC: "Conservei a tua palavra bem guardada dentro do coração, para não falhar diante de ti.",
        KJA: "Escondi a tua Palavra no meu coração, para eu não pecar contra ti.",
      },
      {
        number: 89,
        NVI: "A tua palavra, Senhor, para sempre está firmada nos céus.",
        NAA: "Para sempre, ó Senhor, está firmada a tua palavra nos céus.",
        NAC: "Senhor, a tua palavra permanece firme para sempre, estável além dos céus.",
        KJA: "Para sempre, ó SENHOR, a tua Palavra permanece no céu.",
      },
      {
        number: 105,
        NVI: "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho.",
        NAA: "Lâmpada para os meus pés é a tua palavra e luz, para os meus caminhos.",
        NAC: "Tua palavra é uma lâmpada para guiar os meus passos e uma luz clara na minha estrada.",
        KJA: "Lâmpada para os meus pés é a tua Palavra, e luz para o meu caminho.",
      },
    ],
  },
  {
    book: "is",
    chapter: 53,
    verses: [
      {
        number: 1,
        NVI: "Quem creu em nossa mensagem e a quem foi revelado o braço do Senhor?",
        NAA: "Quem creu em nossa pregação? E a quem foi revelado o braço do Senhor?",
        NAC: "Quem deu crédito ao que anunciamos? A quem o poder do braço do Senhor foi mostrado?",
        KJA: "Quem deu crédito à nossa pregação? E a quem se manifestou o braço do SENHOR?",
      },
      {
        number: 2,
        NVI: "Ele cresceu diante dele como um broto tenro, e como uma raiz saída de uma terra seca. Ele não tinha qualquer beleza ou majestade que nos atraísse, nada havia em sua aparência para que o desejássemos.",
        NAA: "Porque foi subindo como renovo perante ele e como raiz de uma terra seca; não tinha aparência nem formosura; olhamo-lo, mas nenhuma beleza havia que nos agradasse.",
        NAC: "Ele cresceu na presença de Deus como um ramo frágil, como raiz que brota em solo árido. Não tinha porte chamativo nem beleza exterior que nos conquistasse.",
        KJA: "Porque foi subindo como renovo perante ele, e como raiz de uma terra seca; não tinha beleza nem formosura; e, olhando nós para ele, não havia boa aparência nele, para que o desejássemos.",
      },
      {
        number: 3,
        NVI: "Foi desprezado e rejeitado pelos homens, um homem de dores e experimentado no sofrimento. Como alguém de quem os homens escondem o rosto, foi desprezado, e nós não o tínhamos em estima.",
        NAA: "Era desprezado e o mais rejeitado entre os homens; homem de dores e que sabe o que é padecer. E, como um de quem os homens escondem o rosto, era desprezado, e dele não fizemos caso.",
        NAC: "Foi rejeitado e menosprezado pelas pessoas, alguém familiarizado com a dor e o sofrimento. Desviamos o olhar dele com desprezo e não lhe demos valor algum.",
        KJA: "Era desprezado, e o mais indigno entre os homens, homem de dores e experimentado nos trabalhos; e, como um de quem os homens escondiam o rosto, era desprezado, e não fizemos dele caso algum.",
      },
      {
        number: 4,
        NVI: "Certamente ele tomou sobre si as nossas enfermidades e sobre si levou as nossas doenças; contudo nós o consideramos castigado por Deus, por ele atingido e afligido.",
        NAA: "Certamente, ele tomou sobre si as nossas enfermidades e as nossas dores levou sobre si; e nós o reputávamos por aflito, ferido de Deus e oprimido.",
        NAC: "Na verdade, ele assumiu as nossas dores e carregou as nossas enfermidades; nós, porém, achávamos que ele estava sendo punido e ferido por Deus.",
        KJA: "Verdadeiramente ele tomou sobre si as nossas enfermidades, e as nossas dores levou sobre si; e nós o reputávamos por aflito, ferido de Deus, e oprimido.",
      },
      {
        number: 5,
        NVI: "Mas ele foi transpassado por causa das nossas transgressões, foi esmagado por causa de nossas iniquidades; o castigo que nos trouxe paz estava sobre ele, e pelas suas feridas fomos curados.",
        NAA: "Mas ele foi traspassado pelas nossas transgressões e moído pelas nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e pelas suas pisaduras fomos sarados.",
        NAC: "Contudo, ele foi ferido pelas nossas rebeldias e esmagado pelas nossas culpas; a punição que nos devolve a paz caiu sobre ele, e pelas suas chagas recebemos cura.",
        KJA: "Mas ele foi ferido por causa das nossas transgressões, e moído por causa das nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e pelas suas pisaduras fomos sarados.",
      },
      {
        number: 6,
        NVI: "Todos nós, tal qual ovelhas, nos desviamos, cada um de nós se voltou para o seu próprio caminho; e o Senhor fez cair sobre ele a iniquidade de todos nós.",
        NAA: "Todos nós andávamos desgarrados como ovelhas; cada um se desviava pelo caminho, mas o Senhor fez cair sobre ele a iniquidade de nós todos.",
        NAC: "Todos nós nos perdemos como ovelhas sem rumo, seguindo cada qual a própria vontade; mas o Senhor lançou sobre ele a culpa de todos nós.",
        KJA: "Todos nós andávamos desgarrados como ovelhas; cada um se desviava pelo seu caminho; mas o SENHOR fez cair sobre ele a iniquidade de todos nós.",
      },
      {
        number: 7,
        NVI: "Ele foi oprimido e afligido, contudo não abriu a sua boca; como um cordeiro foi levado para o matadouro, e como uma ovelha que diante de seus tosquiadores fica calada, ele não abriu a sua boca.",
        NAA: "Ele foi oprimido e humilhado, mas não abriu a boca; como cordeiro foi levado ao matadouro e, como ovelha muda perante os seus tosquiadores, ele não abriu a boca.",
        NAC: "Embora maltratado e humilhado, ele permaneceu em silêncio; foi conduzido como cordeiro ao abate e não protestou diante dos que o feriam.",
        KJA: "Ele foi oprimido e afligido, mas não abriu a sua boca; como um cordeiro foi levado ao matadouro, e como a ovelha muda perante os seus tosquiadores, assim ele não abriu a sua boca.",
      },
      {
        number: 10,
        NVI: "Contudo, foi da vontade do Senhor esmagá-lo e fazê-lo sofrer, e, embora o Senhor faça da vida dele uma oferta pela culpa, ele verá sua prole e prolongará seus dias, e a vontade do Senhor prosperará em sua mão.",
        NAA: "Todavia, ao Senhor agradou moê-lo, fazendo-o enfermar; quando der ele a sua alma como oferta pelo pecado, verá a sua posteridade e prolongará os seus dias; e a vontade do Senhor prosperará nas suas mãos.",
        NAC: "Ainda assim, fazia parte do propósito do Senhor entregá-lo ao sofrimento; entregando sua vida como sacrifício pelo pecado, ele verá sua descendência espiritual, terá vida longa e cumprirá plenamente o plano do Senhor.",
        KJA: "Todavia, ao SENHOR agradou moê-lo, fazendo-o enfermar; quando a sua alma se puser por expiação do pecado, verá a sua posteridade, prolongará os seus dias; e o bom prazer do SENHOR prosperará na sua mão.",
      },
      {
        number: 11,
        NVI: "Depois do sofrimento de sua alma, ele verá a luz e ficará satisfeito; pelo seu conhecimento meu servo justo justificará a muitos, e levará a iniquidade deles.",
        NAA: "Ele verá o fruto do penoso trabalho de sua alma e ficará satisfeito; o meu Servo, o Justo, com o seu conhecimento, justificará a muitos, porque as iniquidades deles levará sobre si.",
        NAC: "Após toda a angústia de sua alma, verá o resultado de sua entrega e se alegrará; meu servo justo tornará muitos justos diante de Deus ao carregar seus pecados.",
        KJA: "Ele verá o fruto do trabalho da sua alma, e ficará satisfeito; com o seu conhecimento o meu servo, o justo, justificará a muitos; porque as iniquidades deles levará sobre si.",
      },
      {
        number: 12,
        NVI: "Por isso eu lhe darei uma porção entre os grandes, e ele dividirá os despojos com os fortes, porquanto ele derramou sua vida até à morte, e foi contado entre os transgressores. Pois ele carregou o pecado de muitos, e pelos transgressores intercedeu.",
        NAA: "Por isso, eu lhe darei muitos como a sua parte, e com os poderosos repartirá ele o despojo, porquanto derramou a sua alma na morte; foi contado com os transgressores; contudo, levou sobre si o pecado de muitos e pelos transgressores intercedeu.",
        NAC: "Por essa razão, eu lhe concederei lugar de honra entre os grandes; ele entregou sua própria vida até a morte, foi tratado como culpado, carregou os pecados de muitos e intercedeu pelos rebeldes.",
        KJA: "Por isso lhe darei a parte de muitos, e com os poderosos repartirá ele o despojo; porquanto derramou a sua alma na morte, e foi contado com os transgressores; mas ele levou sobre si o pecado de muitos, e intercedeu pelos transgressores.",
      },
    ],
  },
  {
    book: "mt",
    chapter: 5,
    verses: [
      {
        number: 3,
        NVI: "Bem-aventurados os pobres em espírito, pois deles é o Reino dos céus.",
        NAA: "Bem-aventurados os pobres em espírito, porque deles é o Reino dos Céus.",
        NAC: "Felizes são os que reconhecem sua necessidade de Deus, porque o Reino dos céus pertence a eles.",
        KJA: "Bem-aventurados os humildes de espírito, porque deles é o Reino dos céus.",
      },
      {
        number: 4,
        NVI: "Bem-aventurados os que choram, pois serão consolados.",
        NAA: "Bem-aventurados os que choram, porque serão consolados.",
        NAC: "Felizes são os que choram com sinceridade, porque Deus os consolará.",
        KJA: "Bem-aventurados os que choram, porque eles serão consolados.",
      },
      {
        number: 5,
        NVI: "Bem-aventurados os humildes, pois eles receberão a terra por herança.",
        NAA: "Bem-aventurados os mansos, porque herdarão a terra.",
        NAC: "Felizes são os mansos e pacientes, porque herdarão a terra.",
        KJA: "Bem-aventurados os mansos, porque eles herdarão a terra.",
      },
      {
        number: 6,
        NVI: "Bem-aventurados os que têm fome e sede de justiça, pois serão satisfeitos.",
        NAA: "Bem-aventurados os que têm fome e sede de justiça, porque serão fartos.",
        NAC: "Felizes são os que desejam ardentemente a justiça, porque serão plenamente saciados.",
        KJA: "Bem-aventurados os que têm fome e sede de justiça, porque eles serão fartos.",
      },
      {
        number: 8,
        NVI: "Bem-aventurados os puros de coração, pois verão a Deus.",
        NAA: "Bem-aventurados os limpos de coração, porque verão a Deus.",
        NAC: "Felizes são os de coração sincero e puro, porque verão a Deus.",
        KJA: "Bem-aventurados os limpos de coração, porque eles verão a Deus.",
      },
      {
        number: 9,
        NVI: "Bem-aventurados os pacificadores, pois serão chamados filhos de Deus.",
        NAA: "Bem-aventurados os pacificadores, porque serão chamados filhos de Deus.",
        NAC: "Felizes são os que promovem a paz, porque serão chamados filhos de Deus.",
        KJA: "Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus.",
      },
      {
        number: 13,
        NVI: "Vocês são o sal da terra. Mas se o sal perder o seu sabor, como restaurá-lo? Não servirá para nada, exceto para ser jogado fora e pisado pelos homens.",
        NAA: "Vocês são o sal da terra; ora, se o sal vier a ser insípido, como lhe restaurar o sabor? Para nada mais presta senão para, lançado fora, ser pisado pelos homens.",
        NAC: "Vocês são o sal que preserva a terra. Se o sal perder sua força, como recuperará o sabor? Só servirá para ser jogado fora e pisado.",
        KJA: "Vós sois o sal da terra; mas se o sal se tornar insípido, com que se há de salgar? Para nada mais presta senão para se lançar fora, e ser pisado pelos homens.",
      },
      {
        number: 14,
        NVI: "Vocês são a luz do mundo. Não se pode esconder uma cidade construída sobre um monte.",
        NAA: "Vocês são a luz do mundo. Não se pode esconder a cidade edificada sobre um monte;",
        NAC: "Vocês são a luz que ilumina o mundo. Uma cidade situada no alto de um monte não consegue ficar oculta.",
        KJA: "Vós sois a luz do mundo; não se pode esconder uma cidade edificada sobre um monte.",
      },
      {
        number: 16,
        NVI: "Assim brilhe a luz de vocês diante dos homens, para que vejam as suas boas obras e glorifiquem ao Pai de vocês, que está nos céus.",
        NAA: "Assim brilhe também a luz de vocês diante dos outros, para que vejam as suas boas obras e glorifiquem o Pai de vocês, que está nos céus.",
        NAC: "Portanto, deixem a sua luz brilhar diante das pessoas, para que vejam o bem que vocês praticam e louvem o Pai celestial.",
        KJA: "Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus.",
      },
      {
        number: 44,
        NVI: "Mas eu lhes digo: Amem os seus inimigos e orem por aqueles que os perseguem,",
        NAA: "Eu, porém, lhes digo: amem os seus inimigos e orem pelos que perseguem vocês,",
        NAC: "Eu, porém, ensino a vocês: amem até os seus inimigos e orem por quem os persegue.",
        KJA: "Eu, porém, vos digo: Amai a vossos inimigos, bendizei os que vos maldizem, fazei bem aos que vos odeiam, e orai pelos que vos maltratam e vos perseguem;",
      },
    ],
  },
  {
    book: "mc",
    chapter: 14,
    verses: [
      {
        number: 22,
        NVI: "Enquanto comiam, Jesus pegou o pão, deu graças, quebrou-o, e o deu aos seus discípulos, dizendo: 'Tomem; isto é o meu corpo'.",
        NAA: "E, enquanto comiam, Jesus pegou um pão e, abençoando-o, o partiu e deu a eles, dizendo: 'Tomem; isto é o meu corpo'.",
        NAC: "Durante a refeição, Jesus pegou um pão, deu graças a Deus, partiu-o e entregou aos discípulos, dizendo: 'Recebam; isto representa o meu corpo'.",
        KJA: "E, enquanto comiam, tomou Jesus pão e, abençoando-o, o partiu e deu-lho, dizendo: 'Tomai, isto é o meu corpo'.",
      },
      {
        number: 24,
        NVI: "'Isto é o meu sangue da aliança, que é derramado em favor de muitos', disse-lhes ele.",
        NAA: "E disse-lhes: 'Isto é o meu sangue, o sangue da aliança, derramado em favor de muitos'.",
        NAC: "E acrescentou: 'Este é o meu sangue, que confirma a aliança de Deus e é derramado pelo bem de muitos'.",
        KJA: "E disse-lhes: 'Isto é o meu sangue, o sangue do Novo Testamento, que por muitos é derramado'.",
      },
      {
        number: 29,
        NVI: "Pedro declarou: 'Ainda que todos o abandonem, eu não o abandonarei!'",
        NAA: "Mas Pedro lhe disse: 'Ainda que todos venham a tropeçar, eu jamais farei isso!'",
        NAC: "Pedro respondeu com firmeza: 'Mesmo que todos os outros tropecem e fujam, eu nunca o deixarei!'",
        KJA: "E disse-lhe Pedro: 'Ainda que todos se escandalizem, contudo eu não me escandalizarei'.",
      },
      {
        number: 30,
        NVI: "Respondeu Jesus: 'Asseguro-lhe que ainda hoje, esta noite, antes que duas vezes cante o galo, três vezes você me negará'.",
        NAA: "Jesus lhe disse: 'Em verdade lhe digo que hoje, nesta noite, antes que duas vezes cante o galo, você me negará três vezes'.",
        NAC: "Jesus então lhe afirmou: 'Eu garanto a você: hoje mesmo, nesta noite, antes que o galo cante pela segunda vez, você vai negar que me conhece por três vezes'.",
        KJA: "E disse-lhe Jesus: 'Em verdade te digo que hoje, nesta noite, antes que o galo cante duas vezes, três vezes me negarás'.",
      },
      {
        number: 68,
        NVI: "Mas ele o negou, dizendo: 'Não o conheço, nem sei do que você está falando'. E saiu para o alpendre. E o galo cantou.",
        NAA: "Ele, porém, o negou, dizendo: 'Não o conheço, nem compreendo o que você está dizendo'. E saiu para o pátio exterior. E o galo cantou.",
        NAC: "Pedro negou: 'Não sei do que você está falando e nem conheço esse homem'. Saiu para perto do portão de entrada, e o galo cantou.",
        KJA: "Mas ele negou, dizendo: 'Não o conheço, nem sei o que dizes'. E saiu fora ao alpendre, e o galo cantou.",
      },
      {
        number: 72,
        NVI: "Imediatamente o galo cantou pela segunda vez. Então Pedro se lembrou da palavra que Jesus lhe tinha dito: 'Antes que duas vezes cante o galo, você me negará três vezes'. E caiu em pranto.",
        NAA: "E logo cantou o galo pela segunda vez. Então Pedro se lembrou da palavra que Jesus lhe havia dito: 'Antes que duas vezes cante o galo, você me negará três vezes'. E, caindo em si, começou a chorar.",
        NAC: "Logo em seguida o galo cantou pela segunda vez. Pedro recordou na hora o que Jesus havia avisado: 'Antes que o galo cante duas vezes, você me negará três vezes'. E chorou profundamente.",
        KJA: "E o galo cantou segunda vez. E Pedro lembrou-se da palavra que Jesus lhe tinha dito: 'Antes que o galo cante duas vezes, três vezes me negarás'. E, retirando-se dali, chorou.",
      },
    ],
  },
  {
    book: "lc",
    chapter: 2,
    verses: [
      {
        number: 6,
        NVI: "Estando eles ali, chegou o tempo de nascer o bebê,",
        NAA: "E aconteceu que, estando eles ali, chegou o tempo de ela dar à luz.",
        NAC: "Enquanto estavam em Belém, completaram-se os dias para o nascimento do menino.",
        KJA: "E aconteceu que, estando eles ali, cumpriram-se os dias em que ela havia de dar à luz.",
      },
      {
        number: 7,
        NVI: "e ela deu à luz o seu primogênito. Envolveu-o em panos e o colocou numa manjedoura, porque não havia lugar para eles na hospedaria.",
        NAA: "E deu à luz o seu filho primogênito, enfaixou-o e o deitou numa manjedoura, porque não havia lugar para eles na hospedaria.",
        NAC: "Maria deu à luz o seu primeiro filho, enrolou-o em faixas de pano e o deitou em um cocho de animais, pois não havia vaga na estalagem.",
        KJA: "E deu à luz a seu filho primogênito, e envolveu-o em panos, e deitou-o numa manjedoura, porque não havia lugar para eles na estalagem.",
      },
      {
        number: 10,
        NVI: "Mas o anjo lhes disse: 'Não tenham medo. Estou lhes trazendo boas novas de grande alegria, que são para todo o povo:",
        NAA: "O anjo, porém, lhes disse: 'Não tenham medo! Eis que trago para vocês boas-novas de grande alegria, que será para todo o povo:",
        NAC: "O anjo tranquilizou os pastores: 'Não fiquem com medo! Venho anunciar uma excelente notícia de imensa alegria para toda a humanidade:",
        KJA: "E o anjo lhes disse: 'Não temais, porque eis aqui vos trago novas de grande alegria, que será para todo o povo:",
      },
      {
        number: 11,
        NVI: "Hoje, na cidade de Davi, lhes nasceu o Salvador que é Cristo, o Senhor.",
        NAA: "é que hoje, na cidade de Davi, nasceu para vocês o Salvador, que é Cristo, o Senhor.",
        NAC: "hoje mesmo, na cidade de Davi, nasceu para vocês o Salvador, o Messias, o Senhor.",
        KJA: "Pois, na cidade de Davi, vos nasceu hoje o Salvador, que é Cristo, o Senhor'.",
      },
      {
        number: 14,
        NVI: "'Glória a Deus nas alturas, e paz na terra aos homens aos quais ele concede o seu favor'.",
        NAA: "'Glória a Deus nas maiores alturas, e paz na terra entre os homens, a quem ele quer bem!'",
        NAC: "'Glória a Deus no mais alto dos céus e paz na terra às pessoas alcançadas pelo seu amor!'",
        KJA: "'Glória a Deus nas alturas, paz na terra, boa vontade para com os homens!'",
      },
    ],
  },
  {
    book: "jo",
    chapter: 1,
    verses: [
      {
        number: 1,
        NVI: "No princípio era aquele que é a Palavra. Ele estava com Deus, e era Deus.",
        NAA: "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
        NAC: "Antes que tudo existisse, já estava presente a Palavra; a Palavra estava junto de Deus, e a Palavra era Deus.",
        KJA: "No princípio era o Verbo, e o Verbo estava face a face com Deus, e o Verbo era Deus.",
      },
      {
        number: 2,
        NVI: "Ele já estava com Deus no princípio.",
        NAA: "Ele estava no princípio com Deus.",
        NAC: "Desde a eternidade ele estava ao lado de Deus.",
        KJA: "Este estava no princípio com Deus.",
      },
      {
        number: 3,
        NVI: "Todas as coisas foram feitas por intermédio dele; sem ele, nada do que existe teria sido feito.",
        NAA: "Todas as coisas foram feitas por meio dele, e, sem ele, nada do que foi feito se fez.",
        NAC: "Tudo o que existe foi criado por meio dele; sem a sua ação, nada veio à existência.",
        KJA: "Todas as coisas foram feitas por ele, e sem ele nada do que foi feito se fez.",
      },
      {
        number: 4,
        NVI: "Nele estava a vida, e esta era a luz dos homens.",
        NAA: "A vida estava nele e a vida era a luz dos homens.",
        NAC: "Nele habitava a verdadeira vida, e essa vida trazia luz para a humanidade.",
        KJA: "Nele estava a vida, e a vida era a luz dos homens.",
      },
      {
        number: 5,
        NVI: "A luz brilha nas trevas, e as trevas não a derrotaram.",
        NAA: "A luz resplandece nas trevas, e as trevas não prevaleceram contra ela.",
        NAC: "A luz brilha em meio à escuridão, e as trevas nunca conseguiram apagá-la.",
        KJA: "E a luz resplandece nas trevas, e as trevas não a compreenderam.",
      },
      {
        number: 12,
        NVI: "Contudo, aos que o receberam, aos que creram em seu nome, deu-lhes o direito de se tornarem filhos de Deus,",
        NAA: "Mas, a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus, a saber, aos que creem no seu nome,",
        NAC: "Todavia, a todos os que o acolheram e creram no seu nome, ele concedeu a autoridade de se tornarem filhos de Deus,",
        KJA: "Mas, a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus, aos que creem no seu Nome.",
      },
      {
        number: 14,
        NVI: "Aquele que é a Palavra tornou-se carne e viveu entre nós. Vimos a sua glória, glória como do Unigênito vindo do Pai, cheio de graça e de verdade.",
        NAA: "E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade, e vimos a sua glória, glória como do unigênito do Pai.",
        NAC: "E a Palavra se tornou ser humano e armou morada entre nós. Contemplamos a sua glória — a glória do Filho único enviado pelo Pai, repleto de graça e verdade.",
        KJA: "E o Verbo se fez carne e habitou entre nós, e vimos a sua glória, como a glória do Unigênito do Pai, cheio de graça e de verdade.",
      },
      {
        number: 16,
        NVI: "Todos recebemos da sua plenitude, graça sobre graça.",
        NAA: "Porque todos nós temos recebido da sua plenitude e graça sobre graça.",
        NAC: "Da sua riqueza inesgotável todos nós recebemos uma graça após outra.",
        KJA: "E todos nós recebemos também da sua plenitude, e graça por graça.",
      },
    ],
  },
  {
    book: "jo",
    chapter: 3,
    verses: [
      {
        number: 1,
        NVI: "Havia um fariseu chamado Nicodemos, uma autoridade entre os judeus.",
        NAA: "Havia, entre os fariseus, um homem chamado Nicodemos, um dos principais dos judeus.",
        NAC: "Certo líder religioso dos judeus, pertencente ao grupo dos fariseus e chamado Nicodemos,",
        KJA: "E havia entre os fariseus um homem, chamado Nicodemos, príncipe dos judeus.",
      },
      {
        number: 3,
        NVI: "Em resposta, Jesus declarou: 'Digo-lhe a verdade: Ninguém pode ver o Reino de Deus, se não nascer de novo'.",
        NAA: "Jesus respondeu: 'Em verdade, em verdade lhe digo que, se alguém não nascer de novo, não pode ver o Reino de Deus'.",
        NAC: "Jesus lhe disse diretamente: 'Eu afirmo com toda certeza: ninguém consegue ver o Reino de Deus sem nascer de novo'.",
        KJA: "Jesus respondeu e disse-lhe: 'Na verdade, na verdade te digo que aquele que não nascer de novo não pode ver o Reino de Deus'.",
      },
      {
        number: 5,
        NVI: "Jesus respondeu: 'Digo-lhe a verdade: Ninguém pode entrar no Reino de Deus, se não nascer da água e do Espírito.",
        NAA: "Jesus respondeu: 'Em verdade, em verdade lhe digo: quem não nascer da água e do Espírito não pode entrar no Reino de Deus.",
        NAC: "Jesus explicou: 'Com certeza lhe digo que, se uma pessoa não nascer da água e do Espírito, não poderá entrar no Reino de Deus.",
        KJA: "Jesus respondeu: 'Na verdade, na verdade te digo que aquele que não nascer da água e do Espírito não pode entrar no Reino de Deus'.",
      },
      {
        number: 6,
        NVI: "O que nasce da carne é carne, mas o que nasce do Espírito é espírito.",
        NAA: "O que é nascido da carne é carne; e o que é nascido do Espírito é espírito.",
        NAC: "O que vem da natureza humana é humano, mas o que é gerado pelo Espírito pertence ao Espírito.",
        KJA: "O que é nascido da carne é carne, e o que é nascido do Espírito é espírito.",
      },
      {
        number: 8,
        NVI: "O vento sopra onde quer. Você o escuta, mas não pode dizer de onde vem nem para onde vai. Assim acontece com todos os nascidos do Espírito'.",
        NAA: "O vento sopra onde quer, você ouve o seu som, mas não sabe de onde vem, nem para onde vai; assim é todo o que é nascido do Espírito'.",
        NAC: "O vento sopra para onde deseja; você escuta o barulho dele, mas não sabe sua origem nem seu destino. Assim acontece com quem nasce do Espírito'.",
        KJA: "O vento assopra onde quer, e ouves a sua voz, mas não sabes de onde vem, nem para onde vai; assim é todo aquele que é nascido do Espírito'.",
      },
      {
        number: 16,
        NVI: "Porque Deus tanto amou o mundo que deu o seu Filho Unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna.",
        NAA: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna.",
        NAC: "Pois Deus amou tanto o mundo que entregou o seu Filho único, a fim de que todo aquele que deposita fé nele não se perca, mas receba a vida eterna.",
        KJA: "Porque Deus amou o mundo de tal maneira que deu o seu Filho Unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
      },
      {
        number: 17,
        NVI: "Pois Deus enviou o seu Filho ao mundo, não para condenar o mundo, mas para que este fosse salvo por meio dele.",
        NAA: "Porque Deus enviou o seu Filho ao mundo, não para que condenasse o mundo, mas para que o mundo fosse salvo por ele.",
        NAC: "Deus não mandou o Filho ao mundo para julgar a humanidade, mas para que o mundo seja salvo por meio dele.",
        KJA: "Porquanto Deus enviou o seu Filho ao mundo, não para que julgasse o mundo, mas para que o mundo fosse salvo por intermédio dele.",
      },
    ],
  },
  {
    book: "jo",
    chapter: 4,
    verses: [
      {
        number: 10,
        NVI: "Jesus lhe respondeu: 'Se você conhecesse o dom de Deus e quem lhe está pedindo água, você lhe teria pedido e ele lhe teria dado água viva'.",
        NAA: "Jesus respondeu: 'Se você conhecesse o dom de Deus e quem é o que está pedindo: Dê-me de beber, você pediria, e ele lhe daria água viva'.",
        NAC: "Jesus respondeu à mulher: 'Se você compreendesse o presente de Deus e quem está falando com você agora, seria você quem pediria, e ele lhe daria água que traz vida'.",
        KJA: "Jesus respondeu e disse-lhe: 'Se tu conheceras o dom de Deus, e quem é o que te diz: Dá-me de beber, tu lhe pedirias, e ele te daria água viva'.",
      },
      {
        number: 14,
        NVI: "mas quem beber da água que eu lhe der nunca mais terá sede. Pelo contrário, a água que eu lhe der se tornará nele uma fonte de água a jorrar para a vida eterna'.",
        NAA: "mas aquele que beber da água que eu lhe der nunca mais terá sede; pelo contrário, a água que eu lhe der será nele uma fonte a jorrar para a vida eterna'.",
        NAC: "Quem beber da água que eu dou jamais voltará a ter sede; ela se tornará dentro da pessoa uma nascente contínua para a vida eterna'.",
        KJA: "Mas aquele que beber da água que eu lhe der nunca terá sede, porque a água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna'.",
      },
      {
        number: 23,
        NVI: "No entanto, está chegando a hora, e de fato já chegou, em que os verdadeiros adoradores adorarão o Pai em espírito e em verdade. São estes os adoradores que o Pai procura.",
        NAA: "Mas vem a hora — e já chegou — em que os verdadeiros adoradores adorarão o Pai em espírito e em verdade; porque são estes que o Pai procura para seus adoradores.",
        NAC: "Mas o momento está chegando — e já começou — em que os adoradores autênticos adorarão o Pai guiados pelo Espírito e na verdade, pois é esse tipo de adorador que o Pai busca.",
        KJA: "Mas a hora vem, e agora é, em que os verdadeiros adoradores adorarão o Pai em espírito e em verdade; porque o Pai procura a tais que assim o adorem.",
      },
      {
        number: 24,
        NVI: "Deus é espírito, e é necessário que os seus adoradores o adorem em espírito e em verdade'.",
        NAA: "Deus é espírito, e importa que os seus adoradores o adorem em espírito e em verdade'.",
        NAC: "Deus é Espírito, e quem o adora precisa adorá-lo em espírito e em sinceridade de verdade'.",
        KJA: "Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade'.",
      },
    ],
  },
  {
    book: "jo",
    chapter: 21,
    verses: [
      {
        number: 15,
        NVI: "Depois de comerem, Jesus perguntou a Simão Pedro: 'Simão, filho de João, você me ama mais do que estes?' Disse ele: 'Sim, Senhor, tu sabes que te amo'. Disse Jesus: 'Cuide dos meus cordeiros'.",
        NAA: "Depois de terem comido, Jesus perguntou a Simão Pedro: 'Simão, filho de João, você me ama mais do que estes outros?' Ele respondeu: 'Sim, Senhor, tu sabes que eu te amo'. Jesus lhe disse: 'Apascenta os meus cordeiros'.",
        NAC: "Quando terminaram a refeição, Jesus perguntou a Simão Pedro: 'Simão, filho de João, você me ama mais do que estes?' Pedro respondeu: 'Sim, Senhor, o senhor sabe que tenho afeição pelo senhor'. Jesus lhe ordenou: 'Cuide dos meus cordeiros'.",
        KJA: "E, depois de terem jantado, disse Jesus a Simão Pedro: 'Simão, filho de Jonas, amas-me mais do que estes?' Ele respondeu: 'Sim, Senhor, tu sabes que te amo'. Disse-lhe: 'Apascenta os meus cordeiros'.",
      },
      {
        number: 16,
        NVI: "Novamente Jesus disse: 'Simão, filho de João, você me ama?' Ele respondeu: 'Sim, Senhor, tu sabes que te amo'. Disse Jesus: 'Pastoreie as minhas ovelhas'.",
        NAA: "Jesus perguntou pela segunda vez: 'Simão, filho de João, você me ama?' Ele respondeu: 'Sim, Senhor, tu sabes que eu te amo'. Jesus lhe disse: 'Pastoreia as minhas ovelhas'.",
        NAC: "Jesus insistiu uma segunda vez: 'Simão, filho de João, você me ama de verdade?' Ele respondeu: 'Sim, Senhor, o senhor sabe que eu o amo'. Disse Jesus: 'Pastoreie as minhas ovelhas'.",
        KJA: "Tornou a dizer-lhe segunda vez: 'Simão, filho de Jonas, amas-me?' Disse-lhe: 'Sim, Senhor, tu sabes que te amo'. Disse-lhe: 'Apascenta as minhas ovelhas'.",
      },
      {
        number: 17,
        NVI: "Pela terceira vez, ele lhe disse: 'Simão, filho de João, você me ama?' Pedro ficou magoado por Jesus lhe ter perguntado pela terceira vez 'Você me ama?' e lhe disse: 'Senhor, tu sabes todas as coisas e sabes que te amo'. Disse-lhe Jesus: 'Cuide das minhas ovelhas'.",
        NAA: "Perguntou-lhe pela terceira vez: 'Simão, filho de João, você me ama?' Pedro ficou triste por Jesus ter perguntado pela terceira vez: 'Você me ama?' E respondeu: 'Senhor, tu sabes todas as coisas; tu sabes que eu te amo'. Jesus lhe disse: 'Apascenta as minhas ovelhas'.",
        NAC: "Pela terceira vez Jesus perguntou: 'Simão, filho de João, você tem afeição por mim?' Pedro ficou profundamente sentido por ouvir a mesma pergunta três vezes e disse: 'Senhor, tu conheces tudo e sabes que te amo'. Jesus respondeu: 'Cuide bem das minhas ovelhas'.",
        KJA: "Disse-lhe terceira vez: 'Simão, filho de Jonas, amas-me?' Pedro entristeceu-se por lhe ter dito terceira vez: 'Amas-me?' E disse-lhe: 'Senhor, tu sabes tudo; tu sabes que eu te amo'. Jesus disse-lhe: 'Apascenta as minhas ovelhas'.",
      },
    ],
  },
  {
    book: "at",
    chapter: 2,
    verses: [
      {
        number: 1,
        NVI: "Chegando o dia de Pentecoste, estavam todos reunidos num só lugar.",
        NAA: "Ao cumprir-se o dia de Pentecostes, estavam todos reunidos no mesmo lugar.",
        NAC: "Quando chegou o dia da festa de Pentecostes, todos os discípulos estavam juntos em uma mesma casa.",
        KJA: "E, cumprindo-se o dia de Pentecostes, estavam todos concordemente no mesmo lugar.",
      },
      {
        number: 2,
        NVI: "De repente veio do céu um som, como de um vento muito forte, e encheu toda a casa na qual estavam assentados.",
        NAA: "De repente, veio do céu um som, como de um vento impetuoso, e encheu toda a casa onde estavam assentados.",
        NAC: "Subitamente, desceu do céu um barulho parecido com uma ventania forte e tomou conta de todo o ambiente onde estavam sentados.",
        KJA: "E de repente veio do céu um som, como de um vento veemente e impetuoso, e encheu toda a casa em que estavam assentados.",
      },
      {
        number: 3,
        NVI: "E viram o que parecia línguas de fogo, que se separaram e pousaram sobre cada um deles.",
        NAA: "E apareceram, distribuídas entre eles, línguas como de fogo, as quais pousaram sobre cada um deles.",
        NAC: "Então surgiram diante deles chamas em forma de línguas, que se dividiram e repousaram sobre cada pessoa ali.",
        KJA: "E foram vistas por eles línguas repartidas, como que de fogo, as quais pousaram sobre cada um deles.",
      },
      {
        number: 4,
        NVI: "Todos ficaram cheios do Espírito Santo e começaram a falar noutras línguas, conforme o Espírito os capacitava.",
        NAA: "Todos ficaram cheios do Espírito Santo e passaram a falar em outras línguas, segundo o Espírito lhes concedia que falassem.",
        NAC: "Todos foram tomados pelo Espírito Santo e passaram a anunciar em idiomas diferentes, conforme o próprio Espírito os capacitava.",
        KJA: "E todos foram cheios do Espírito Santo e começaram a falar noutras línguas, conforme o Espírito Santo lhes concedia que falassem.",
      },
      {
        number: 17,
        NVI: "'Nos últimos dias, diz Deus, derramarei do meu Espírito sobre todos os povos. Os seus filhos e as suas filhas profetizarão, os jovens terão visões, os velhos terão sonhos.",
        NAA: "'E acontecerá nos últimos dias, diz Deus, que derramarei do meu Espírito sobre toda a carne; os filhos e as filhas de vocês profetizarão, os seus jovens terão visões, e os seus velhos sonharão sonhos;",
        NAC: "'Nos tempos finais, declara Deus, derramarei o meu Espírito sobre todas as pessoas; seus filhos e filhas profetizarão, os jovens terão visões e os mais velhos terão sonhos.",
        KJA: "'E nos últimos dias acontecerá, diz Deus, que do meu Espírito derramarei sobre toda a carne; e os vossos filhos e as vossas filhas profetizarão, os vossos jovens terão visões, e os vossos velhos sonharão sonhos'.",
      },
      {
        number: 38,
        NVI: "Pedro respondeu: 'Arrependam-se, e cada um de vocês seja batizado em nome de Jesus Cristo, para perdão dos seus pecados, e receberão o dom do Espírito Santo.",
        NAA: "Pedro respondeu: 'Arrependam-se, e cada um de vocês seja batizado em nome de Jesus Cristo para remissão dos seus pecados, e vocês receberão o dom do Espírito Santo.",
        NAC: "Pedro lhes respondeu: 'Mudem de direção e sejam batizados cada um de vocês no nome de Jesus Cristo para perdão dos pecados; assim receberão o presente do Espírito Santo'.",
        KJA: "E disse-lhes Pedro: 'Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo, para perdão dos pecados; e recebereis o dom do Espírito Santo'.",
      },
      {
        number: 42,
        NVI: "Eles se dedicavam ao ensino dos apóstolos e à comunhão, ao partir do pão e às orações.",
        NAA: "E perseveravam na doutrina dos apóstolos e na comunhão, no partir do pão e nas orações.",
        NAC: "Os novos crentes mantinham-se firmes nos ensinamentos dos apóstolos, na comunhão fraterna, nas refeições juntos e nas orações.",
        KJA: "E perseveravam na doutrina dos apóstolos, e na comunhão, e no partir do pão, e nas orações.",
      },
    ],
  },
  {
    book: "rm",
    chapter: 8,
    verses: [
      {
        number: 1,
        NVI: "Portanto, agora já não há condenação para os que estão em Cristo Jesus,",
        NAA: "Agora, pois, já nenhuma condenação há para os que estão em Cristo Jesus.",
        NAC: "Portanto, já não existe nenhuma condenação sobre aqueles que vivem unidos a Cristo Jesus.",
        KJA: "Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus, que não andam segundo a carne, mas segundo o Espírito.",
      },
      {
        number: 11,
        NVI: "E, se o Espírito daquele que ressuscitou Jesus dentre os mortos habita em vocês, aquele que ressuscitou a Cristo dentre os mortos também dará vida a seus corpos mortais, por meio do seu Espírito, que habita em vocês.",
        NAA: "Se habita em vocês o Espírito daquele que ressuscitou Jesus dentre os mortos, esse mesmo que ressuscitou Cristo Jesus dentre os mortos vivificará também o corpo mortal de vocês, por meio do seu Espírito, que em vocês habita.",
        NAC: "E se o Espírito de Deus, que trouxe Jesus de volta dos mortos, mora em vocês, ele também dará nova vida aos seus corpos mortais através desse mesmo Espírito que habita em vocês.",
        KJA: "E, se o Espírito daquele que dentre os mortos ressuscitou a Jesus habita em vós, aquele que dentre os mortos ressuscitou a Cristo também vivificará os vossos corpos mortais, pelo seu Espírito que em vós habita.",
      },
      {
        number: 14,
        NVI: "Porque todos os que são guiados pelo Espírito de Deus são filhos de Deus.",
        NAA: "Pois todos os que são guiados pelo Espírito de Deus são filhos de Deus.",
        NAC: "Afinal, todos os que se deixam conduzir pelo Espírito de Deus são verdadeiros filhos de Deus.",
        KJA: "Porque todos os que são guiados pelo Espírito de Deus, esses são filhos de Deus.",
      },
      {
        number: 26,
        NVI: "Da mesma forma o Espírito nos ajuda em nossa fraqueza, pois não sabemos como orar, mas o próprio Espírito intercede por nós com gemidos inexprimíveis.",
        NAA: "Também o Espírito, semelhantemente, nos assiste em nossa fraqueza; porque não sabemos orar como convém, mas o mesmo Espírito intercede por nós sobremaneira, com gemidos inexprimíveis.",
        NAC: "Da mesma maneira, o Espírito vem em nosso socorro nas fraquezas, pois nem sempre sabemos como orar; o próprio Espírito intercede por nós com suspiros que palavras humanas não explicam.",
        KJA: "E da mesma maneira também o Espírito ajuda as nossas fraquezas; porque não sabemos o que havemos de pedir como convém, mas o mesmo Espírito intercede por nós com gemidos inexprimíveis.",
      },
      {
        number: 28,
        NVI: "Sabemos que Deus age em todas as coisas para o bem daqueles que o amam, dos que foram chamados de acordo com o seu propósito.",
        NAA: "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.",
        NAC: "Temos certeza de que Deus faz todas as circunstâncias contribuírem para o bem daqueles que o amam e foram chamados segundo o plano dele.",
        KJA: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados por seu decreto.",
      },
      {
        number: 37,
        NVI: "Mas, em todas estas coisas somos mais que vencedores, por meio daquele que nos amou.",
        NAA: "Em todas estas coisas, porém, somos mais que vencedores, por meio daquele que nos amou.",
        NAC: "Mesmo diante de tudo isso, alcançamos vitória completa por meio daquele que nos amou até o fim.",
        KJA: "Mas em todas estas coisas somos mais do que vencedores, por aquele que nos amou.",
      },
      {
        number: 38,
        NVI: "Pois estou convencido de que nem morte nem vida, nem anjos nem demônios, nem o presente nem o futuro, nem quaisquer poderes,",
        NAA: "Porque eu estou bem certo de que nem a morte, nem a vida, nem os anjos, nem os principados, nem as coisas do presente, nem do porvir, nem os poderes,",
        NAC: "Estou plenamente convencido de que nem a morte, nem a vida, nem seres espirituais, nem o presente, nem o futuro, nem força alguma,",
        KJA: "Porque estou certo de que, nem a morte, nem a vida, nem os anjos, nem os principados, nem as potestades, nem o presente, nem o porvir,",
      },
      {
        number: 39,
        NVI: "nem altura nem profundidade, nem qualquer outra coisa na criação será capaz de nos separar do amor de Deus que está em Cristo Jesus, nosso Senhor.",
        NAA: "nem a altura, nem a profundidade, nem qualquer outra criatura poderá nos separar do amor de Deus, que está em Cristo Jesus, nosso Senhor.",
        NAC: "nem nada no universo inteiro será capaz de nos afastar do amor de Deus revelado em Cristo Jesus, nosso Senhor.",
        KJA: "nem a altura, nem a profundidade, nem alguma outra criatura nos poderá separar do amor de Deus, que está em Cristo Jesus nosso Senhor.",
      },
    ],
  },
  {
    book: "1co",
    chapter: 13,
    verses: [
      {
        number: 1,
        NVI: "Ainda que eu fale as línguas dos homens e dos anjos, se não tiver amor, serei como o sino que ressoa ou como o prato que retine.",
        NAA: "Ainda que eu fale as línguas dos homens e dos anjos, se não tiver amor, serei como o bronze que soa ou como o címbalo que retine.",
        NAC: "Mesmo que eu falasse todas as línguas humanas e angelicais, se faltasse o amor, eu não passaria de um metal barulhento.",
        KJA: "Ainda que eu falasse as línguas dos homens e dos anjos, e não tivesse amor, seria como o metal que soa ou como o sino que tine.",
      },
      {
        number: 2,
        NVI: "Ainda que eu tenha o dom de profecia e saiba todos os mistérios e todo o conhecimento, e tenha uma fé capaz de mover montanhas, mas não tiver amor, nada serei.",
        NAA: "Ainda que eu tenha o dom de profetizar e conheça todos os mistérios e toda a ciência; ainda que eu tenha tamanha fé, a ponto de transportar montes, se não tiver amor, nada serei.",
        NAC: "Mesmo que eu profetizasse, dominasse todos os segredos do conhecimento e tivesse fé para remover montanhas, sem amor eu não teria valor algum.",
        KJA: "E ainda que tivesse o dom de profecia, e conhecesse todos os mistérios e toda a ciência, e ainda que tivesse toda a fé, de maneira tal que transportasse os montes, e não tivesse amor, nada seria.",
      },
      {
        number: 4,
        NVI: "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha.",
        NAA: "O amor é paciente, é bondoso; o amor não arde em ciúmes, não se ufana, não se ensoberbece,",
        NAC: "O amor sabe esperar e é cheio de bondade; não sente inveja, não busca aparecer nem se enche de orgulho.",
        KJA: "O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece.",
      },
      {
        number: 5,
        NVI: "Não maltrata, não procura seus interesses, não se ira facilmente, não guarda rancor.",
        NAA: "não se conduz inconvenientemente, não procura os seus interesses, não se exaspera, não se ressente do mal;",
        NAC: "Não age com grosseria, não pensa só em si mesmo, não perde a calma à toa e não fica contabilizando ofensas.",
        KJA: "Não se porta com indecência, não busca os seus interesses, não se irrita, não suspeita mal;",
      },
      {
        number: 6,
        NVI: "O amor não se alegra com a injustiça, mas se alegra com a verdade.",
        NAA: "não se alegra com a injustiça, mas regozija-se com a verdade;",
        NAC: "O amor rejeita a injustiça e vibra de alegria quando a verdade vence.",
        KJA: "não folga com a injustiça, mas folga com a verdade;",
      },
      {
        number: 7,
        NVI: "Tudo sofre, tudo crê, tudo espera, tudo suporta.",
        NAA: "tudo sofre, tudo crê, tudo espera e tudo suporta.",
        NAC: "O amor protege em tudo, confia sempre, mantém viva a esperança e persevera até o fim.",
        KJA: "tudo suporta, tudo crê, tudo espera, tudo persevera.",
      },
      {
        number: 8,
        NVI: "O amor nunca perece; mas as profecias desaparecerão, as línguas cessarão, o conhecimento passará.",
        NAA: "O amor jamais acaba; mas, havendo profecias, desaparecerão; havendo línguas, cessarão; havendo ciência, passará;",
        NAC: "O amor jamais terminará. Um dia as profecias não serão mais necessárias, as línguas cessarão e o conhecimento limitado ficará para trás.",
        KJA: "O amor nunca falha; mas havendo profecias, serão aniquiladas; havendo línguas, cessarão; havendo ciência, desaparecerá;",
      },
      {
        number: 13,
        NVI: "Assim, permanecem agora estes três: a fé, a esperança e o amor. O maior deles, porém, é o amor.",
        NAA: "Agora, pois, permanecem a fé, a esperança e o amor, estes três; porém o maior destes é o amor.",
        NAC: "Portanto, estas três virtudes permanecem firmes: a fé, a esperança e o amor; e a maior de todas é o amor.",
        KJA: "Agora, pois, permanecem a fé, a esperança e o amor, estes três; mas o maior destes é o amor.",
      },
    ],
  },
  {
    book: "1co",
    chapter: 14,
    verses: [
      {
        number: 1,
        NVI: "Sigam o caminho do amor e busquem com dedicação os dons espirituais, principalmente o dom de profecia.",
        NAA: "Sigam o amor e procurem com zelo os dons espirituais, mas principalmente que profetizem.",
        NAC: "Tenham o amor como alvo principal e busquem intensamente os dons concedidos pelo Espírito, especialmente a profecia.",
        KJA: "Segui o amor e procurai com zelo os dons espirituais, mas principalmente o de profetizar.",
      },
      {
        number: 3,
        NVI: "Mas quem profetiza o faz para a edificação, encorajamento e consolação dos homens.",
        NAA: "Mas o que profetiza fala aos homens, edificando, exortando e consolando.",
        NAC: "Quem profetiza transmite palavras compreensíveis que fortalecem, animam e consolam a comunidade.",
        KJA: "Mas o que profetiza fala aos homens para edificação, exortação e consolação.",
      },
      {
        number: 4,
        NVI: "Quem fala em língua edifica a si mesmo, mas quem profetiza edifica a igreja.",
        NAA: "O que fala em outra língua a si mesmo se edifica, mas o que profetiza edifica a igreja.",
        NAC: "Quem ora em línguas fortalece a própria vida espiritual, ao passo que quem profetiza fortalece toda a igreja.",
        KJA: "O que fala língua estranha edifica-se a si mesmo, mas o que profetiza edifica a igreja.",
      },
      {
        number: 12,
        NVI: "Assim acontece com vocês. Visto que estão desejosos de ter dons espirituais, procurem crescer naqueles que trazem edificação para a igreja.",
        NAA: "Assim também vocês, visto que desejam dons espirituais, procurem progredir, para a edificação da igreja.",
        NAC: "Já que vocês anseiam pelos dons do Espírito, dediquem-se especialmente aos que fazem a igreja inteira crescer.",
        KJA: "Assim também vós, como desejais dons espirituais, procurai sobejar neles, para edificação da igreja.",
      },
      {
        number: 26,
        NVI: "Portanto, que diremos, irmãos? Quando vocês se reúnem, cada um de vocês tem um salmo, ou uma palavra de instrução, uma revelação, uma palavra em língua ou uma interpretação. Tudo seja feito para a edificação da igreja.",
        NAA: "Que fazer, pois, irmãos? Quando vocês se reúnem, um tem salmo, outro tem doutrina, este traz revelação, aquele traz outra língua, e ainda outro traz interpretação. Que tudo seja feito para edificação.",
        NAC: "Como proceder nos cultos, irmãos? Quando se juntam, um traz um cântico, outro um ensino, outro uma palavra revelada, língua ou interpretação; façam tudo visando o crescimento mútuo.",
        KJA: "Que fareis, pois, irmãos? Quando vos ajuntais, cada um de vós tem salmo, tem doutrina, tem revelação, tem língua, tem interpretação. Faça-se tudo para edificação.",
      },
    ],
  },
  {
    book: "ef",
    chapter: 2,
    verses: [
      {
        number: 1,
        NVI: "Vocês estavam mortos em suas transgressões e pecados,",
        NAA: "Ele deu vida a vocês, quando estavam mortos nas suas transgressões e pecados,",
        NAC: "Antes vocês estavam espiritualmente mortos por causa das suas falhas e pecados,",
        KJA: "E vos vivificou, estando vós mortos nos vossos delitos e pecados,",
      },
      {
        number: 4,
        NVI: "Todavia, Deus, que é rico em misericórdia, pelo grande amor com que nos amou,",
        NAA: "Mas Deus, sendo rico em misericórdia, por causa do grande amor com que nos amou,",
        NAC: "Entretanto, Deus, que transborda em compaixão, por causa do imenso amor com que nos abraçou,",
        KJA: "Mas Deus, que é riquíssimo em misericórdia, pelo seu muito amor com que nos amou,",
      },
      {
        number: 5,
        NVI: "deu-nos vida com Cristo quando ainda estávamos mortos em transgressões — pela graça vocês são salvos.",
        NAA: "e estando nós mortos em nossas transgressões, nos deu vida juntamente com Cristo — pela graça vocês são salvos —",
        NAC: "nos trouxe de volta à vida junto com Cristo, mesmo quando estávamos mortos pelos erros; é pela graça que vocês foram salvos.",
        KJA: "estando nós ainda mortos em nossas ofensas, nos vivificou juntamente com Cristo (pela graça sois salvos),",
      },
      {
        number: 8,
        NVI: "Pois vocês são salvos pela graça, por meio da fé, e isto não vem de vocês, é dom de Deus;",
        NAA: "Porque pela graça vocês são salvos, mediante a fé; e isto não vem de vocês; é dom de Deus;",
        NAC: "Pois a salvação vem da graça generosa de Deus, recebida pela fé; não é conquista humana, mas presente de Deus.",
        KJA: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.",
      },
      {
        number: 9,
        NVI: "não por obras, para que ninguém se glorie.",
        NAA: "não de obras, para que ninguém se glorie.",
        NAC: "Não resulta de mérito próprio ou boas ações, para que ninguém tenha do que se orgulhar.",
        KJA: "Não vem das obras, para que ninguém se glorie.",
      },
      {
        number: 10,
        NVI: "Porque somos criação de Deus realizada em Cristo Jesus para fazermos boas obras, as quais Deus preparou antes para nós as praticarmos.",
        NAA: "Pois somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus de antemão preparou para que andássemos nelas.",
        NAC: "Pois somos obra-prima de Deus, recriados em Cristo Jesus para praticar o bem que ele já planejou de antemão para o nosso caminho.",
        KJA: "Porque somos feitura sua, criados em Cristo Jesus para as boas obras, as quais Deus preparou para que andássemos nelas.",
      },
    ],
  },
  {
    book: "fp",
    chapter: 4,
    verses: [
      {
        number: 4,
        NVI: "Alegrem-se sempre no Senhor. Novamente direi: Alegrem-se!",
        NAA: "Alegrem-se sempre no Senhor; outra vez digo: alegrem-se!",
        NAC: "Vivam sempre alegres pela união com o Senhor! Repito: tenham alegria!",
        KJA: "Regozijai-vos sempre no Senhor; outra vez digo: regozijai-vos!",
      },
      {
        number: 6,
        NVI: "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus.",
        NAA: "Não fiquem preocupados com coisa alguma, mas, em tudo, sejam conhecidos diante de Deus os pedidos de vocês, pela oração e pela súplica, com ações de graças.",
        NAC: "Não se deixem dominar pela ansiedade por motivo algum; em qualquer situação, conversem com Deus em oração, apresentando seus pedidos com coração grato.",
        KJA: "Não estejais inquietos por coisa alguma; antes as vossas petições sejam em tudo conhecidas diante de Deus pela oração e súplica, com ação de graças.",
      },
      {
        number: 7,
        NVI: "E a paz de Deus, que excede todo o entendimento, guardará o coração e a mente de vocês em Cristo Jesus.",
        NAA: "E a paz de Deus, que ultrapassa todo entendimento, guardará o coração e os pensamentos de vocês em Cristo Jesus.",
        NAC: "Então a paz que vem de Deus, muito maior do que a razão humana consegue alcançar, protegerá os seus corações e pensamentos em Cristo Jesus.",
        KJA: "E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.",
      },
      {
        number: 8,
        NVI: "Finalmente, irmãos, tudo o que for verdadeiro, tudo o que for nobre, tudo o que for correto, tudo o que for puro, tudo o que for amável, tudo o que for de boa fama, se houver algo de excelente ou digno de louvor, pensem nessas coisas.",
        NAA: "Finalmente, irmãos, tudo o que é verdadeiro, tudo o que é respeitável, tudo o que é justo, tudo o que é puro, tudo o que é amável, tudo o que é de boa fama, se alguma virtude há e se algum louvor existe, seja isso o que ocupe o pensamento de vocês.",
        NAC: "Por fim, irmãos, mantenham a mente focada no que é verdadeiro, digno, correto, limpo, amável e admirável — em tudo o que tiver virtude e merecer louvor.",
        KJA: "Quanto ao mais, irmãos, tudo o que é verdadeiro, tudo o que é honesto, tudo o que é justo, tudo o que é puro, tudo o que é amável, tudo o que é de boa fama, se há alguma virtude, e se há algum louvor, nisso pensai.",
      },
      {
        number: 13,
        NVI: "Tudo posso naquele que me fortalece.",
        NAA: "Posso todas as coisas naquele que me fortalece.",
        NAC: "Consigo enfrentar qualquer circunstância porque Cristo me dá força interior.",
        KJA: "Posso todas as coisas em Cristo que me fortalece.",
      },
    ],
  },
  {
    book: "ap",
    chapter: 21,
    verses: [
      {
        number: 1,
        NVI: "Então vi novos céus e nova terra, pois o primeiro céu e a primeira terra tinham passado; e o mar já não existia.",
        NAA: "Vi novo céu e nova terra, pois o primeiro céu e a primeira terra passaram, e o mar já não existe.",
        NAC: "Então contemplei um novo céu e uma nova terra, pois o céu antigo e a terra anterior haviam desaparecido, e o mar não existia mais.",
        KJA: "E vi um novo céu e uma nova terra. Porque já o primeiro céu e a primeira terra passaram, e o mar já não existe.",
      },
      {
        number: 3,
        NVI: "Ouvi uma forte voz que vinha do trono e dizia: 'Agora o tabernáculo de Deus está com os homens, com os quais ele viverá. Eles serão os seus povos; o próprio Deus estará com eles e será o seu Deus.",
        NAA: "Então ouvi uma grande voz vinda do trono, dizendo: 'Eis o tabernáculo de Deus com os seres humanos. Deus habitará com eles. Eles serão povos de Deus, e Deus mesmo estará com eles e será o Deus deles.",
        NAC: "Ouvi uma voz poderosa saindo do trono que anunciava: 'Agora a morada de Deus está no meio da humanidade! Ele viverá com eles; eles serão o seu povo, e o próprio Deus estará presente entre eles.",
        KJA: "E ouvi uma grande voz do céu, que dizia: 'Eis aqui o tabernáculo de Deus com os homens, pois com eles habitará, e eles serão o seu povo, e o mesmo Deus estará com eles e será o seu Deus'.",
      },
      {
        number: 4,
        NVI: "Ele enxugará dos seus olhos toda lágrima. Não haverá mais morte, nem tristeza, nem choro, nem dor, pois a antiga ordem já passou'.",
        NAA: "E lhes enxugará dos olhos toda lágrima. E já não existirá mais morte, já não haverá luto, nem pranto, nem dor, porque as primeiras coisas passaram'.",
        NAC: "Ele secará cada lágrima dos seus olhos. Não existirá mais morte, tristeza, choro ou sofrimento, pois o mundo antigo ficou definitivamente para trás'.",
        KJA: "E Deus limpará de seus olhos toda lágrima; e não haverá mais morte, nem pranto, nem clamor, nem dor; porque já as primeiras coisas são passadas'.",
      },
      {
        number: 5,
        NVI: "Aquele que estava assentado no trono disse: 'Estou fazendo novas todas as coisas!' E acrescentou: 'Escreva isto, pois estas palavras são verdadeiras e dignas de confiança'.",
        NAA: "E aquele que está assentado no trono disse: 'Eis que faço novas todas as coisas'. E acrescentou: 'Escreva, porque estas palavras são fiéis e verdadeiras'.",
        NAC: "Aquele que ocupa o trono declarou: 'Veja! Eu estou renovando todas as coisas!' E me ordenou: 'Registre isto, pois estas palavras são fiéis e inteiramente verdadeiras'.",
        KJA: "E o que estava assentado sobre o trono disse: 'Eis que faço novas todas as coisas'. E disse-me: 'Escreve; porque estas palavras são verdadeiras e fiéis'.",
      },
    ],
  },
];

const passageMap = new Map<string, CuratedChapterEntry>(
  curatedChapters.map((entry) => [`${entry.book}:${entry.chapter}`, entry]),
);

export function getLocalPassage(
  version: BibleVersion,
  bookId: string,
  chapter: number,
): BiblePassage | null {
  const cleanBook = normalizeBookId(bookId);
  const entry = passageMap.get(`${cleanBook}:${chapter}`);
  if (!entry) return null;

  const bookMeta = getBibleBook(cleanBook);
  if (!bookMeta) return null;

  const verses: BibleVerse[] = entry.verses.map((v) => ({
    number: v.number,
    text: v[version],
  }));

  return {
    version,
    book: bookMeta.id,
    bookName: bookMeta.name,
    chapter,
    totalChapters: bookMeta.chapters,
    verses,
  };
}

export function getCuratedChapterKeys(): string[] {
  return curatedChapters.map((c) => `${c.book}:${c.chapter}`);
}
