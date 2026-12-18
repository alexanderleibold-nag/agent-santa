import { GOOGLE_ROUTE_URL } from '../route/google';
import type { RouteState } from '../route/useRoute';
import type { Stop } from '../route/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** e.g. "24 Dec 10:00 UTC" */
export function formatArrival(ms: number): string {
  const d = new Date(ms);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${hh}:${mm} UTC`;
}

export function stopLabel(i: number, count: number): string {
  if (i === 0) return 'Start';
  if (i === count - 1) return 'End';
  return String(i);
}

export function RouteSource({ route }: { route: RouteState }) {
  if (route.status === 'loading') return <p role="status" className="source">Loading Santa's route…</p>;
  if (route.source === 'google') {
    return (
      <p className="source">
        Route:{' '}
        <a href={GOOGLE_ROUTE_URL} target="_blank" rel="noreferrer">
          Google Santa Tracker
        </a>
        , 2019 snapshot ({route.stops.length} of {route.total} stops). Not live.
      </p>
    );
  }
  return <p className="source">Route: offline demo fixture (Google route unavailable).</p>;
}

export function RouteList({ stops }: { stops: Stop[] }) {
  return (
    <section aria-labelledby="route-heading">
      <h2 id="route-heading">Santa's route</h2>
      <ol className="route-list">
        {stops.map((stop, i) => (
          <li key={stop.index}>
            <strong>{stopLabel(i, stops.length)}</strong> {stop.name} – {formatArrival(stop.arrival)}
          </li>
        ))}
      </ol>
    </section>
  );
}
