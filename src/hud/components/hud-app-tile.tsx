interface HudAppTileProps {
  icon?: string
  label?: string
  iconColor?: string
  active?: boolean
  iconOnly?: boolean
  focused?: boolean
}

export function HudAppTile({
  icon = '📱',
  label = 'App',
  iconColor = 'rgba(255, 255, 255, 0.15)',
  active = false,
  iconOnly = false,
}: HudAppTileProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: iconOnly ? 'center' : 'flex-start',
        gap: 10,
        padding: iconOnly ? 0 : '0 14px',
        background: active
          ? 'var(--hud-surface-active)'
          : 'var(--hud-surface)',
        borderRadius: 'var(--hud-radius-md)',
        border: `1px solid ${active ? 'rgba(34, 197, 94, 0.2)' : 'var(--hud-border)'}`,
        backdropFilter: 'var(--hud-glass-blur)',
        fontFamily: 'var(--hud-font)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: iconOnly ? 36 : 32,
          height: iconOnly ? 36 : 32,
          borderRadius: 'var(--hud-radius-full)',
          background: iconColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: iconOnly ? 18 : 16,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      {!iconOnly && (
        <span
          style={{
            color: 'var(--hud-foreground)',
            fontSize: 14,
            fontWeight: 500,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
