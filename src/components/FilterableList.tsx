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
      <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:items-start">
        <aside aria-label="Filtros" className="lg:sticky lg:top-6">
          <details open className="rounded-2xl border border-line bg-surface p-5 lg:block">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span>Filtros</span>
              <span className="font-normal text-muted">{countText}</span>
            </summary>

            <div className="mt-5 space-y-6">
              {optionsByFacet.map((facet) => (
                <fieldset key={facet.key}>
                  <legend className="text-xs font-semibold uppercase tracking-wider text-muted">{facet.label}</legend>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {facet.options.map((opt) => {
                      const pressed = (selection[facet.key] ?? []).includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={pressed}
                          onClick={() => toggle(facet.key, opt)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            pressed
                              ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                              : "border-line bg-background text-foreground/80 hover:border-foreground/35 hover:text-foreground"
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
                  className="w-full rounded-lg border border-line py-2 text-xs font-medium text-muted hover:border-foreground/35 hover:text-foreground"
                >
                  Limpar filtros ({activeCount})
                </button>
              ) : null}
            </div>
          </details>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between border-b border-line pb-3 text-sm text-muted">
            <p aria-live="polite">
              Mostrando <strong className="font-semibold text-foreground">{countText}</strong>
              {activeCount > 0 ? ` de ${items.length}` : ""}
            </p>
            {activeCount > 0 ? (
              <button type="button" onClick={clear} className="underline decoration-gold underline-offset-4 hover:text-foreground">
                Limpar filtros
              </button>
            ) : null}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="font-serif text-xl">{emptyText}</p>
              <button
                type="button"
                onClick={clear}
                className="mt-4 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-gold dark:text-ink"
              >
                Limpar filtros
              </button>
            </div>
          ) : grouped ? (
            <div className="space-y-12">
              {grouped.map(([groupName, groupItems]) => (
                <section key={groupName}>
                  <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{groupName}</h2>
                  <ul className="mt-4 divide-y divide-line border-t border-line">
                    {groupItems.map((item) => (
                      <li key={keyOf(item)} className="py-6">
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
                <li key={keyOf(item)} className="py-6">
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
