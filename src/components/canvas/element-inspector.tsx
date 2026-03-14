import { useCanvasStore } from '@/stores/canvas-store'
import { Trash2, Layers, Move, Maximize2, Columns, Pin } from 'lucide-react'

export function ElementInspector() {
  const { app, activeScreenId, selectedElementId, updateElement, moveElement, resizeElement, setElementLayer, removeElement, removeElementFromGrid, setSelectedElement, setElementColSpan, toggleStickyHeader } = useCanvasStore()

  const screen = app.screens.find((s) => s.id === activeScreenId)
  const element = screen?.elements.find((e) => e.id === selectedElementId)

  if (!element || !activeScreenId) return null

  const isGridMode = screen?.layoutMode === 'grid' && !!screen.grid
  const isSticky = isGridMode && screen.grid!.stickyHeaderIds.includes(element.id)

  // Find element's grid cell info
  let gridRowIndex = -1
  let gridColSpan = 1
  if (isGridMode && screen.grid) {
    for (let r = 0; r < screen.grid.rows.length; r++) {
      const cell = screen.grid.rows[r].cells.find((c) => c.elementId === element.id)
      if (cell) {
        gridRowIndex = r
        gridColSpan = cell.colSpan
        break
      }
    }
  }

  const updateProp = (key: string, value: unknown) => {
    updateElement(activeScreenId, element.id, {
      props: { ...element.props, [key]: value },
    })
  }

  return (
    <div
      className="shrink-0 overflow-auto"
      style={{
        borderTop: '1px solid var(--color-border)',
        background: 'var(--color-background-secondary)',
        maxHeight: 200,
      }}
    >
      <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <span
            className="rounded font-mono"
            style={{
              padding: '1px 6px',
              fontSize: 10,
              background: 'var(--color-primary)',
              color: '#fff',
            }}
          >
            {element.type}
          </span>
          <span style={{ fontSize: 10, color: 'var(--color-foreground-muted)', fontFamily: 'var(--font-mono)' }}>
            {element.id.slice(0, 8)}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              if (isGridMode) {
                removeElementFromGrid(activeScreenId, element.id)
              } else {
                removeElement(activeScreenId, element.id)
              }
              setSelectedElement(null)
            }}
            className="p-1 rounded"
            style={{ color: 'var(--color-destructive)' }}
            title="Delete element"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 px-3 py-2" style={{ fontSize: 11 }}>
        {isGridMode ? (
          <>
            {/* Grid: Column Span */}
            {!isSticky && gridRowIndex >= 0 && (
              <InspectorGroup icon={<Columns size={11} />} label="Span">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setElementColSpan(activeScreenId, element.id, gridColSpan - 1)}
                    disabled={gridColSpan <= 1}
                    className="rounded"
                    style={{
                      width: 20, height: 20,
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-foreground)',
                      fontSize: 11,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: gridColSpan <= 1 ? 0.3 : 1,
                    }}
                  >
                    −
                  </button>
                  <span className="tabular-nums" style={{ width: 16, textAlign: 'center', color: 'var(--color-foreground)' }}>
                    {gridColSpan}
                  </span>
                  <button
                    onClick={() => setElementColSpan(activeScreenId, element.id, gridColSpan + 1)}
                    disabled={gridColSpan >= (screen?.grid?.maxColumns ?? 4)}
                    className="rounded"
                    style={{
                      width: 20, height: 20,
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-foreground)',
                      fontSize: 11,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: gridColSpan >= (screen?.grid?.maxColumns ?? 4) ? 0.3 : 1,
                    }}
                  >
                    +
                  </button>
                </div>
              </InspectorGroup>
            )}

            {/* Grid: Row index (read-only) */}
            {!isSticky && gridRowIndex >= 0 && (
              <InspectorGroup label="Row">
                <span className="tabular-nums" style={{ color: 'var(--color-foreground)' }}>
                  {gridRowIndex + 1}
                </span>
              </InspectorGroup>
            )}

            {/* Sticky header toggle */}
            <InspectorGroup icon={<Pin size={11} />} label="Sticky">
              <button
                onClick={() => toggleStickyHeader(activeScreenId, element.id)}
                className="rounded"
                style={{
                  padding: '2px 8px',
                  fontSize: 10,
                  background: isSticky ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: isSticky ? '#fff' : 'var(--color-foreground-muted)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {isSticky ? 'On' : 'Off'}
              </button>
            </InspectorGroup>
          </>
        ) : (
          <>
            {/* Position */}
            <InspectorGroup icon={<Move size={11} />} label="Position">
              <NumberInput label="X" value={element.position.x} onChange={(v) => moveElement(activeScreenId, element.id, { x: v, y: element.position.y })} />
              <NumberInput label="Y" value={element.position.y} onChange={(v) => moveElement(activeScreenId, element.id, { x: element.position.x, y: v })} />
            </InspectorGroup>

            {/* Size */}
            <InspectorGroup icon={<Maximize2 size={11} />} label="Size">
              <NumberInput label="W" value={element.size.width} onChange={(v) => resizeElement(activeScreenId, element.id, { width: v, height: element.size.height })} />
              <NumberInput label="H" value={element.size.height} onChange={(v) => resizeElement(activeScreenId, element.id, { width: element.size.width, height: v })} />
            </InspectorGroup>
          </>
        )}

        {/* Layer */}
        <InspectorGroup icon={<Layers size={11} />} label="Layer">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setElementLayer(activeScreenId, element.id, element.layer - 1)}
              disabled={element.layer <= 0}
              className="rounded"
              style={{
                width: 20, height: 20,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground)',
                fontSize: 11,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: element.layer <= 0 ? 0.3 : 1,
              }}
            >
              −
            </button>
            <span className="tabular-nums" style={{ width: 16, textAlign: 'center', color: 'var(--color-foreground)' }}>
              {element.layer}
            </span>
            <button
              onClick={() => setElementLayer(activeScreenId, element.id, element.layer + 1)}
              disabled={element.layer >= 4}
              className="rounded"
              style={{
                width: 20, height: 20,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground)',
                fontSize: 11,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: element.layer >= 4 ? 0.3 : 1,
              }}
            >
              +
            </button>
          </div>
        </InspectorGroup>

        {/* Common text prop */}
        {typeof element.props.text === 'string' && (
          <InspectorGroup label="Text">
            <input
              value={element.props.text as string}
              onChange={(e) => updateProp('text', e.target.value)}
              className="rounded"
              style={{
                width: 120,
                padding: '3px 6px',
                fontSize: 11,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground)',
                outline: 'none',
              }}
            />
          </InspectorGroup>
        )}

        {typeof element.props.label === 'string' && (
          <InspectorGroup label="Label">
            <input
              value={element.props.label as string}
              onChange={(e) => updateProp('label', e.target.value)}
              className="rounded"
              style={{
                width: 120,
                padding: '3px 6px',
                fontSize: 11,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground)',
                outline: 'none',
              }}
            />
          </InspectorGroup>
        )}

        {typeof element.props.fontSize === 'number' && (
          <InspectorGroup label="Font">
            <NumberInput label="px" value={element.props.fontSize as number} onChange={(v) => updateProp('fontSize', v)} min={8} max={72} />
          </InspectorGroup>
        )}

        {typeof element.props.value === 'number' && element.type === 'progress' && (
          <InspectorGroup label="Value">
            <NumberInput label="%" value={element.props.value as number} onChange={(v) => updateProp('value', v)} min={0} max={100} />
          </InspectorGroup>
        )}
      </div>
    </div>
  )
}

function InspectorGroup({ icon, label, children }: { icon?: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5">
      {icon && <span style={{ color: 'var(--color-foreground-muted)' }}>{icon}</span>}
      <span style={{ color: 'var(--color-foreground-muted)', fontSize: 10, minWidth: 28 }}>{label}</span>
      <div className="flex items-center gap-1">{children}</div>
    </div>
  )
}

function NumberInput({ label, value, onChange, min = 0, max = 600 }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      <span style={{ fontSize: 9, color: 'var(--color-foreground-muted)' }}>{label}</span>
      <input
        type="number"
        value={Math.round(value)}
        onChange={(e) => {
          const v = parseInt(e.target.value, 10)
          if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)))
        }}
        className="rounded tabular-nums"
        style={{
          width: 48,
          padding: '2px 4px',
          fontSize: 11,
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          color: 'var(--color-foreground)',
          outline: 'none',
          textAlign: 'right',
        }}
      />
    </div>
  )
}
