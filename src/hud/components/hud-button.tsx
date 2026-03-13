interface HudButtonProps {
  label?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass'
  fontSize?: number
  icon?: string
}

export function HudButton({ label = 'Button', variant = 'primary', fontSize = 14, icon }: HudButtonProps) {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--hud-accent)',
      color: 'var(--hud-background)',
    },
    secondary: {
      background: 'var(--hud-surface)',
      color: 'var(--hud-foreground)',
      border: '1px solid var(--hud-border)',
      backdropFilter: 'var(--hud-glass-blur)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--hud-accent)',
    },
    glass: {
      background: 'var(--hud-surface)',
      color: 'var(--hud-foreground)',
      border: '1px solid var(--hud-border)',
      backdropFilter: 'var(--hud-glass-blur)',
    },
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: icon ? 'flex-start' : 'center',
        gap: 8,
        padding: icon ? '0 14px' : undefined,
        borderRadius: 'var(--hud-radius-md)',
        fontSize,
        fontWeight: 500,
        fontFamily: 'var(--hud-font)',
        cursor: 'pointer',
        ...styles[variant],
      }}
    >
      {icon && <span style={{ fontSize: fontSize + 2 }}>{icon}</span>}
      {label}
    </div>
  )
}
