export interface Coordinates {
  lat: number
  lon: number
}

export interface SantaPosition extends Coordinates {
  stopId: string
  name: string
  at: number
}
