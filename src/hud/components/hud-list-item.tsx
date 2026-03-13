interface HudListItemProps {
  label?: string
  value?: string
  icon?: string
  fontSize?: number
}

export function HudListItem({ label = 'Item', value, icon, fontSize = 14 }: HudListItemProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '8px 12px',
        background: 'var(--hud-surface)',
        borderRadius: 8,
        fontFamily: 'var(--hud-font)',
        fontSize,
      }}
    >
      {icon && (
        <span style={{ fontSize: fontSize + 4, color: 'var(--hud-accent)' }}>{icon}</span>
      )}
      <span style={{ color: 'var(--hud-foreground)', flex: 1 }}>{label}</span>
      {value && (
        <span style={{ color: 'var(--hud-foreground-secondary)', fontSize: fontSize - 2 }}>
          {value}
        </span>
      )}
    </div>
  )
}
