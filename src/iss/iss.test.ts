import { describe, expect, it } from 'vitest';
import { OFFLINE_ROUTE } from '../route/offline';
import { buildIssTrack, closePass, issAt } from './iss';

const track = buildIssTrack(OFFLINE_ROUTE);

describe('fictional ISS', () => {
  it('is close at the second stop, about 890 km away', () => {
    const stop = OFFLINE_ROUTE[1];
    const result = closePass(stop, issAt(track, stop.arrival));
    expect(result.isClose).toBe(true);
    expect(Math.round(result.distance)).toBe(890);
  });

  it('is clear at the first and third stops', () => {
    for (const i of [0, 2]) {
      const stop = OFFLINE_ROUTE[i];
      expect(closePass(stop, issAt(track, stop.arrival)).isClose).toBe(false);
    }
  });

  it('uses the most recent track position between arrivals', () => {
    expect(issAt(track, OFFLINE_ROUTE[1].arrival + 1)).toBe(track[1]);
  });

  it('keeps the same rule for any route', () => {
    const southern = [
      { index: 0, name: 'a', lat: -40, lng: 10, arrival: 1 },
      { index: 1, name: 'b', lat: -30, lng: 20, arrival: 2 },
    ];
    const t = buildIssTrack(southern);
    expect(Math.round(closePass(southern[1], t[1]).distance)).toBe(890);
  });
});
