"use client";

import { useState } from "react";
import type { DonationConfig } from "../lib/donations.ts";

export function SupportClient({ config }: { config: DonationConfig }) {
  const [copiedField, setCopiedField] = useState<"payload" | "key" | null>(null);

  async function copyText(text: string, field: "payload" | "key") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2600);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Card 1: Pix */}
        <article className="spotlight-card flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-sage/75 bg-sage/15 px-2.5 py-0.5 text-xs font-semibold text-foreground">
                Brasil · Instantâneo
              </span>
              <span className="text-xs text-muted">Sem taxas</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight">Pix</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Apoio direto em reais via Pix Copia e Cola ou chave registrada para manter infraestrutura, domínio e
              pesquisa de conteúdo gratuito.
            </p>

            {config.pix.enabled ? (
              <div className="mt-5 space-y-4">
                <div className="flex justify-center rounded-xl border border-line bg-paper p-4">
                  <svg
                    viewBox={`0 0 ${config.pix.qrMatrix.length} ${config.pix.qrMatrix.length}`}
                    className="size-40 text-ink"
                    role="img"
                    aria-label="Código visual Pix para apoio ao projeto Vereda"
                  >
                    <rect
                      x="0"
                      y="0"
                      width={config.pix.qrMatrix.length}
                      height={config.pix.qrMatrix.length}
                      fill="#f6f2e9"
                    />
                    {config.pix.qrMatrix.map((row, r) =>
                      row.map((cell, c) =>
                        cell ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="currentColor" /> : null,
                      ),
                    )}
                  </svg>
                </div>

                <div className="rounded-xl border border-line bg-background p-3 text-xs">
                  <p className="font-semibold text-foreground">{config.pix.receiverName}</p>
                  <p className="mt-0.5 text-muted">
                    {config.pix.city} · Chave: <span className="font-mono">{config.pix.pixKey}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-line bg-background/70 p-4 text-xs leading-relaxed text-muted">
                Chave Pix ainda não configurada neste ambiente (<code className="font-mono">PIX_KEY</code>). Quando
                definida via variável de ambiente, o código Copia e Cola e o QR são gerados automaticamente.
              </div>
            )}
          </div>

          {config.pix.enabled ? (
            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => copyText(config.pix.payload, "payload")}
                className="w-full rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
              >
                {copiedField === "payload" ? "Pix Copia e Cola copiado!" : "Copiar Pix Copia e Cola"}
              </button>
              <button
                type="button"
                onClick={() => copyText(config.pix.pixKey, "key")}
                className="w-full rounded-full border border-line bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold"
              >
                {copiedField === "key" ? "Chave Pix copiada!" : "Copiar chave Pix"}
              </button>
            </div>
          ) : null}
        </article>

        {/* Card 2: PayPal */}
        <article className="spotlight-card flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-gold/75 bg-gold/10 px-2.5 py-0.5 text-xs font-semibold text-foreground">
                Internacional &amp; Brasil
              </span>
              <span className="text-xs text-muted">Cartão ou saldo</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight">PayPal</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Ideal para contribuições pontuais ou internacionais com proteção de conta PayPal ou cartão de crédito.
            </p>

            {!config.paypal.enabled ? (
              <div className="mt-5 rounded-xl border border-dashed border-line bg-background/70 p-4 text-xs leading-relaxed text-muted">
                Link PayPal ainda não configurado neste ambiente (<code className="font-mono">PAYPAL_ME_URL</code>).
                Defina uma URL <code className="font-mono">https://</code> nas variáveis de ambiente para ativar o
                botão de apoio.
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-line bg-background p-4 text-xs leading-relaxed text-muted">
                Você será redirecionado para a página oficial segura do PayPal para escolher o valor da contribuição.
              </div>
            )}
          </div>

          <div className="mt-6">
            {config.paypal.enabled ? (
              <a
                href={config.paypal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
              >
                <span>Apoiar via PayPal</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex w-full items-center justify-center rounded-full border border-line bg-background px-4 py-2.5 text-xs font-medium text-muted"
              >
                PayPal aguardando configuração
              </span>
            )}
          </div>
        </article>

        {/* Card 3: Stripe */}
        <article className="spotlight-card flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-clay/75 bg-clay/10 px-2.5 py-0.5 text-xs font-semibold text-foreground">
                Cartão / Apple &amp; Google Pay
              </span>
              <span className="text-xs text-muted">Recorrente ou único</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight">Stripe</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Checkout criptografado via Stripe Payment Link para apoiar o projeto de forma única ou mensal com cartão.
            </p>

            {!config.stripe.enabled ? (
              <div className="mt-5 rounded-xl border border-dashed border-line bg-background/70 p-4 text-xs leading-relaxed text-muted">
                Payment Link do Stripe ainda não configurado neste ambiente (
                <code className="font-mono">STRIPE_DONATION_URL</code>). Configure uma URL{" "}
                <code className="font-mono">https://</code> para habilitar o checkout seguro.
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-line bg-background p-4 text-xs leading-relaxed text-muted">
                Pagamento processado diretamente pelo ambiente hospedado do Stripe; o Vereda não armazena dados de
                cartão.
              </div>
            )}
          </div>

          <div className="mt-6">
            {config.stripe.enabled ? (
              <a
                href={config.stripe.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
              >
                <span>Apoiar via Stripe</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex w-full items-center justify-center rounded-full border border-line bg-background px-4 py-2.5 text-xs font-medium text-muted"
              >
                Stripe aguardando configuração
              </span>
            )}
          </div>
        </article>
      </div>

      {/* Nota de transparência */}
      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold">Compromisso de gratuidade e transparência</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Todo o conteúdo do <strong className="text-foreground">Vereda — Bíblia em contexto</strong> (leitor bíblico,
          vídeos, devocionais, trilha de cursos, grandes pregações, comunidade de debates e busca de igrejas) é{" "}
          <strong className="text-foreground">100% gratuito e sem paywall</strong>. As doações via Pix, PayPal ou
          Stripe cobrem exclusivamente hospedagem, banco de dados e curadoria contínua.
        </p>
      </section>
    </div>
  );
}
