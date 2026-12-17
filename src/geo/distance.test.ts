import { expect, test } from 'vitest'
import { issScenarios, issTrack } from '../data/iss'
import { route } from '../data/route'
import { groundDistanceKm } from './distance'

test.each([
  [issScenarios.closePass, true],
  [issScenarios.clear, false],
] as const)('ISS fixture at %s has the expected proximity', (at, close) => {
  const santa = route.find(stop => stop.at === at)
  const iss = issTrack.find(position => position.at === at)
  if (!santa || !iss) throw new Error('Scenario must be reachable using a route stop')
  expect(groundDistanceKm(santa, iss) <= 1000).toBe(close)
})
