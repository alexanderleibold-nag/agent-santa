import { WorldMap } from './map/WorldMap'

export function App() {
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with a bundled offline map.</p>
      <WorldMap markers={[]} />
    </main>
  )
}
