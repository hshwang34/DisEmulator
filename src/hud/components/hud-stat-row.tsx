interface HudStatRowProps {
  label?: string
  value?: string
  unit?: string
  icon?: string
  fontSize?: number
  glass?: boolean
}

export function HudStatRow({ label = 'Stat', value = '0', unit = '', icon, fontSize = 14, glass = false }: HudStatRowProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: glass ? '0 14px' : '0 8px',
        fontFamily: 'var(--hud-font)',
        fontSize,
        ...(glass && {
          background: 'var(--hud-surface)',
          borderRadius: 'var(--hud-radius-md)',
          border: '1px solid var(--hud-border)',
          backdropFilter: 'var(--hud-glass-blur)',
        }),
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {icon && <span style={{ color: 'var(--hud-accent)' }}>{icon}</span>}
        <span style={{ color: 'var(--hud-foreground-secondary)' }}>{label}</span>
      </div>
      <div>
        <span style={{ color: 'var(--hud-foreground)', fontWeight: 600 }}>{value}</span>
        {unit && (
          <span style={{ color: 'var(--hud-foreground-secondary)', fontSize: fontSize - 2, marginLeft: 4 }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}
