interface HudStatusBarProps {
  glassesBattery?: number
  caseBattery?: number
}

export function HudStatusBar({ glassesBattery = 90, caseBattery = 82 }: HudStatusBarProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        fontFamily: 'var(--hud-font)',
        fontSize: 13,
        color: 'var(--hud-foreground)',
        opacity: 0.7,
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ fontSize: 14 }}>👓</span>
        {glassesBattery}%
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ fontSize: 14 }}>🔋</span>
        {caseBattery}%
      </span>
    </div>
  )
}
