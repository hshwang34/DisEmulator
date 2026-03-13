interface HudNavDotsProps {
  count?: number
  activeIndex?: number
  align?: 'left' | 'center' | 'right'
}

export function HudNavDots({ count = 3, activeIndex = 1, align = 'center' }: HudNavDotsProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent:
          align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        gap: 6,
        fontFamily: 'var(--hud-font)',
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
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
