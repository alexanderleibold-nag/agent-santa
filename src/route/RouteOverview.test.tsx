import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { formatArrival, RouteList, RouteSource } from './RouteOverview';

const stops = [
  { index: 0, name: 'Alpha', lat: 0, lng: 0, arrival: Date.UTC(2019, 11, 24, 10, 0) },
  { index: 1, name: 'Beta', lat: 1, lng: 1, arrival: Date.UTC(2019, 11, 24, 11, 5) },
  { index: 2, name: 'Gamma', lat: 2, lng: 2, arrival: Date.UTC(2019, 11, 24, 12, 0) },
  { index: 3, name: 'Delta', lat: 3, lng: 3, arrival: Date.UTC(2019, 11, 25, 0, 30) },
];

describe('RouteList', () => {
  it('lists stops in order with Start, numbers and End', () => {
    render(<RouteList stops={stops} />);
    expect(screen.getByRole('heading', { name: "Santa's route" })).toBeInTheDocument();
    const items = screen.getAllByRole('listitem').map((li) => li.textContent);
    expect(items).toEqual([
      'Start Alpha – 24 Dec 10:00 UTC',
      '1 Beta – 24 Dec 11:05 UTC',
      '2 Gamma – 24 Dec 12:00 UTC',
      'End Delta – 25 Dec 00:30 UTC',
    ]);
  });
});

describe('formatArrival', () => {
  it('formats day, month and time in UTC', () => {
    expect(formatArrival(Date.UTC(2019, 11, 24, 10, 0))).toBe('24 Dec 10:00 UTC');
  });
});

describe('RouteSource', () => {
  it('shows the loading text', () => {
    render(<RouteSource route={{ status: 'loading', stops: [] }} />);
    expect(screen.getByText("Loading Santa's route…")).toBeInTheDocument();
  });

  it('describes the Google snapshot with a link', () => {
    render(<RouteSource route={{ status: 'ready', source: 'google', stops, total: 420 }} />);
    expect(
      screen.getByText(/2019 snapshot \(4 of 420 stops\)\. Not live\./, { exact: false }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Google Santa Tracker' })).toHaveAttribute('href');
  });

  it('describes the offline fixture', () => {
    render(<RouteSource route={{ status: 'ready', source: 'offline', stops }} />);
    expect(
      screen.getByText('Route: offline demo fixture (Google route unavailable).'),
    ).toBeInTheDocument();
  });
});
