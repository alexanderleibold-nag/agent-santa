import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { syntheticResponse } from './route/fixtures';

function stubFetch(impl: () => Promise<Response>) {
  const fn = vi.fn(impl);
  vi.stubGlobal('fetch', fn);
  return fn;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.pushState({}, '', '/');
});

describe('App', () => {
  it("shows the main heading Where's Santa? and the loading state", () => {
    stubFetch(() => new Promise(() => {}));
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: "Where's Santa?" })).toBeInTheDocument();
    expect(screen.getByText("Loading Santa's route…")).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'World map' })).toBeInTheDocument();
  });

  it('shows the Google sample when the route loads', async () => {
    stubFetch(async () => new Response(JSON.stringify(syntheticResponse(100))));
    render(<App />);
    expect(await screen.findByText(/12 of 100 stops/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(12);
  });

  it('falls back to the offline route on a network error', async () => {
    stubFetch(async () => {
      throw new Error('offline');
    });
    render(<App />);
    expect(await screen.findByText(/offline demo fixture/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent("Start Santa's Village");
  });

  it('skips the network with ?route=offline', () => {
    const fetchFn = stubFetch(() => Promise.reject(new Error('must not be called')));
    window.history.pushState({}, '', '/?route=offline');
    render(<App />);
    expect(screen.getByText(/offline demo fixture/)).toBeInTheDocument();
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('moves Santa with Next stop and alerts only at the close pass', () => {
    window.history.pushState({}, '', '/?route=offline');
    render(<App />);
    const next = screen.getByRole('button', { name: 'Next stop' });
    expect(screen.getByRole('img', { name: "Santa at Santa's Village" })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'ISS (fictional demo)' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    fireEvent.click(next);
    expect(screen.getByRole('img', { name: 'Santa at Auckland' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Close pass (fictional ISS demo): ISS is 890 km from Santa',
    );

    fireEvent.click(next);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    for (let i = 0; i < 3; i++) fireEvent.click(next);
    expect(screen.getByRole('img', { name: 'Santa at New York' })).toBeInTheDocument();
    expect(next).toBeDisabled();
  });
});
