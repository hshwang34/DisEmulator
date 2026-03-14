import { DndContext, DragOverlay, type DragEndEvent, type DragStartEvent, type DragOverEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useState, type ReactNode } from 'react'
import { useCanvasStore } from '@/stores/canvas-store'
import { hudDefaults } from '@/lib/hud-defaults'
import type { HudElementType } from '@/types/hud'
import { getHudComponent } from '@/hud/registry'

interface DndProviderProps {
  children: ReactNode
}

export function DndProvider({ children }: DndProviderProps) {
  const { activeScreenId, addElement, addElementToGrid, addGridRow, moveElementInGrid, swapGridElements, app } = useCanvasStore()
  const [activeDragType, setActiveDragType] = useState<string | null>(null)
  const [activeDragElement, setActiveDragElement] = useState<{ type: string; props: Record<string, unknown> } | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current
    if (data?.source === 'palette') {
      setActiveDragType(data.type)
      setActiveDragElement(null)
    } else if (data?.source === 'grid-cell') {
      setActiveDragType(null)
      // Find element info for the overlay
      const screen = app.screens.find((s) => s.id === data.screenId)
      const el = screen?.elements.find((e) => e.id === data.elementId)
      if (el) {
        setActiveDragElement({ type: el.type, props: el.props as Record<string, unknown> })
      }
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over || !activeScreenId) return

    const data = active.data.current
    const overData = over.data.current

    // Live swap: grid cell dragged over another grid cell
    if (data?.source === 'grid-cell' && overData?.type === 'grid-cell') {
      const draggedId = data.elementId as string
      const overId = overData.elementId as string
      if (draggedId !== overId) {
        swapGridElements(data.screenId as string, draggedId, overId)
      }
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragType(null)
    setActiveDragElement(null)
    const { active, over } = event

    if (!over || !activeScreenId) return

    const data = active.data.current
    const overData = over.data.current
    const overId = String(over.id)

    // ── Grid cell reordering ──
    if (data?.source === 'grid-cell') {
      const { elementId, screenId } = data as { elementId: string; screenId: string }

      // Cell-to-cell swaps already happened live in onDragOver.
      // Here we handle drops on rows and the new-row zone.

      if (overData?.type === 'grid-cell') return // already swapped

      // Dropped on a row → move element to end of that row
      if (overData?.type === 'grid-row') {
        const targetRowId = overData.rowId as string
        const screen = app.screens.find((s) => s.id === screenId)
        const targetRow = screen?.grid?.rows.find((r) => r.id === targetRowId)
        const insertIdx = targetRow?.cells.length ?? 0
        moveElementInGrid(screenId, elementId, targetRowId, insertIdx)
        return
      }

      // Dropped on new-row zone → create row and move element there
      if (overData?.type === 'grid-new-row') {
        const newRowId = addGridRow(screenId)
        if (newRowId) {
          moveElementInGrid(screenId, elementId, newRowId, 0)
        }
        return
      }

      return
    }

    // ── Palette drops ──
    if (data?.source !== 'palette') return

    const type = data.type as HudElementType
    const defaults = hudDefaults[type]
    if (!defaults) return

    // Check if current screen is grid mode
    const screen = app.screens.find((s) => s.id === activeScreenId)
    if (screen?.layoutMode === 'grid' && screen.grid) {
      let targetRowId: string | null = null

      if (overData?.type === 'grid-row') {
        targetRowId = overData.rowId as string
      } else if (overData?.type === 'grid-new-row' || overId === 'canvas-drop-zone') {
        targetRowId = addGridRow(activeScreenId)
      }

      if (targetRowId) {
        addElementToGrid(activeScreenId, targetRowId, {
          type,
          props: { ...defaults.props },
          position: { x: 0, y: 0 },
          size: { ...defaults.size },
          layer: 0,
        }, 1)
      }
      return
    }

    if (over.id !== 'canvas-drop-zone') return

    // Freeform mode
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
      onDragOver={handleDragOver}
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
        {activeDragElement && (
          <GridDragPreview type={activeDragElement.type} props={activeDragElement.props} />
        )}
      </DragOverlay>
    </DndContext>
  )
}

/** Mini preview shown while dragging a grid element */
function GridDragPreview({ type, props }: { type: string; props: Record<string, unknown> }) {
  const Component = getHudComponent(type as import('@/types/hud').HudElementType)
  if (!Component) return null

  return (
    <div
      className="hud-canvas"
      style={{
        width: 200,
        opacity: 0.85,
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        pointerEvents: 'none',
      }}
    >
      <Component {...props} />
    </div>
  )
}
