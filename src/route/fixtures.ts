import { OFFLINE_ROUTE } from './offline';

/** Synthetic response in Google's shape, built from the offline route (tests only). */
export function syntheticResponse(count: number, extra: unknown[] = []) {
  const destinations = Array.from({ length: count }, (_, i) => {
    const base = OFFLINE_ROUTE[i % OFFLINE_ROUTE.length];
    return {
      id: `d${i}`,
      city: `${base.name} ${i}`,
      arrival: Date.UTC(2019, 11, 24, 10) + i * 60_000,
      location: { lat: base.lat + (i % 3) * 0.1, lng: base.lng + i * 0.01 },
      ignored: 'x',
    };
  });
  const village = destinations[0];
  const last = destinations[destinations.length - 1];
  return {
    destinations: [...destinations, ...extra, { ...village, arrival: last.arrival + 60_000 }],
  };
}
