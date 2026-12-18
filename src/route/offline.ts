import type { Stop } from './types';

const at = (day: number, hour: number) => Date.UTC(2019, 11, day, hour, 0);

/** Small fictional route used when Google's route is unavailable. */
export const OFFLINE_ROUTE: Stop[] = [
  { index: 0, name: "Santa's Village", lat: 68.0, lng: 25.8, arrival: at(24, 10) },
  { index: 1, name: 'Auckland', lat: -36.85, lng: 174.76, arrival: at(24, 12) },
  { index: 2, name: 'Tokyo', lat: 35.68, lng: 139.69, arrival: at(24, 15) },
  { index: 3, name: 'Cairo', lat: 30.04, lng: 31.24, arrival: at(24, 21) },
  { index: 4, name: 'Rio de Janeiro', lat: -22.91, lng: -43.17, arrival: at(25, 2) },
  { index: 5, name: 'New York', lat: 40.71, lng: -74.0, arrival: at(25, 6) },
];
