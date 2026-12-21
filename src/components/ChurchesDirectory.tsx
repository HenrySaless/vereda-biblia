"use client";

import { useEffect, useMemo, useState } from "react";
import {
  cityPresets,
  type Church,
  type ChurchAudience,
  type ChurchModel,
} from "../data/churches.ts";
import {
  CHURCHES_PER_PAGE,
  MAX_NEARBY_KM,
  filterChurches,
  paginateChurches,
  sortChurchesByDistance,
  type ChurchWithDistance,
  type Coordinates,
} from "../lib/churches.ts";

const AUDIENCE_OPTIONS: ChurchAudience[] = [
  "Ênfase em jovens",
  "Perfil moderno",
  "Perfil tradicional",
  "Famílias",
];

const MODEL_OPTIONS: ChurchModel[] = [
  "Igreja em células",
  "Igreja contemporânea",
  "Igreja tradicional / litúrgica",
  "Campus / multissede",
];

export function ChurchesDirectory({ items }: { items: Church[] }) {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [locationLabel, setLocationLabel] = useState<string>("");
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "granted" | "error">("idle");
  const [geoMessage, setGeoMessage] = useState<string>("");

  const [denomination, setDenomination] = useState<string>("");
  const [audience, setAudience] = useState<ChurchAudience | "">("");
  const [model, setModel] = useState<ChurchModel | "">("");
  const [celula, setCelula] = useState<"" | "Com célula" | "Sem célula">("");
  const [stateFilter, setStateFilter] = useState<string>("");
  const [selectedPreset, setSelectedPreset] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [nearbyItems, setNearbyItems] = useState<ChurchWithDistance[] | null>(null);
  const [nearbyProvider, setNearbyProvider] = useState<"google" | "osm" | "curated" | null>(null);
  const [nearbyLoading, setNearbyLoading] = useState(false);

  useEffect(() => {
    if (!coords) {
      setNearbyItems(null);
      setNearbyProvider(null);
      setNearbyLoading(false);
      return;
    }

    const controller = new AbortController();
    setNearbyLoading(true);

    fetch(
      `/api/churches/nearby?lat=${encodeURIComponent(String(coords.lat))}&lng=${encodeURIComponent(String(coords.lng))}&radiusKm=${MAX_NEARBY_KM}`,
      { signal: controller.signal },
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: ChurchWithDistance[]; provider?: "google" | "osm" | "curated" } | null) => {
        if (controller.signal.aborted) return;
        if (data && Array.isArray(data.items)) {
          setNearbyItems(data.items);
          setNearbyProvider(data.provider ?? "curated");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setNearbyItems(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setNearbyLoading(false);
        }
      });

    return () => controller.abort();
  }, [coords]);

  const activeSource: ChurchWithDistance[] = useMemo(() => {
    if (coords) {
      if (nearbyItems) return nearbyItems;
      return sortChurchesByDistance(items, coords, MAX_NEARBY_KM);
    }
    return items;
  }, [items, coords, nearbyItems]);

  const denominations = useMemo(
    () => [...new Set(activeSource.map((c) => c.denomination))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [activeSource],
  );
  const states = useMemo(
    () => [...new Set(activeSource.map((c) => c.state).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [activeSource],
  );

  function requestGeolocation() {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeoStatus("error");
      setGeoMessage("Seu navegador não suporta geolocalização. Escolha uma capital abaixo para ordenar por proximidade.");
      return;
    }

    setGeoStatus("loading");
    setGeoMessage("Solicitando permissão de localização...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setSelectedPreset("");
        setLocationLabel("Sua localização atual");
        setGeoStatus("granted");
        setGeoMessage(
          `Localização ativada: exibindo igrejas a menos de ${MAX_NEARBY_KM} km de você (da mais perto para a mais longe).`,
        );
        setPage(1);
      },
      () => {
        setGeoStatus("error");
        setGeoMessage("Não foi possível obter sua localização automática. Selecione uma cidade manualmente ao lado.");
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
  }

  function handlePresetChange(label: string) {
    setSelectedPreset(label);
    setPage(1);
    if (!label) {
      setCoords(null);
      setLocationLabel("");
      return;
    }
    const preset = cityPresets.find((c) => c.label === label);
    if (preset) {
      setCoords({ lat: preset.lat, lng: preset.lng });
      setLocationLabel(preset.label);
      setGeoStatus("granted");
      setGeoMessage(
        `Exibindo igrejas a menos de ${MAX_NEARBY_KM} km de ${preset.label} (da mais perto para a mais longe).`,
      );
    }
  }

  function clearAllFilters() {
    setDenomination("");
    setAudience("");
    setModel("");
    setCelula("");
    setStateFilter("");
    setPage(1);
  }

  const ordered: ChurchWithDistance[] = activeSource;

  const filtered = useMemo(
    () =>
      filterChurches(ordered, {
        denomination,
        audience,
        model,
        celula,
        state: stateFilter,
      }),
    [ordered, denomination, audience, model, celula, stateFilter],
  );

  const paginated = useMemo(
    () => paginateChurches(filtered, page, CHURCHES_PER_PAGE),
    [filtered, page],
  );

  const hasActiveFilters = Boolean(denomination || audience || model || celula || stateFilter);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      {/* Barra de geolocalização e cidade de referência */}
      <section
        aria-label="Localização e proximidade"
        className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold">Encontre igrejas perto de você</h2>
            <p className="mt-1 text-sm text-muted">
              Ideal para novos convertidos, pessoas sem igreja ou viajantes em cidades onde não há sua denominação.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={requestGeolocation}
              disabled={geoStatus === "loading"}
              className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition-opacity hover:opacity-90 disabled:opacity-60 dark:bg-gold dark:text-ink"
            >
              {geoStatus === "loading" ? "Localizando..." : "Usar minha localização"}
            </button>
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="sr-only">Ou escolher cidade de referência</span>
              <select
                aria-label="Escolher cidade de referência"
                value={selectedPreset}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="rounded-full border border-line bg-background px-3.5 py-2 text-xs font-medium text-foreground"
              >
                <option value="">Ou escolha uma cidade...</option>
                {cityPresets.map((city) => (
                  <option key={city.label} value={city.label}>
                    {city.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {geoMessage || nearbyLoading ? (
          <p aria-live="polite" className="mt-3 text-xs font-medium text-accent">
            {nearbyLoading
              ? `Buscando igrejas reais a menos de ${MAX_NEARBY_KM} km no mapa...`
              : `${geoMessage}${
                  nearbyProvider === "google"
                    ? " (Google Maps + Curadoria Vereda)"
                    : nearbyProvider === "osm"
                      ? " (Mapa ao vivo OpenStreetMap + Curadoria Vereda)"
                      : ""
                }`}
          </p>
        ) : null}
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start">
        {/* Filtros */}
        <aside aria-label="Filtros de igrejas" className="lg:sticky lg:top-20">
          <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Filtrar igrejas</h2>
              <span className="tabular-nums text-xs text-muted">{filtered.length} opções</span>
            </div>

            <label className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Denominação
              </span>
              <select
                value={denomination}
                onChange={(e) => {
                  setDenomination(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground"
              >
                <option value="">Todas as denominações</option>
                {denominations.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            <fieldset>
              <legend className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Público-alvo
              </legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {AUDIENCE_OPTIONS.map((opt) => {
                  const pressed = audience === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setAudience(pressed ? "" : opt);
                        setPage(1);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        pressed
                          ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                          : "border-line bg-background text-foreground/85 hover:border-gold"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Modelo de igreja
              </span>
              <select
                value={model}
                onChange={(e) => {
                  setModel(e.target.value as ChurchModel | "");
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground"
              >
                <option value="">Todos os modelos</option>
                {MODEL_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <fieldset>
              <legend className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Presença de célula
              </legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(["", "Com célula", "Sem célula"] as const).map((opt) => {
                  const pressed = celula === opt;
                  return (
                    <button
                      key={opt || "todas"}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setCelula(opt);
                        setPage(1);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        pressed
                          ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                          : "border-line bg-background text-foreground/85 hover:border-gold"
                      }`}
                    >
                      {opt || "Todas"}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Estado (UF)
              </span>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground"
              >
                <option value="">Todos os estados</option>
                {states.map((uf) => (
                  <option key={uf} value={uf}>
                    {uf}
                  </option>
                ))}
              </select>
            </label>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearAllFilters}
                className="w-full rounded-xl border border-line bg-background py-2 text-xs font-medium text-muted transition-colors hover:border-gold hover:text-foreground"
              >
                Limpar filtros
              </button>
            ) : null}
          </div>
        </aside>

        {/* Lista paginada (5 por página) */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-sm text-muted">
            <p aria-live="polite" className="tabular-nums">
              Exibindo <strong className="font-semibold text-foreground">{paginated.items.length}</strong> de{" "}
              <strong className="font-semibold text-foreground">{paginated.totalItems}</strong>{" "}
              {paginated.totalItems === 1 ? "igreja" : "igrejas"}
              {locationLabel ? ` · menos de ${MAX_NEARBY_KM} km de ${locationLabel}` : ""}
            </p>
            <span className="tabular-nums text-xs">
              Página {paginated.page} de {paginated.totalPages}
            </span>
          </div>

          {paginated.items.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-8 text-center">
              <p className="font-serif text-xl">
                {coords
                  ? `Nenhuma igreja cadastrada a menos de ${MAX_NEARBY_KM} km de ${locationLabel || "sua localização"} com esses filtros.`
                  : "Nenhuma igreja encontrada com essa combinação de filtros."}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-paper dark:bg-gold dark:text-ink"
                  >
                    Limpar filtros
                  </button>
                ) : null}
                {coords ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCoords(null);
                      setLocationLabel("");
                      setSelectedPreset("");
                      setGeoStatus("idle");
                      setGeoMessage("");
                      setPage(1);
                    }}
                    className="rounded-full border border-line bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-gold"
                  >
                    Ver todas as cidades
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {paginated.items.map((church) => (
                <li
                  key={church.id}
                  id={church.id}
                  className="scroll-mt-24 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
                        {church.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {[church.neighborhood, church.city && church.state ? `${church.city} (${church.state})` : church.city || church.state]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {typeof church.distanceKm === "number" ? (
                        <span className="tabular-nums rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 font-semibold text-foreground">
                          ~{church.distanceKm.toLocaleString("pt-BR")} km
                        </span>
                      ) : null}
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-semibold ${
                          church.hasCelula
                            ? "border-sage/75 bg-sage/15 text-foreground"
                            : "border-line bg-background text-muted"
                        }`}
                      >
                        {church.hasCelula ? "Possui célula" : "Sem célula"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                    <span className="rounded-full border border-gold/65 bg-gold/10 px-2.5 py-0.5 font-medium text-foreground">
                      {church.denomination}
                    </span>
                    <span className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">
                      {church.model}
                    </span>
                    {church.audience.map((aud) => (
                      <span key={aud} className="rounded-full border border-line bg-background px-2.5 py-0.5 text-muted">
                        {aud}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/90">{church.description}</p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-line bg-background p-3.5">
                      <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Horários dos cultos
                      </h4>
                      <ul className="mt-2 space-y-1 text-xs text-foreground/90">
                        {church.services.map((s) => (
                          <li key={`${s.day}-${s.time}`}>
                            <strong className="font-semibold">{s.day}:</strong> {s.time}
                            {s.label ? ` — ${s.label}` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {church.weeklyInstagramSchedule ? (
                      <div className="rounded-xl border border-line bg-background p-3.5">
                        <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Programação semanal no Instagram
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-foreground/85">
                          {church.weeklyInstagramSchedule}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <a
                      href={
                        church.mapsUrl ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${church.name} ${church.lat},${church.lng}`)}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/75 bg-gold/10 px-3.5 py-1.5 font-semibold text-foreground transition-colors hover:bg-gold hover:text-ink"
                    >
                      Ver no Google Maps ↗
                    </a>
                    {church.instagramUrl ? (
                      <a
                        href={church.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3.5 py-1.5 font-medium text-foreground transition-colors hover:border-gold"
                      >
                        Instagram
                      </a>
                    ) : null}
                    {church.youtubeUrl ? (
                      <a
                        href={church.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3.5 py-1.5 font-medium text-foreground transition-colors hover:border-gold"
                      >
                        YouTube
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Paginação */}
          {paginated.totalPages > 1 ? (
            <nav
              aria-label="Paginação de igrejas"
              className="mt-6 flex items-center justify-between border-t border-line pt-4"
            >
              <button
                type="button"
                disabled={paginated.page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold disabled:opacity-45"
              >
                Anterior
              </button>
              <span className="tabular-nums text-xs text-muted">
                Página {paginated.page} de {paginated.totalPages}
              </span>
              <button
                type="button"
                disabled={paginated.page >= paginated.totalPages}
                onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
                className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold disabled:opacity-45"
              >
                Próxima
              </button>
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
