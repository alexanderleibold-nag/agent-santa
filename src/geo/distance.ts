import { geoDistance } from 'd3-geo'
import type { Coordinates } from '../contracts/position'

export function groundDistanceKm(a: Coordinates, b: Coordinates): number {
  return 6371 * geoDistance([a.lon, a.lat], [b.lon, b.lat])
}
