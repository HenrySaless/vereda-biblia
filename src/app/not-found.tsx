import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-2 font-serif text-5xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="mt-4 text-muted">O endereço que você abriu não existe ou mudou de lugar.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:opacity-90 dark:bg-gold dark:text-ink"
      >
        Voltar ao início
      </Link>
    </div>
  );
}
