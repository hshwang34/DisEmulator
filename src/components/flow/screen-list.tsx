import { useCanvasStore } from '@/stores/canvas-store'
import { ScreenThumbnail } from './screen-thumbnail'
import { Plus } from 'lucide-react'

interface ScreenListProps {
  tab: 'left' | 'center' | 'right'
}

export function ScreenList({ tab }: ScreenListProps) {
  const { app, activeScreenId, setActiveScreen, addScreen } = useCanvasStore()
  const screens = app.screens.filter((s) => s.tab === tab)

  return (
    <div className="flex flex-col gap-2.5">
      {screens.map((screen) => (
        <ScreenThumbnail
          key={screen.id}
          screen={screen}
          isActive={screen.id === activeScreenId}
          onClick={() => setActiveScreen(screen.id)}
        />
      ))}
      <button
        onClick={() =>
          addScreen({
            name: `Screen ${app.screens.length + 1}`,
            elements: [],
            tab,
            navigation: {},
          })
        }
        className="flex items-center justify-center gap-2 rounded-lg border border-dashed transition-colors"
        style={{
          padding: '14px 0',
          fontSize: 12,
          borderColor: 'var(--color-border)',
          color: 'var(--color-foreground-muted)',
        }}
      >
        <Plus size={14} />
        Add Screen
      </button>
    </div>
  )
}
