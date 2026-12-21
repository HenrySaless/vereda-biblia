type Props = { className?: string; title?: string; road?: string; star?: string };

/** Marca Vereda: livro aberto com uma vereda (caminho) atravessando as páginas e a estrela acima. */
export function LogoMark({ className, title, road = "var(--bg)", star = "var(--color-gold)" }: Props) {
  return (
    <svg viewBox="0 0 64 46" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path
        className="vereda-star"
        d="M32 0 L33.9 5.6 L39.5 7.5 L33.9 9.4 L32 15 L30.1 9.4 L24.5 7.5 L30.1 5.6 Z"
        fill={star}
      />
      <path d="M3 19 C13 14.5 23 15.5 30.8 21 L30.8 44 C23 38.5 13 37.5 3 41.5 Z" fill="currentColor" />
      <path d="M61 19 C51 14.5 41 15.5 33.2 21 L33.2 44 C41 38.5 51 37.5 61 41.5 Z" fill="currentColor" />
      <path
        d="M9 39.5 C17 33 25 37.5 31 32 C37 26.5 45 29.5 55 23"
        fill="none"
        stroke={road}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Elemento gráfico oficial da prancha Vereda:
 * quatro arcos fluidos de páginas abertas (#9AAE9A) convergindo na lombada sob a estrela dourada (#C39A55).
 */
export function BrandArcSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 96" className={className} aria-hidden="true" fill="none">
      <path
        data-motif-star
        d="M210 4 L213.6 15.2 L224.8 18.8 L213.6 22.4 L210 33.6 L206.4 22.4 L195.2 18.8 L206.4 15.2 Z"
        fill="var(--color-gold)"
      />
      {[0, 1, 2, 3].map((i) => {
        const y = i * 9;
        return (
          <path
            key={i}
            data-motif-line
            d={`M ${18 + i * 6} ${40 + y * 0.72} C ${92} ${22 + y * 0.75}, ${158} ${30 + y * 0.85}, 210 ${60 + y} C ${262} ${30 + y * 0.85}, ${328} ${22 + y * 0.75}, ${402 - i * 6} ${40 + y * 0.72}`}
            stroke="var(--color-sage)"
            strokeWidth={i === 0 ? 2 : 1.5}
            strokeLinecap="round"
            opacity={1 - i * 0.14}
          />
        );
      })}
    </svg>
  );
}
