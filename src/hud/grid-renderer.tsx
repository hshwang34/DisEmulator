import { useRef } from 'react'
import { useDraggable, useDroppable } from '@dnd-kit/core'
import type { HudScreen, HudElement } from '@/types/hud'
import { getHudComponent } from './registry'
import { isFocusable } from '@/lib/focus-navigation'

interface GridRendererProps {
  screen: HudScreen
  interactive?: boolean
  selectedElementId?: string | null
  focusedElementId?: string | null
  onSelectElement?: (id: string | null) => void
}

export function GridRenderer({
  screen,
  interactive = false,
  selectedElementId,
  focusedElementId,
  onSelectElement,
}: GridRendererProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const grid = screen.grid
  if (!grid) return null

  const elementsById = new Map(screen.elements.map((el) => [el.id, el]))

  // Render sticky headers
  const stickyElements = grid.stickyHeaderIds
    .map((id) => elementsById.get(id))
    .filter((el): el is HudElement => !!el)

  // Calculate sticky header height
  let stickyHeight = 0
  if (stickyElements.length > 0) {
    stickyHeight = stickyElements.reduce(
      (h, el) => h + el.size.height + 8,
      grid.padding
    )
  } else {
    stickyHeight = grid.padding
  }

  const scrollAreaHeight = 600 - stickyHeight

  return (
    <div style={{ width: 600, height: 600, position: 'relative', overflow: 'hidden' }}>
      {/* Sticky header area */}
      {stickyElements.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: `${grid.padding}px ${grid.padding}px 0`,
          }}
        >
          {stickyElements.map((el) => {
            const Component = getHudComponent(el.type)
            if (!Component) return null
            return (
              <div
                key={el.id}
                data-element-id={el.id}
                onClick={interactive ? (e) => {
                  e.stopPropagation()
                  onSelectElement?.(el.id)
                } : undefined}
                style={{
                  width: '100%',
                  height: el.size.height,
                  marginBottom: 8,
                  cursor: interactive ? 'pointer' : 'default',
                  borderRadius: 'var(--hud-radius-md)',
                  outline: interactive && selectedElementId === el.id
                    ? '2px solid var(--hud-accent)'
                    : 'none',
                  outlineOffset: 2,
                }}
              >
                <Component {...el.props} />
              </div>
            )
          })}
        </div>
      )}

      {/* Scrollable grid area */}
      <div
        ref={scrollRef}
        style={{
          position: 'absolute',
          top: stickyHeight,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          maxHeight: scrollAreaHeight,
          scrollbarWidth: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: grid.gap,
            padding: `0 ${grid.padding}px ${grid.padding}px`,
          }}
        >
          {grid.rows.map((row, rowIndex) => (
            <GridRowView
              key={row.id}
              rowId={row.id}
              rowIndex={rowIndex}
              maxColumns={grid.maxColumns}
              columnGap={grid.columnGap}
              height={row.height}
              cells={row.cells}
              elementsById={elementsById}
              interactive={interactive}
              selectedElementId={selectedElementId}
              focusedElementId={focusedElementId}
              onSelectElement={onSelectElement}
              screenId={screen.id}
            />
          ))}

          {/* Drop zone for new row at bottom */}
          {interactive && (
            <RowDropZone
              droppableId={`grid-new-row-${screen.id}`}
              isEmpty={grid.rows.length === 0}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/** A single grid row with droppable zones between cells */
function GridRowView({
  rowId,
  rowIndex,
  maxColumns,
  columnGap,
  height,
  cells,
  elementsById,
  interactive,
  selectedElementId,
  focusedElementId,
  onSelectElement,
  screenId,
}: {
  rowId: string
  rowIndex: number
  maxColumns: number
  columnGap: number
  height?: number
  cells: { elementId: string; colSpan: number }[]
  elementsById: Map<string, HudElement>
  interactive: boolean
  selectedElementId?: string | null
  focusedElementId?: string | null
  onSelectElement?: (id: string | null) => void
  screenId: string
}) {
  // Make the row itself a drop target (for dropping elements into it)
  const { setNodeRef: setRowDropRef, isOver: isRowOver } = useDroppable({
    id: `grid-row-${rowId}`,
    data: { type: 'grid-row', rowId, screenId },
  })

  return (
    <div
      ref={interactive ? setRowDropRef : undefined}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${maxColumns}, 1fr)`,
        gap: columnGap,
        ...(height ? { minHeight: height } : {}),
        borderRadius: 8,
        outline: isRowOver ? '2px dashed var(--hud-accent)' : 'none',
        outlineOffset: 2,
        transition: 'outline 0.15s ease',
      }}
    >
      {cells.map((cell, cellIndex) => {
        const el = elementsById.get(cell.elementId)
        if (!el) return null

        const isFocused = focusedElementId === el.id
        const canFocus = isFocusable(el)
        const Component = getHudComponent(el.type)
        if (!Component) return null

        if (interactive) {
          return (
            <DraggableGridCell
              key={el.id}
              elementId={el.id}
              screenId={screenId}
              rowId={rowId}
              cellIndex={cellIndex}
              colSpan={cell.colSpan}
              isSelected={selectedElementId === el.id}
              height={height ?? el.size.height}
              onSelect={() => onSelectElement?.(el.id)}
            >
              <Component {...el.props} />
            </DraggableGridCell>
          )
        }

        return (
          <div
            key={el.id}
            style={{
              gridColumn: `span ${cell.colSpan}`,
              boxShadow: isFocused ? 'var(--hud-focus-ring)' : 'none',
              background: isFocused ? 'var(--hud-focus-bg)' : undefined,
              borderRadius: isFocused ? 'var(--hud-radius-md)' : undefined,
              transition: 'box-shadow 0.15s ease, background 0.15s ease',
              opacity: focusedElementId && !isFocused && !canFocus ? 0.7 : 1,
              minHeight: height ?? el.size.height,
            }}
          >
            <Component {...el.props} focused={isFocused} />
          </div>
        )
      })}
    </div>
  )
}

/** A draggable + droppable grid cell — wraps each element in interactive mode */
function DraggableGridCell({
  elementId,
  screenId,
  rowId,
  cellIndex,
  colSpan,
  isSelected,
  height,
  onSelect,
  children,
}: {
  elementId: string
  screenId: string
  rowId: string
  cellIndex: number
  colSpan: number
  isSelected: boolean
  height: number
  onSelect: () => void
  children: React.ReactNode
}) {
  const { attributes, listeners, setNodeRef: setDragRef, transform, isDragging } = useDraggable({
    id: `grid-cell-${elementId}`,
    data: {
      source: 'grid-cell',
      elementId,
      screenId,
      rowId,
      cellIndex,
    },
  })

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `grid-drop-${elementId}`,
    data: {
      type: 'grid-cell',
      elementId,
      screenId,
      rowId,
      cellIndex,
    },
  })

  return (
    <div
      ref={(node) => {
        setDragRef(node)
        setDropRef(node)
      }}
      {...listeners}
      {...attributes}
      data-element-id={elementId}
      style={{
        gridColumn: `span ${colSpan}`,
        cursor: isDragging ? 'grabbing' : 'grab',
        borderRadius: 'var(--hud-radius-md)',
        outline: isOver
          ? '2px dashed var(--hud-accent)'
          : isSelected
            ? '2px solid var(--hud-accent)'
            : 'none',
        outlineOffset: 2,
        minHeight: height,
        transform: transform
          ? `translate(${transform.x}px, ${transform.y}px)`
          : undefined,
        opacity: isDragging ? 0.3 : 1,
        transition: isDragging ? 'none' : 'opacity 0.15s ease, outline 0.1s ease',
        zIndex: isDragging ? 100 : undefined,
        position: 'relative',
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      {children}
    </div>
  )
}

/** Drop zone for adding a new row (appears at the bottom of the grid) */
function RowDropZone({ droppableId, isEmpty }: { droppableId: string; isEmpty: boolean }) {
  const { setNodeRef, isOver } = useDroppable({
    id: droppableId,
    data: { type: 'grid-new-row' },
  })

  return (
    <div
      ref={setNodeRef}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: isEmpty ? 120 : 40,
        border: isOver
          ? '2px dashed var(--hud-accent)'
          : '2px dashed rgba(255,255,255,0.1)',
        borderRadius: 'var(--hud-radius-md)',
        color: 'var(--hud-foreground-secondary)',
        fontFamily: 'var(--hud-font)',
        fontSize: 12,
        background: isOver ? 'rgba(0, 255, 136, 0.05)' : 'transparent',
        transition: 'all 0.15s ease',
      }}
    >
      {isEmpty ? 'Drag elements here' : isOver ? 'Drop to add new row' : ''}
    </div>
  )
}
