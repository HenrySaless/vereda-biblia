/**
 * Filtro por facetas: E entre facetas diferentes, OU entre valores da mesma faceta.
 * Uma faceta sem valores selecionados não restringe nada.
 */
export type Selection = Record<string, string[]>;
export type Accessor<T> = (item: T) => string | string[];

export function filterItems<T>(
  items: T[],
  selection: Selection,
  accessors: Record<string, Accessor<T>>,
): T[] {
  const active = Object.entries(selection).filter(([, values]) => values.length > 0);
  if (active.length === 0) return items;
  return items.filter((item) =>
    active.every(([facet, values]) => {
      const accessor = accessors[facet];
      if (!accessor) return true;
      const raw = accessor(item);
      const itemValues = Array.isArray(raw) ? raw : [raw];
      return values.some((v) => itemValues.includes(v));
    }),
  );
}

export function facetOptions<T>(items: T[], accessor: Accessor<T>): string[] {
  const set = new Set<string>();
  for (const item of items) {
    const raw = accessor(item);
    for (const v of Array.isArray(raw) ? raw : [raw]) set.add(v);
  }
  return [...set];
}
