'use client'

import { useEffect, useRef } from 'react'
import type { TowerBackgroundInstance, TowerBackgroundOptions } from './tower-background'

type Props = Omit<TowerBackgroundOptions, 'scrollTarget'> & { className?: string }

export default function TowerBackground({ className, theme = 'light', onProgress, ...options }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<TowerBackgroundInstance | null>(null)
  const progressRef = useRef(onProgress)
  progressRef.current = onProgress

  useEffect(() => {
    let cancelled = false
    import('./tower-background').then(({ createTowerBackground }) => {
      if (cancelled || !containerRef.current) return
      instanceRef.current = createTowerBackground(containerRef.current, {
        ...options,
        theme,
        onProgress: (p) => progressRef.current?.(p),
      })
    })
    return () => {
      cancelled = true
      instanceRef.current?.destroy()
      instanceRef.current = null
    }
    // Recreate only when the geometry changes; theme is applied live below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.floors, options.twist, options.crane])

  useEffect(() => {
    instanceRef.current?.setTheme(theme)
  }, [theme])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className ?? 'pointer-events-none fixed inset-0 -z-10'}
    />
  )
}
