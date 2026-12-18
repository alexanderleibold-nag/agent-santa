import { describe, expect, it } from 'vitest';
import { distanceKm, project } from './geo';

describe('geo', () => {
  it('measures 8 degrees of latitude as about 890 km', () => {
    expect(Math.round(distanceKm({ lat: 0, lng: 0 }, { lat: 8, lng: 0 }))).toBe(890);
  });

  it('measures antipodes as half the circumference', () => {
    expect(Math.round(distanceKm({ lat: 10, lng: 20 }, { lat: -10, lng: -160 }))).toBe(20015);
  });

  it('projects lng/lat into the 360 x 180 box', () => {
    expect(project({ lat: 90, lng: -180 })).toEqual({ x: 0, y: 0 });
    expect(project({ lat: -90, lng: 180 })).toEqual({ x: 360, y: 180 });
  });
});
