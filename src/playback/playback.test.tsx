import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { OFFLINE_ROUTE } from '../route/offline';
import { PlaybackControls } from './PlaybackControls';
import { nextArrival, positionAt, previousArrival } from './playback';

const [s0, s1, s2, , , s5] = OFFLINE_ROUTE;

describe('positionAt', () => {
  it('returns the stop whose arrival equals the demo time', () => {
    expect(positionAt(OFFLINE_ROUTE, s2.arrival)).toBe(s2);
  });

  it('returns the most recent stop between two arrivals', () => {
    expect(positionAt(OFFLINE_ROUTE, s1.arrival + 1)).toBe(s1);
    expect(positionAt(OFFLINE_ROUTE, s2.arrival - 1)).toBe(s1);
  });

  it('returns the start before the first and the end after the last arrival', () => {
    expect(positionAt(OFFLINE_ROUTE, s0.arrival - 10_000_000)).toBe(s0);
    expect(positionAt(OFFLINE_ROUTE, s5.arrival + 10_000_000)).toBe(s5);
  });
});

describe('nextArrival', () => {
  it('finds the next arrival and ends with null', () => {
    expect(nextArrival(OFFLINE_ROUTE, s0.arrival)).toBe(s1.arrival);
    expect(nextArrival(OFFLINE_ROUTE, s5.arrival)).toBeNull();
  });
});

describe('previousArrival', () => {
  it('finds the stop before the current one and ends with null at the start', () => {
    expect(previousArrival(OFFLINE_ROUTE, s2.arrival)).toBe(s1.arrival);
    expect(previousArrival(OFFLINE_ROUTE, s2.arrival + 1)).toBe(s2.arrival);
    expect(previousArrival(OFFLINE_ROUTE, s0.arrival)).toBeNull();
  });
});

describe('PlaybackControls', () => {
  afterEach(cleanup);
  function Harness() {
    const [time, setTime] = useState(s0.arrival);
    return (
      <>
        <PlaybackControls stops={OFFLINE_ROUTE} time={time} onTimeChange={setTime} />
        <output data-testid="stop">{positionAt(OFFLINE_ROUTE, time).name}</output>
      </>
    );
  }

  it('advances stop by stop and is disabled at the end', () => {
    render(<Harness />);
    const button = screen.getByRole('button', { name: 'Next stop' });
    expect(screen.getByTestId('stop')).toHaveTextContent(s0.name);
    fireEvent.click(button);
    expect(screen.getByTestId('stop')).toHaveTextContent(s1.name);
    for (let i = 0; i < OFFLINE_ROUTE.length - 2; i++) fireEvent.click(button);
    expect(screen.getByTestId('stop')).toHaveTextContent(s5.name);
    expect(button).toBeDisabled();
  });

  it('steps back stop by stop and is disabled at the start', () => {
    render(<Harness />);
    const next = screen.getByRole('button', { name: 'Next stop' });
    const previous = screen.getByRole('button', { name: 'Previous stop' });
    expect(previous).toBeDisabled();
    fireEvent.click(next);
    fireEvent.click(next);
    expect(screen.getByTestId('stop')).toHaveTextContent(s2.name);
    fireEvent.click(previous);
    expect(screen.getByTestId('stop')).toHaveTextContent(s1.name);
    fireEvent.click(previous);
    expect(screen.getByTestId('stop')).toHaveTextContent(s0.name);
    expect(previous).toBeDisabled();
  });
});
