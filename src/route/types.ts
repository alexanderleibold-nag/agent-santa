/** One stop on Santa's route. Also the shared representation of Santa's position. */
export interface Stop {
  /** Position in the displayed route, starting at 0. */
  index: number;
  name: string;
  lat: number;
  lng: number;
  /** Arrival time in UTC milliseconds. */
  arrival: number;
}
