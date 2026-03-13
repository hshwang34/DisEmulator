interface HudTabBarProps {
  tabs?: string[]
  activeIndex?: number
  accentColor?: string
  variant?: 'text' | 'dots'
}

export function HudTabBar({
  tabs = ['Controls', 'Home', 'Apps'],
  activeIndex = 1,
  accentColor,
  variant = 'text',
}: HudTabBarProps) {
  if (variant === 'dots') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        {tabs.map((tab, i) => (
          <div
            key={tab}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background:
                i === activeIndex
                  ? 'var(--hud-foreground)'
                  : 'rgba(255, 255, 255, 0.3)',
              transition: 'background 0.2s ease',
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        fontFamily: 'var(--hud-font)',
        fontSize: 13,
      }}
    >
      {tabs.map((tab, i) => (
        <div
          key={tab}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            color: i === activeIndex
              ? (accentColor ?? 'var(--hud-accent)')
              : 'var(--hud-foreground-secondary)',
            fontWeight: i === activeIndex ? 600 : 400,
            opacity: i === activeIndex ? 1 : 0.6,
          }}
        >
          <span>{tab}</span>
          {i === activeIndex && (
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: '50%',
                background: accentColor ?? 'var(--hud-accent)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
