import type { Church, ChurchAudience, ChurchModel } from "../data/churches.ts";

export const CHURCHES_PER_PAGE = 5;
export const MAX_NEARBY_KM = 20;

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface ChurchWithDistance extends Church {
  distanceKm?: number;
}

export interface ChurchFilters {
  denomination?: string;
  audience?: ChurchAudience | "";
  model?: ChurchModel | "";
  celula?: "" | "Com célula" | "Sem célula";
  state?: string;
}

const EARTH_RADIUS_KM = 6371;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function haversineKm(a: Coordinates, b: Coordinates): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function sortChurchesByDistance(
  items: Church[],
  coords: Coordinates,
  maxDistanceKm: number | null = MAX_NEARBY_KM,
): Array<Church & { distanceKm: number }> {
  const withDistance = items
    .map((church) => ({
      ...church,
      distanceKm: Math.round(haversineKm(coords, { lat: church.lat, lng: church.lng }) * 10) / 10,
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);

  if (maxDistanceKm === null) {
    return withDistance;
  }
  return withDistance.filter((church) => church.distanceKm < maxDistanceKm);
}

export function filterChurches<T extends Church>(items: T[], filters: ChurchFilters): T[] {
  return items.filter((church) => {
    if (filters.denomination && church.denomination !== filters.denomination) return false;
    if (filters.audience && !church.audience.includes(filters.audience)) return false;
    if (filters.model && church.model !== filters.model) return false;
    if (filters.celula === "Com célula" && !church.hasCelula) return false;
    if (filters.celula === "Sem célula" && church.hasCelula) return false;
    if (filters.state && church.state !== filters.state) return false;
    return true;
  });
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

export function paginateChurches<T>(
  items: T[],
  requestedPage: number,
  pageSize = CHURCHES_PER_PAGE,
): PaginatedResult<T> {
  const safeSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const page = Math.min(Math.max(1, Math.floor(requestedPage || 1)), totalPages);
  const start = (page - 1) * safeSize;
  return {
    items: items.slice(start, start + safeSize),
    page,
    totalPages,
    totalItems,
  };
}
