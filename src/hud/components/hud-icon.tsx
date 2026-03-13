interface HudIconProps {
  icon?: string
  size?: number
  color?: string
}

export function HudIcon({ icon = '●', size = 24, color }: HudIconProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size,
        color: color ?? 'var(--hud-accent)',
        fontFamily: 'var(--hud-font)',
      }}
    >
      {icon}
    </div>
  )
}
