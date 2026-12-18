import type { Stop } from '../route/types';

/** Most recent stop reached at the demo time; the start before the first arrival. */
export function positionAt(stops: Stop[], time: number): Stop {
  let current = stops[0];
  for (const stop of stops) {
    if (stop.arrival <= time) current = stop;
    else break;
  }
  return current;
}

/** Arrival time of the stop before the one reached at the demo time, or null at the start. */
export function previousArrival(stops: Stop[], time: number): number | null {
  let prev: Stop | null = null;
  for (const stop of stops) {
    if (stop.arrival < time) prev = stop;
    else break;
  }
  return prev ? prev.arrival : null;
}

/** Arrival time of the next stop after the demo time, or null at the end. */
export function nextArrival(stops: Stop[], time: number): number | null {
  const next = stops.find((s) => s.arrival > time);
  return next ? next.arrival : null;
}
