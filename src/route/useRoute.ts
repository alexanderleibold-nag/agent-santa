import { useEffect, useState } from 'react';
import { fetchGoogleRoute } from './google';
import { OFFLINE_ROUTE } from './offline';
import type { Stop } from './types';

export type RouteState =
  | { status: 'loading'; stops: Stop[] }
  | { status: 'ready'; source: 'google'; stops: Stop[]; total: number }
  | { status: 'ready'; source: 'offline'; stops: Stop[] };

const offlineState: RouteState = { status: 'ready', source: 'offline', stops: OFFLINE_ROUTE };

export function useRoute(
  search: string = window.location.search,
  fetchImpl?: typeof fetch,
): RouteState {
  const forceOffline = new URLSearchParams(search).get('route') === 'offline';
  const [state, setState] = useState<RouteState>(
    forceOffline ? offlineState : { status: 'loading', stops: [] },
  );

  useEffect(() => {
    if (forceOffline) return;
    let cancelled = false;
    fetchGoogleRoute(fetchImpl)
      .then((route) => {
        if (!cancelled) setState({ status: 'ready', source: 'google', ...route });
      })
      .catch(() => {
        if (!cancelled) setState(offlineState);
      });
    return () => {
      cancelled = true;
    };
  }, [forceOffline, fetchImpl]);

  return state;
}
