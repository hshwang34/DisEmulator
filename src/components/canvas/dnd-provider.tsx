import { DndContext, DragOverlay, type DragEndEvent, type DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useState, type ReactNode } from 'react'
import { useCanvasStore } from '@/stores/canvas-store'
import { hudDefaults } from '@/lib/hud-defaults'
import type { HudElementType } from '@/types/hud'

interface DndProviderProps {
  children: ReactNode
}

export function DndProvider({ children }: DndProviderProps) {
  const { activeScreenId, addElement } = useCanvasStore()
  const [activeDragType, setActiveDragType] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current
    if (data?.source === 'palette') {
      setActiveDragType(data.type)
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragType(null)
    const { active, over } = event

    if (!over || over.id !== 'canvas-drop-zone') return
    if (!activeScreenId) return

    const data = active.data.current
    if (data?.source !== 'palette') return

    const type = data.type as HudElementType
    const defaults = hudDefaults[type]
    if (!defaults) return

    // Calculate drop position within canvas
    // Default to center if we can't determine exact position
    const x = Math.max(0, Math.min(600 - defaults.size.width, 300 - defaults.size.width / 2))
    const y = Math.max(0, Math.min(600 - defaults.size.height, 300 - defaults.size.height / 2))

    addElement(activeScreenId, {
      type,
      props: { ...defaults.props },
      position: { x, y },
      size: { ...defaults.size },
      layer: 0,
    })
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay>
        {activeDragType && (
          <div
            className="rounded-md"
            style={{
              padding: '6px 12px',
              fontSize: 11,
              background: 'var(--color-primary)',
              color: '#fff',
              fontWeight: 500,
              boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            + {activeDragType}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
