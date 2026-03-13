interface HudMediaControlsProps {
  title?: string
  artist?: string
  isPlaying?: boolean
  progress?: number
}

export function HudMediaControls({ title = 'Song Title', artist = 'Artist', isPlaying = true, progress = 0.3 }: HudMediaControlsProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 8,
        padding: '12px 16px',
        background: 'var(--hud-surface)',
        borderRadius: 'var(--hud-radius-md)',
        border: '1px solid var(--hud-border)',
        backdropFilter: 'var(--hud-glass-blur)',
        fontFamily: 'var(--hud-font)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ color: 'var(--hud-foreground)', fontSize: 14, fontWeight: 600 }}>
          {title}
        </span>
        <span style={{ color: 'var(--hud-foreground-secondary)', fontSize: 12 }}>{artist}</span>
      </div>
      <div
        style={{
          width: '100%',
          height: 3,
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: 'var(--hud-accent)',
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 32,
          fontSize: 18,
          color: 'var(--hud-foreground)',
        }}
      >
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>⏮</span>
        <span style={{ cursor: 'pointer' }}>{isPlaying ? '⏸' : '▶'}</span>
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>⏭</span>
      </div>
    </div>
  )
}
