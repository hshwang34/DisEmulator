interface HudBadgeProps {
  text?: string
  color?: string
  background?: string
  fontSize?: number
}

export function HudBadge({ text = 'Badge', color, background, fontSize = 11 }: HudBadgeProps) {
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
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '2px 8px',
          borderRadius: 999,
          fontSize,
          fontWeight: 500,
          fontFamily: 'var(--hud-font)',
          color: color ?? 'var(--hud-background)',
          background: background ?? 'var(--hud-accent)',
        }}
      >
        {text}
      </span>
    </div>
  )
}
