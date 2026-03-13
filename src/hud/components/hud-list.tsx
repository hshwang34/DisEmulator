import type { ReactNode } from 'react'

interface HudListProps {
  children?: ReactNode
  gap?: number
}

export function HudList({ children, gap = 2 }: HudListProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap,
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  )
}
