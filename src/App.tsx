import { WorldMap } from './map/WorldMap'

export function App() {
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with fictional positions and an offline map.</p>
      <WorldMap markers={[]} />
    </main>
  )
}
