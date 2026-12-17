import type { Coordinates } from '../contracts/position'

export const issScenarios = {
  closePass: Date.UTC(2026, 11, 24, 19),
  clear: Date.UTC(2026, 11, 24, 20),
}

export const issTrack: readonly (Coordinates & { at: number })[] = [
  { at: Date.UTC(2026, 11, 24, 18), lat: 10, lon: -75 },
  { at: issScenarios.closePass, lat: 51, lon: 12 },
  { at: issScenarios.clear, lat: 10, lon: -45 },
]
