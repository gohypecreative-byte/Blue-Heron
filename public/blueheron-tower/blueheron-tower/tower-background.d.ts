export type TowerTheme = 'light' | 'dark'

export interface TowerColors {
  background: string
  slab: string
  column: string
  glass: string
  grid: string
  shadow: number
}

export interface TowerProgress {
  level: number
  floors: number
  progress: number
}

export interface TowerBackgroundOptions {
  floors?: number
  twist?: number
  theme?: TowerTheme
  colors?: Partial<TowerColors>
  offsetX?: number
  introDuration?: number
  crane?: boolean
  /** When false the tower builds and turns on its own and ignores page scroll. */
  scrollDriven?: boolean
  /** Continuous spin in radians per second. */
  spinSpeed?: number
  /** Clear to a transparent canvas so the page background shows through. */
  transparent?: boolean
  scrollTarget?: Window | HTMLElement
  onProgress?: (progress: TowerProgress) => void
}

export interface TowerBackgroundInstance {
  setTheme(theme: TowerTheme, colors?: Partial<TowerColors>): void
  destroy(): void
}

export function createTowerBackground(
  container: HTMLElement,
  options?: TowerBackgroundOptions,
): TowerBackgroundInstance
