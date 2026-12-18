import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OFFLINE_ROUTE } from '../route/offline';
import { WorldMap } from './WorldMap';

describe('WorldMap', () => {
  it('draws a world map', () => {
    const { container } = render(<WorldMap />);
    expect(screen.getByRole('group', { name: 'World map' })).toBeInTheDocument();
    expect(container.querySelector('path.map-land')?.getAttribute('d')?.length).toBeGreaterThan(1000);
  });

  it('draws one marker per stop with distinct start and end', () => {
    render(<WorldMap stops={OFFLINE_ROUTE} />);
    expect(screen.getAllByTestId('marker-start')).toHaveLength(1);
    expect(screen.getAllByTestId('marker-end')).toHaveLength(1);
    expect(screen.getAllByTestId('marker-stop')).toHaveLength(OFFLINE_ROUTE.length - 2);
  });

  it('shows a single Santa marker with an accessible name that moves with the position', () => {
    const { rerender } = render(<WorldMap stops={OFFLINE_ROUTE} santa={OFFLINE_ROUTE[1]} />);
    expect(screen.getAllByRole('img', { name: /^Santa at/ })).toHaveLength(1);
    const first = screen.getByRole('img', { name: 'Santa at Auckland' });
    expect(first).toHaveTextContent('Auckland');

    rerender(<WorldMap stops={OFFLINE_ROUTE} santa={OFFLINE_ROUTE[2]} />);
    expect(screen.getAllByRole('img', { name: /^Santa at/ })).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'Santa at Tokyo' })).toHaveTextContent('Tokyo');
  });

  it('connects the stops Santa has reached, three copies per segment for the date line', () => {
    const { container, rerender } = render(<WorldMap stops={OFFLINE_ROUTE} santa={OFFLINE_ROUTE[0]} />);
    const segments = () => container.querySelectorAll('[data-testid="trail-segment"]');
    expect(segments()).toHaveLength(0);

    rerender(<WorldMap stops={OFFLINE_ROUTE} santa={OFFLINE_ROUTE[2]} />);
    expect(segments()).toHaveLength(2 * 3);
  });

  it('draws the ISS orbit in its own layer', () => {
    const path = [
      { lat: -68, lng: -154 },
      { lat: 27, lng: -5 },
      { lat: -35, lng: -40 },
    ];
    const { container } = render(<WorldMap stops={OFFLINE_ROUTE} issPath={path} />);
    expect(container.querySelectorAll('[data-testid="orbit-segment"]')).toHaveLength(2 * 3);
    expect(container.querySelectorAll('[data-testid="trail-segment"]')).toHaveLength(0);
  });
});
