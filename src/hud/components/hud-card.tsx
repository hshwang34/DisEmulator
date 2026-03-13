import type { ReactNode } from 'react'

interface HudCardProps {
  children?: ReactNode
  padding?: number
  radius?: number
  background?: string
  border?: boolean
  blur?: boolean
}

export function HudCard({ children, padding = 16, radius = 14, background, border = true, blur = true }: HudCardProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding,
        borderRadius: radius,
        background: background ?? 'var(--hud-surface)',
        border: border ? '1px solid var(--hud-border)' : 'none',
        backdropFilter: blur ? 'var(--hud-glass-blur)' : undefined,
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  )
}
