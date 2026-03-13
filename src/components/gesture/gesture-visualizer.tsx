import { useGestureStore } from '@/stores/gesture-store'

const GESTURE_LABELS: Record<string, { label: string; icon: string }> = {
  'index-pinch': { label: 'Index Pinch', icon: '👌' },
  'middle-pinch': { label: 'Middle Pinch', icon: '🤏' },
  'double-middle-pinch': { label: 'Double Middle Pinch', icon: '🤏' },
  'swipe-left': { label: 'Swipe Left', icon: '←' },
  'swipe-right': { label: 'Swipe Right', icon: '→' },
  'swipe-up': { label: 'Swipe Up', icon: '↑' },
  'swipe-down': { label: 'Swipe Down', icon: '↓' },
  twist: { label: 'Twist', icon: '↻' },
  none: { label: 'Idle', icon: '—' },
}

export function GestureVisualizer() {
  const { currentGesture, gestureHistory } = useGestureStore()
  const current = GESTURE_LABELS[currentGesture] ?? {
    label: currentGesture,
    icon: '?',
  }
  const isActive = currentGesture !== 'none'

  return (
    <div className="flex flex-col gap-2 h-full">
      {/* Current gesture display */}
      <div
        className="flex items-center gap-3 rounded-lg"
        style={{
          padding: '8px 14px',
          background: isActive
            ? 'var(--color-surface-hover)'
            : 'var(--color-surface)',
          border: isActive
            ? '1px solid var(--color-primary)'
            : '1px solid var(--color-border)',
          transition: 'all 0.15s',
        }}
      >
        <span style={{ fontSize: 18 }}>{current.icon}</span>
        <div>
          <div
            className="font-medium"
            style={{
              fontSize: 13,
              color: isActive
                ? 'var(--color-foreground)'
                : 'var(--color-foreground-muted)',
            }}
          >
            {current.label}
          </div>
          <div style={{ fontSize: 10, color: 'var(--color-foreground-muted)' }}>
            {isActive ? 'Detected' : 'Waiting for input'}
          </div>
        </div>
      </div>

      {/* History */}
      <div className="flex-1 overflow-auto">
        <div className="flex flex-col gap-0.5">
          {gestureHistory.slice(0, 5).map((event, i) => {
            const info = GESTURE_LABELS[event.type] ?? {
              label: event.type,
              icon: '?',
            }
            return (
              <div
                key={event.timestamp + i}
                className="flex items-center justify-between px-2.5 py-1 rounded"
                style={{
                  fontSize: 11,
                  color: 'var(--color-foreground-muted)',
                  opacity: 1 - i * 0.15,
                  background: i === 0 ? 'var(--color-surface)' : 'transparent',
                }}
              >
                <span>
                  {info.icon} {info.label}
                </span>
                <span
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}
                >
                  {new Date(event.timestamp).toLocaleTimeString()}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
