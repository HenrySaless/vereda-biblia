"use client";

import { useMemo, useState } from "react";
import { facetOptions, filterItems, type Selection } from "../lib/filter.ts";

export interface FacetConfig<T> {
  key: string;
  label: string;
  accessor: (item: T) => string | string[];
  /** Ordem fixa opcional para as opções. */
  order?: readonly string[];
}

interface Props<T> {
  items: T[];
  facets: FacetConfig<T>[];
  itemLabel: [singular: string, plural: string];
  groupBy?: (item: T) => string;
  emptyText: string;
  renderItem: (item: T) => React.ReactNode;
  keyOf: (item: T) => string;
}

export function FilterableList<T>({ items, facets, itemLabel, groupBy, emptyText, renderItem, keyOf }: Props<T>) {
  const [selection, setSelection] = useState<Selection>({});

  const accessors = useMemo(
    () => Object.fromEntries(facets.map((f) => [f.key, f.accessor])),
    [facets],
  );

  const optionsByFacet = useMemo(
    () =>
      facets.map((f) => {
        const discovered = facetOptions(items, f.accessor);
        const options = f.order
          ? [...f.order.filter((v) => discovered.includes(v)), ...discovered.filter((v) => !f.order!.includes(v))]
          : discovered;
        return { ...f, options };
      }),
    [items, facets],
  );

  const filtered = useMemo(() => filterItems(items, selection, accessors), [items, selection, accessors]);

  const activeCount = useMemo(
    () => Object.values(selection).reduce((acc, arr) => acc + arr.length, 0),
    [selection],
  );

  function toggle(facetKey: string, value: string) {
    setSelection((prev) => {
      const current = prev[facetKey] ?? [];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [facetKey]: next };
    });
  }

  function clear() {
    setSelection({});
  }

  const grouped = useMemo(() => {
    if (!groupBy) return null;
    const map = new Map<string, T[]>();
    for (const item of filtered) {
      const g = groupBy(item);
      const list = map.get(g);
      if (list) list.push(item);
      else map.set(g, [item]);
    }
    return [...map.entries()];
  }, [filtered, groupBy]);

  const countText = `${filtered.length} ${filtered.length === 1 ? itemLabel[0] : itemLabel[1]}`;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[17.5rem_1fr] lg:items-start">
        <aside aria-label="Filtros" className="lg:sticky lg:top-20">
          <details open className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] lg:block">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span>Filtros</span>
              <span className="tabular-nums font-normal text-muted">{countText}</span>
            </summary>

            <div className="mt-5 space-y-6">
              {optionsByFacet.map((facet) => (
                <fieldset key={facet.key}>
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{facet.label}</legend>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {facet.options.map((opt) => {
                      const pressed = (selection[facet.key] ?? []).includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={pressed}
                          onClick={() => toggle(facet.key, opt)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-200 active:scale-[0.96] ${
                            pressed
                              ? "border-ink bg-ink text-paper shadow-[0_6px_16px_-8px_rgba(23,59,53,0.6)] dark:border-gold dark:bg-gold dark:text-ink"
                              : "border-line bg-background text-foreground/80 hover:border-gold/70 hover:text-foreground"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              {activeCount > 0 ? (
                <button
                  type="button"
                  onClick={clear}
                  className="w-full rounded-xl border border-line bg-background py-2.5 text-xs font-medium text-muted transition-[border-color,color,transform] duration-200 hover:border-gold hover:text-foreground active:scale-[0.98]"
                >
                  Limpar filtros ({activeCount})
                </button>
              ) : null}
            </div>
          </details>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between border-b border-line pb-3.5 text-sm text-muted">
            <p aria-live="polite" className="tabular-nums">
              Mostrando <strong className="font-semibold text-foreground">{countText}</strong>
              {activeCount > 0 ? ` de ${items.length}` : ""}
            </p>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={clear}
                className="underline decoration-gold underline-offset-4 transition-colors hover:text-foreground"
              >
                Limpar filtros
              </button>
            ) : null}
          </div>

          {filtered.length === 0 ? (
            <div className="animate-swap rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="font-serif text-xl">{emptyText}</p>
              <button
                type="button"
                onClick={clear}
                className="mt-5 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-paper transition-[opacity,transform] hover:opacity-90 active:scale-[0.97] dark:bg-gold dark:text-ink"
              >
                Limpar filtros
              </button>
            </div>
          ) : grouped ? (
            <div className="space-y-12">
              {grouped.map(([groupName, groupItems]) => (
                <section key={groupName}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{groupName}</h2>
                    <span className="tabular-nums text-xs text-muted">
                      {groupItems.length} {groupItems.length === 1 ? itemLabel[0] : itemLabel[1]}
                    </span>
                  </div>
                  <ul className="mt-4 divide-y divide-line border-t border-line">
                    {groupItems.map((item) => (
                      <li
                        key={keyOf(item)}
                        className="rounded-xl px-2 py-6 transition-colors duration-200 hover:bg-surface/65 sm:px-4"
                      >
                        {renderItem(item)}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-line border-t border-line">
              {filtered.map((item) => (
                <li
                  key={keyOf(item)}
                  className="rounded-xl px-2 py-6 transition-colors duration-200 hover:bg-surface/65 sm:px-4"
                >
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
