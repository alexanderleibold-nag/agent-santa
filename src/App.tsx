import { useMemo, useState } from 'react';
import { buildIssTrack, closePass, issAt, ISS_LABEL } from './iss/iss';
import { WorldMap } from './map/WorldMap';
import { PlaybackControls } from './playback/PlaybackControls';
import { positionAt } from './playback/playback';
import { RouteList, RouteSource } from './route/RouteOverview';
import type { Stop } from './route/types';
import { useRoute } from './route/useRoute';

function Tracker({ stops }: { stops: Stop[] }) {
  const [clock, setClock] = useState<number | null>(null);
  const time = clock ?? stops[0].arrival;
  const santa = positionAt(stops, time);
  const track = useMemo(() => buildIssTrack(stops), [stops]);
  const iss = issAt(track, time);
  const pass = closePass(santa, iss);

  return (
    <>
      <div className="toolbar">
        <PlaybackControls stops={stops} time={time} onTimeChange={setClock} />
      </div>
      {pass.isClose && (
        <p role="alert" className="alert">
          Close pass (fictional ISS demo): ISS is {Math.round(pass.distance)} km from Santa
        </p>
      )}
      <div className="map-card">
        <WorldMap
          stops={stops}
          santa={santa}
          iss={{ lat: iss.lat, lng: iss.lng, label: ISS_LABEL }}
          issPath={track.filter((p) => p.time <= time)}
        />
        <Legend />
      </div>
      <div className="route-card">
        <RouteList stops={stops} />
      </div>
    </>
  );
}

function Legend() {
  return (
    <div className="legend" aria-hidden="true">
      <span><i className="l-start" /> Start</span>
      <span><i className="l-stop" /> Stop</span>
      <span><i className="l-end" /> End</span>
      <span><i className="l-santa" /> Santa's sled</span>
      <span><i className="l-iss" /> ISS (fictional) and its orbit</span>
    </div>
  );
}

export function App() {
  const route = useRoute();
  return (
    <main>
      <h1>Where's Santa?</h1>
      <RouteSource route={route} />
      {route.status === 'ready' ? (
        <Tracker key={route.source} stops={route.stops} />
      ) : (
        <WorldMap />
      )}
    </main>
  );
}
