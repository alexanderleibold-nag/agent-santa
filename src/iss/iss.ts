import { distanceKm } from '../geo/geo';
import type { LatLng } from '../geo/geo';
import type { Stop } from '../route/types';

export const CLOSE_PASS_KM = 1000;
export const ISS_LABEL = 'ISS (fictional demo)';

export interface IssPoint extends LatLng {
  time: number;
}

/**
 * Fictional ISS track built around the route: at the second stop the ISS is
 * 8 degrees of latitude nearer the equator, everywhere else it is on the
 * opposite side of the Earth.
 */
export function buildIssTrack(stops: Stop[]): IssPoint[] {
  return stops.map((stop, i) => {
    if (i === 1) {
      const lat = stop.lat > 0 ? stop.lat - 8 : stop.lat + 8;
      return { time: stop.arrival, lat, lng: stop.lng };
    }
    const lng = stop.lng > 0 ? stop.lng - 180 : stop.lng + 180;
    return { time: stop.arrival, lat: -stop.lat, lng };
  });
}

/** Most recent track position at the demo time. */
export function issAt(track: IssPoint[], time: number): IssPoint {
  let current = track[0];
  for (const p of track) {
    if (p.time <= time) current = p;
    else break;
  }
  return current;
}

export interface ClosePass {
  distance: number;
  isClose: boolean;
}

export function closePass(santa: LatLng, iss: LatLng): ClosePass {
  const distance = distanceKm(santa, iss);
  return { distance, isClose: distance <= CLOSE_PASS_KM };
}
