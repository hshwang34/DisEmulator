interface HudDividerProps {
  color?: string
  thickness?: number
  vertical?: boolean
}

export function HudDivider({ color, thickness = 1, vertical = false }: HudDividerProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: color ?? 'var(--hud-border)',
          ...(vertical
            ? { width: thickness, height: '100%' }
            : { height: thickness, width: '100%' }),
        }}
      />
    </div>
  )
}
