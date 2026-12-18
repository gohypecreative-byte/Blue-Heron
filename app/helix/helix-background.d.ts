export interface HelixBackgroundOptions {
  container?: HTMLElement
  sound?: boolean
  onReady?: () => void
}

export interface HelixBackground {
  setSound: (enabled: boolean) => void
  destroy: () => void
}

export function mountHelixBackground(options?: HelixBackgroundOptions): HelixBackground
