interface HudProgressProps {
  value?: number
  max?: number
  color?: string
  trackColor?: string
  height?: number
  showLabel?: boolean
}

export function HudProgress({ value = 50, max = 100, color, trackColor, height = 6, showLabel = false }: HudProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 4,
        fontFamily: 'var(--hud-font)',
      }}
    >
      <div
        style={{
          width: '100%',
          height,
          borderRadius: height / 2,
          background: trackColor ?? 'var(--hud-surface)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: height / 2,
            background: color ?? 'var(--hud-accent)',
            transition: 'width 0.3s ease',
          }}
        />
      </div>
      {showLabel && (
        <span style={{ fontSize: 11, color: 'var(--hud-foreground-secondary)', textAlign: 'right' }}>
          {Math.round(pct)}%
        </span>
      )}
    </div>
  )
}
