import { nextArrival } from './playback';
import type { Stop } from '../route/types';
import { formatArrival } from '../route/RouteOverview';

interface Props {
  stops: Stop[];
  time: number;
  onTimeChange: (time: number) => void;
}

export function PlaybackControls({ stops, time, onTimeChange }: Props) {
  const next = nextArrival(stops, time);
  return (
    <div className="playback">
      <span>Demo time: {formatArrival(time)}</span>
      <button type="button" disabled={next === null} onClick={() => next !== null && onTimeChange(next)}>
        Next stop
      </button>
    </div>
  );
}
