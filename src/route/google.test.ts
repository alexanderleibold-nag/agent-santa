import { describe, expect, it, vi } from 'vitest';
import { syntheticResponse } from './fixtures';
import { fetchGoogleRoute, parseGoogleRoute, sampleStops } from './google';

describe('parseGoogleRoute', () => {
  it('maps destinations, drops the return to the start and samples 12 stops', () => {
    const route = parseGoogleRoute(syntheticResponse(420));
    expect(route.total).toBe(420);
    expect(route.stops).toHaveLength(12);
    expect(route.stops[0].name).toBe("Santa's Village 0");
    expect(route.stops[11].name).toContain('419');
    expect(route.stops.map((s) => s.index)).toEqual([...Array(12).keys()]);
    expect(route.stops[0]).toEqual({
      index: 0,
      name: "Santa's Village 0",
      lat: 68,
      lng: 25.8,
      arrival: Date.UTC(2019, 11, 24, 10),
    });
  });

  it('skips invalid destinations', () => {
    const bad = [
      { city: '', arrival: 1, location: { lat: 1, lng: 1 } },
      { city: 'A', arrival: 'x', location: { lat: 1, lng: 1 } },
      { city: 'B', arrival: 1, location: { lat: 99, lng: 1 } },
      { city: 'C', arrival: 1, location: null },
      null,
    ];
    const route = parseGoogleRoute(syntheticResponse(5, bad));
    expect(route.total).toBe(5);
  });

  it('keeps all stops when there are 12 or fewer', () => {
    expect(parseGoogleRoute(syntheticResponse(4)).stops).toHaveLength(4);
  });

  it('rejects data without valid destinations', () => {
    expect(() => parseGoogleRoute({})).toThrow();
    expect(() => parseGoogleRoute({ destinations: [{}] })).toThrow();
  });
});

describe('sampleStops', () => {
  it('picks first, last and evenly spaced stops', () => {
    const items = Array.from({ length: 23 }, (_, i) => i);
    expect(sampleStops(items)).toEqual([0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]);
  });
});

describe('fetchGoogleRoute', () => {
  it('loads the route', async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify(syntheticResponse(30))));
    const route = await fetchGoogleRoute(fetchImpl as unknown as typeof fetch);
    expect(route.stops).toHaveLength(12);
  });

  it('fails on an HTTP error', async () => {
    const fetchImpl = vi.fn(async () => new Response('no', { status: 500 }));
    await expect(fetchGoogleRoute(fetchImpl as unknown as typeof fetch)).rejects.toThrow();
  });

  it('fails on invalid JSON', async () => {
    const fetchImpl = vi.fn(async () => new Response('not json'));
    await expect(fetchGoogleRoute(fetchImpl as unknown as typeof fetch)).rejects.toThrow();
  });

  it('fails after the timeout', async () => {
    const fetchImpl = vi.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
        }),
    );
    await expect(fetchGoogleRoute(fetchImpl as unknown as typeof fetch, 20)).rejects.toThrow('aborted');
  });
});
