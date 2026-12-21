export function PageHeader({ title, lede, children }: { title: string; lede: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-surface/55">
      <div className="mx-auto max-w-7xl px-5 pb-11 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
        <h1 className="font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
        {children}
      </div>
    </div>
  );
}

export function ConsensusBadge({ level }: { level: "Consenso" | "Amplamente aceito" | "Debatido" }) {
  const styles = {
    Consenso: "border-sage/75 bg-sage/10 text-foreground/85",
    "Amplamente aceito": "border-gold/75 bg-gold/10 text-foreground/85",
    Debatido: "border-clay/75 bg-clay/10 text-clay",
  } as const;
  const dot = { Consenso: "bg-sage", "Amplamente aceito": "bg-gold", Debatido: "bg-clay" } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[level]}`}>
      <span className={`size-1.5 rounded-full ${dot[level]}`} aria-hidden />
      {level}
    </span>
  );
}

export function referenceUrl(ref: string): string {
  const clean = ref.replace(/^Exemplo:\s*/i, "").replace(/\s*\(.*\)$/, "").replace(/–/g, "-");
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(clean)}&version=NVI-PT`;
}
