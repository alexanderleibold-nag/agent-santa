import type { Stop } from './types';

export const GOOGLE_ROUTE_URL =
  'https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b';
export const SAMPLE_SIZE = 12;
export const TIMEOUT_MS = 5000;

export interface GoogleRoute {
  stops: Stop[];
  /** Number of valid stops in the full route, before sampling. */
  total: number;
}

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Reads valid destinations, drops the return to the start and returns them in arrival order. */
export function parseDestinations(data: unknown): Omit<Stop, 'index'>[] {
  const list = (data as { destinations?: unknown } | null)?.destinations;
  if (!Array.isArray(list)) throw new Error('Invalid route data');
  const valid: Omit<Stop, 'index'>[] = [];
  for (const d of list) {
    const loc = d?.location;
    if (
      typeof d?.city !== 'string' ||
      d.city.trim() === '' ||
      !isNum(d.arrival) ||
      !isNum(loc?.lat) ||
      !isNum(loc?.lng) ||
      Math.abs(loc.lat) > 90 ||
      Math.abs(loc.lng) > 180
    ) {
      continue;
    }
    valid.push({ name: d.city, lat: loc.lat, lng: loc.lng, arrival: d.arrival });
  }
  valid.sort((a, b) => a.arrival - b.arrival);
  if (valid.length === 0) throw new Error('No valid stops');
  const first = valid[0];
  const last = valid[valid.length - 1];
  if (valid.length > 1 && first.lat === last.lat && first.lng === last.lng) valid.pop();
  return valid;
}

/** First, last and evenly spaced stops in between. */
export function sampleStops<T>(items: T[], size = SAMPLE_SIZE): T[] {
  if (items.length <= size) return items;
  const picked = new Set<number>();
  for (let i = 0; i < size; i++) picked.add(Math.round((i * (items.length - 1)) / (size - 1)));
  return [...picked].map((i) => items[i]);
}

export function parseGoogleRoute(data: unknown): GoogleRoute {
  const valid = parseDestinations(data);
  const stops = sampleStops(valid).map((s, index) => ({ ...s, index }));
  return { stops, total: valid.length };
}

export async function fetchGoogleRoute(
  fetchImpl: typeof fetch = (...args) => fetch(...args),
  timeoutMs = TIMEOUT_MS,
): Promise<GoogleRoute> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(GOOGLE_ROUTE_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parseGoogleRoute(await response.json());
  } finally {
    clearTimeout(timer);
  }
}
