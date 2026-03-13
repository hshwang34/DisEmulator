interface HudNotificationProps {
  title?: string
  body?: string
  icon?: string
  time?: string
  appName?: string
  avatarColor?: string
  active?: boolean
  focused?: boolean
}

export function HudNotification({
  title = 'Notification',
  body = 'Message body',
  icon = '🔔',
  time = 'now',
  appName,
  avatarColor,
  active = false,
}: HudNotificationProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        gap: 12,
        padding: '12px 14px',
        background: active ? 'var(--hud-surface-active)' : 'var(--hud-surface)',
        borderRadius: 'var(--hud-radius-md)',
        border: `1px solid ${active ? 'rgba(34, 197, 94, 0.15)' : 'var(--hud-border)'}`,
        backdropFilter: 'var(--hud-glass-blur)',
        fontFamily: 'var(--hud-font)',
        overflow: 'hidden',
        alignItems: 'center',
      }}
    >
      {/* Avatar / Icon */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: avatarColor ?? 'rgba(255, 255, 255, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ color: 'var(--hud-foreground)', fontSize: 14, fontWeight: 500 }}>
          {title}
        </span>
        {appName && (
          <span style={{ color: 'var(--hud-foreground-secondary)', fontSize: 12 }}>{appName}</span>
        )}
        <span
          style={{
            color: 'var(--hud-foreground-secondary)',
            fontSize: 12,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {body}
        </span>
      </div>

      {/* Time */}
      <span
        style={{
          color: 'var(--hud-foreground-secondary)',
          fontSize: 12,
          flexShrink: 0,
          alignSelf: 'flex-start',
          marginTop: 2,
        }}
      >
        {time}
      </span>
    </div>
  )
}
