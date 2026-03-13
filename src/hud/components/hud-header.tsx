interface HudHeaderProps {
  text?: string
  fontSize?: number
  color?: string
  align?: 'left' | 'center' | 'right'
}

export function HudHeader({ text = 'Header', fontSize = 24, color, align = 'left' }: HudHeaderProps) {
  return (
    <div
      style={{
        color: color ?? 'var(--hud-foreground)',
        fontSize,
        fontWeight: 600,
        textAlign: align,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        fontFamily: 'var(--hud-font)',
        letterSpacing: '-0.02em',
      }}
    >
      {text}
    </div>
  )
}
