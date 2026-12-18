import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import land from 'world-atlas/land-110m.json';
import type { LatLng } from '../geo/geo';
import { project } from '../geo/geo';
import type { Stop } from '../route/types';

type Ring = number[][];

function ringPath(ring: Ring, offset = 0): string {
  return (
    ring
      .map(([lng, lat], i) => {
        const { x, y } = project({ lat, lng: lng + offset });
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join('') + 'Z'
  );
}

/** Makes longitudes continuous across the antimeridian; reports whether any jump was fixed. */
function unwrap(ring: Ring): { ring: Ring; wrapped: boolean } {
  let shift = 0;
  let wrapped = false;
  const out = ring.map(([lng, lat], i) => {
    if (i > 0) {
      const jump = lng - ring[i - 1][0];
      if (jump > 180) shift -= 360;
      else if (jump < -180) shift += 360;
    }
    if (shift !== 0) wrapped = true;
    return [lng + shift, lat];
  });
  return { ring: out, wrapped };
}

function buildLandPath(): string {
  const topology = land as unknown as Topology;
  const collection = feature(topology, topology.objects.land);
  const features = 'features' in collection ? collection.features : [collection];
  const rings: Ring[] = [];
  for (const f of features) {
    const g = f.geometry;
    if (g.type === 'Polygon') rings.push(...g.coordinates);
    else if (g.type === 'MultiPolygon') for (const poly of g.coordinates) rings.push(...poly);
  }
  return rings
    .map((raw) => {
      const { ring, wrapped } = unwrap(raw);
      return wrapped
        ? [-360, 0, 360].map((o) => ringPath(ring, o)).join('')
        : ringPath(ring);
    })
    .join('');
}

const LAND_PATH = buildLandPath();

export interface MapMarker extends LatLng {
  label: string;
}

interface WorldMapProps {
  stops?: Stop[];
  /** Santa's current position; at most one marker is drawn. */
  santa?: Stop;
  iss?: MapMarker;
}

export function WorldMap({ stops = [], santa, iss }: WorldMapProps) {
  const last = stops.length - 1;
  const santaPoint = santa && project(santa);
  const issPoint = iss && project(iss);
  const reached = santa ? stops.filter((s) => s.arrival <= santa.arrival) : [];
  const trail = reached.slice(1).map((s, i) => {
    const a = project(reached[i]);
    const b = project(s);
    // take the short way round the date line
    if (b.x - a.x > 180) b.x -= 360;
    else if (b.x - a.x < -180) b.x += 360;
    return { a, b };
  });
  return (
    <svg
      className="world-map"
      viewBox="0 0 360 180"
      role="group"
      aria-label="World map"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect className="map-ocean" width="360" height="180" />
      <path className="map-land" d={LAND_PATH} />
      {trail.map((seg, i) => (
        <g key={`trail-${i}`} className="trail">
          {[-360, 0, 360].map((o) => (
            <line
              key={o}
              x1={seg.a.x + o}
              y1={seg.a.y}
              x2={seg.b.x + o}
              y2={seg.b.y}
              data-testid="trail-segment"
            />
          ))}
        </g>
      ))}
      {stops.map((stop, i) => {
        const { x, y } = project(stop);
        const kind = i === 0 ? 'start' : i === last ? 'end' : 'stop';
        return (
          <circle
            key={stop.index}
            className={`marker marker-${kind}`}
            data-testid={`marker-${kind}`}
            cx={x}
            cy={y}
            r={kind === 'stop' ? 1.6 : 2.4}
          >
            <title>{stop.name}</title>
          </circle>
        );
      })}
      {issPoint && iss && (
        <g role="img" aria-label={iss.label} className="marker-iss">
          <g transform={`translate(${issPoint.x} ${issPoint.y}) rotate(-35)`}>
            <rect className="iss-panel" x="-5.2" y="-1.1" width="3.6" height="2.2" />
            <rect className="iss-panel" x="1.6" y="-1.1" width="3.6" height="2.2" />
            <line x1="-1.6" y1="0" x2="1.6" y2="0" />
            <rect className="iss-body" x="-1.6" y="-1.4" width="3.2" height="2.8" rx="0.6" />
          </g>
        </g>
      )}
      {santaPoint && santa && (
        <g role="img" aria-label={`Santa at ${santa.name}`} className="marker-santa">
          <circle className="pulse" cx={santaPoint.x} cy={santaPoint.y} r="4.2" />
          <circle cx={santaPoint.x} cy={santaPoint.y} r="4.2" />
          <text
            x={santaPoint.x}
            y={santaPoint.y - 6.5}
            textAnchor={santaPoint.x > 300 ? 'end' : santaPoint.x < 60 ? 'start' : 'middle'}
          >
            {santa.name}
          </text>
        </g>
      )}
    </svg>
  );
}
