import type { HudScreen } from '@/types/hud'
import { useCanvasStore } from '@/stores/canvas-store'
import { Trash2 } from 'lucide-react'

interface ScreenThumbnailProps {
  screen: HudScreen
  isActive: boolean
  onClick: () => void
}

export function ScreenThumbnail({ screen, isActive, onClick }: ScreenThumbnailProps) {
  const removeScreen = useCanvasStore((s) => s.removeScreen)

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-lg overflow-hidden transition-all group relative"
      style={{
        border: isActive
          ? '2px solid var(--color-primary)'
          : '1px solid var(--color-border)',
        background: isActive
          ? 'var(--color-surface-hover)'
          : 'var(--color-surface)',
      }}
    >
      {/* Mini preview */}
      <div
        className="w-full relative"
        style={{
          aspectRatio: '1',
          background: '#000',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        {/* Mini render of elements as dots/rects */}
        <div className="absolute inset-2">
          {screen.elements.slice(0, 8).map((el) => (
            <div
              key={el.id}
              style={{
                position: 'absolute',
                left: `${(el.position.x / 600) * 100}%`,
                top: `${(el.position.y / 600) * 100}%`,
                width: `${Math.max((el.size.width / 600) * 100, 4)}%`,
                height: `${Math.max((el.size.height / 600) * 100, 4)}%`,
                borderRadius: 2,
                background: 'rgba(0, 255, 136, 0.15)',
                border: '1px solid rgba(0, 255, 136, 0.25)',
              }}
            />
          ))}
        </div>
        {screen.elements.length === 0 && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.2)',
            }}
          >
            Empty
          </div>
        )}
        {/* Delete button on hover */}
        <div
          className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation()
            removeScreen(screen.id)
          }}
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Trash2 size={11} style={{ color: 'var(--color-destructive)' }} />
        </div>
      </div>
      <div className="px-2.5 py-2">
        <div
          className="font-medium truncate"
          style={{ fontSize: 12, color: 'var(--color-foreground)' }}
        >
          {screen.name}
        </div>
        <div
          className="truncate mt-0.5"
          style={{ fontSize: 10, color: 'var(--color-foreground-muted)' }}
        >
          {screen.elements.length} element{screen.elements.length !== 1 ? 's' : ''}
        </div>
      </div>
    </button>
  )
}
