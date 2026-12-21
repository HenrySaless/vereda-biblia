import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../../components/ui.tsx";
import { SITE } from "../../lib/site.ts";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Como o Vereda escolhe Bíblias, cursos, curiosidades e livros, e como o site se sustenta com links de afiliado.",
};

export default function SobrePage() {
  return (
    <>
      <PageHeader
        title="Sobre o Vereda"
        lede="Uma curadoria aberta, em português, para quem quer ler a Bíblia de graça e entender o contexto histórico, cultural e teológico por trás do texto."
      />

      <div className="mx-auto max-w-3xl space-y-12 px-5 pt-12 sm:px-8">
        <section>
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Por que este site existe</h2>
          <div className="prose-vereda mt-4">
            <p>
              Hoje existe material bíblico excelente e gratuito na internet — apps com dezenas de traduções, interlineares de universidades,
              cursos inteiros de seminários e explicações históricas sérias. O problema é que tudo isso fica espalhado e, muitas vezes, em inglês.
            </p>
            <p>
              Inspirado no trabalho do facul.dev para ciência da computação, o Vereda reúne essas fontes num só mapa: sem mensalidade, sem
              cadastro obrigatório e sem vender curso próprio.
            </p>
          </div>
        </section>

        <section className="border-t border-line pt-10">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Critérios de curadoria</h2>
          <ul className="mt-4 space-y-3 leading-relaxed text-foreground/90">
            <li>
              <strong className="font-semibold">Acesso gratuito real:</strong> nas páginas de{" "}
              <Link href="/biblias" className="underline decoration-gold underline-offset-4">
                Bíblias grátis
              </Link>{" "}
              e{" "}
              <Link href="/cursos" className="underline decoration-gold underline-offset-4">
                Cursos
              </Link>
              , entram apenas recursos que podem ser usados sem pagar. Quando existe certificado pago opcional, isso é avisado de forma clara.
            </li>
            <li>
              <strong className="font-semibold">Terreno comum cristão:</strong> priorizamos livros, autores e cursos respeitados pela maioria das
              denominações (evangélicas, históricas, católicas e ortodoxas). Onde há diferença real entre tradições, como os livros
              deuterocanônicos ou datas históricas, o texto aponta o debate com honestidade.
            </li>
            <li>
              <strong className="font-semibold">Grau de consenso explícito:</strong> cada curiosidade em{" "}
              <Link href="/por-que" className="underline decoration-gold underline-offset-4">
                Por quê?
              </Link>{" "}
              traz as passagens bíblicas citadas e indica se a explicação é consenso, amplamente aceita ou debatida entre estudiosos.
            </li>
          </ul>
        </section>

        <section className="border-t border-line pt-10">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Como o site se mantém (links de afiliado)</h2>
          <div className="prose-vereda mt-4">
            <p>
              O Vereda não tem anúncios invasivos, paywall nem cookies de rastreamento. A única forma de receita prevista são os links de
              afiliado da Amazon Brasil na página de{" "}
              <Link href="/livros" className="underline decoration-gold underline-offset-4">
                Livros recomendados
              </Link>
              .
            </p>
            <p>
              Todo link de afiliado é marcado tecnicamente como patrocinado e nunca altera o preço para quem compra. Nenhuma indicação é paga por
              editoras: um livro entra na lista apenas por ser um clássico ou referência amplamente reconhecida.
            </p>
          </div>
        </section>

        <section className="border-t border-line pt-10">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Código aberto e sugestões</h2>
          <p className="mt-4 leading-relaxed text-foreground/90">
            Viu um link quebrado, quer sugerir um curso gratuito ou corrigir uma referência histórica? O código e os dados do projeto são abertos
            no GitHub.
          </p>
          <a
            href={SITE.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-paper hover:opacity-90 dark:bg-gold dark:text-ink"
          >
            Abrir repositório no GitHub
          </a>
        </section>
      </div>
    </>
  );
}
