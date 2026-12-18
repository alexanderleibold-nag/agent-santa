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
  /** Positions the ISS has already visited, drawn as its orbit. */
  issPath?: LatLng[];
}

function segmentsOf(points: LatLng[]) {
  return points.slice(1).map((p, i) => {
    const a = project(points[i]);
    const b = project(p);
    // take the short way round the date line
    if (b.x - a.x > 180) b.x -= 360;
    else if (b.x - a.x < -180) b.x += 360;
    return { a, b };
  });
}

function Trail({ segments, className }: { segments: ReturnType<typeof segmentsOf>; className: string }) {
  return (
    <>
      {segments.map((seg, i) => (
        <g key={i} className={className}>
          {[-360, 0, 360].map((o) => (
            <line
              key={o}
              x1={seg.a.x + o}
              y1={seg.a.y}
              x2={seg.b.x + o}
              y2={seg.b.y}
              data-testid={`${className}-segment`}
            />
          ))}
        </g>
      ))}
    </>
  );
}

export function WorldMap({ stops = [], santa, iss, issPath = [] }: WorldMapProps) {
  const last = stops.length - 1;
  const santaPoint = santa && project(santa);
  const issPoint = iss && project(iss);
  const reached = santa ? stops.filter((s) => s.arrival <= santa.arrival) : [];
  const trail = segmentsOf(reached);
  const orbit = segmentsOf(issPath);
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
      <Trail segments={orbit} className="orbit" />
      <Trail segments={trail} className="trail" />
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
        <g
          role="img"
          aria-label={`Santa at ${santa.name}`}
          className="marker-santa"
          style={{ transform: `translate(${santaPoint.x}px, ${santaPoint.y}px)` }}
        >
          <g className="sled">
            <path className="sled-runner" d="M-6,3.6 H4.2 Q6.4,3.6 6.4,1.4" />
            <path className="sled-body" d="M-5,-1.6 H4.6 Q5,2 2.6,2.6 H-3.4 Q-5.2,2.6 -5,-1.6 Z" />
            <circle className="sled-sack" cx="-1.8" cy="-3" r="2.2" />
            <circle className="sled-head" cx="1.8" cy="-2.6" r="1.3" />
            <path className="sled-hat" d="M0.6,-3.4 L2.2,-5.4 L3.2,-3.4 Z" />
          </g>
          <text
            y="-9"
            textAnchor={santaPoint.x > 300 ? 'end' : santaPoint.x < 60 ? 'start' : 'middle'}
          >
            {santa.name}
          </text>
        </g>
      )}
    </svg>
  );
}
