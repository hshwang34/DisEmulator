import type { ReactNode } from 'react'

interface HudContainerProps {
  children?: ReactNode
  direction?: 'row' | 'column'
  gap?: number
  padding?: number
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between'
}

export function HudContainer({ children, direction = 'column', gap = 8, padding = 0, align = 'stretch', justify = 'start' }: HudContainerProps) {
  const justifyMap = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' }
  const alignMap = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: direction,
        gap,
        padding,
        alignItems: alignMap[align],
        justifyContent: justifyMap[justify],
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  )
}
