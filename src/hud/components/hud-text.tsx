interface HudTextProps {
  text?: string
  fontSize?: number
  color?: string
  fontWeight?: string
  align?: 'left' | 'center' | 'right'
  opacity?: number
}

export function HudText({ text = 'Text', fontSize = 16, color, fontWeight = '400', align = 'left', opacity = 1 }: HudTextProps) {
  return (
    <div
      style={{
        color: color ?? 'var(--hud-foreground)',
        fontSize,
        fontWeight,
        textAlign: align,
        opacity,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        fontFamily: 'var(--hud-font)',
        lineHeight: 1.3,
      }}
    >
      {text}
    </div>
  )
}
