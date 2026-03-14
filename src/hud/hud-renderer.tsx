import type { HudScreen } from '@/types/hud'
import { getHudComponent } from './registry'
import { CanvasElement } from '@/components/canvas/canvas-element'
import { isFocusable } from '@/lib/focus-navigation'
import { GridRenderer } from './grid-renderer'

interface HudRendererProps {
  screen: HudScreen | null
  screenId?: string
  interactive?: boolean
  selectedElementId?: string | null
  focusedElementId?: string | null
  onSelectElement?: (id: string | null) => void
}

export function HudRenderer({ screen, interactive = false, selectedElementId, focusedElementId, onSelectElement }: HudRendererProps) {
  if (!screen) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--hud-foreground-secondary)',
          fontFamily: 'var(--hud-font)',
          fontSize: 14,
        }}
      >
        No screen selected
      </div>
    )
  }

  // Grid layout mode
  if (screen.layoutMode === 'grid' && screen.grid) {
    return (
      <GridRenderer
        screen={screen}
        interactive={interactive}
        selectedElementId={selectedElementId}
        focusedElementId={focusedElementId}
        onSelectElement={onSelectElement}
      />
    )
  }

  // Interactive mode: use CanvasElement with Moveable
  if (interactive) {
    return (
      <>
        {screen.elements.map((el) => (
          <CanvasElement
            key={el.id}
            element={el}
            screenId={screen.id}
            isSelected={selectedElementId === el.id}
            interactive={true}
          />
        ))}
      </>
    )
  }

  // Simulate mode: lightweight rendering without Moveable
  const layerGroups = new Map<number, typeof screen.elements>()
  for (const el of screen.elements) {
    const layer = el.layer ?? 0
    if (!layerGroups.has(layer)) layerGroups.set(layer, [])
    layerGroups.get(layer)!.push(el)
  }

  const sortedLayers = [...layerGroups.entries()].sort(([a], [b]) => a - b)

  return (
    <>
      {sortedLayers.map(([layer, elements]) => (
        <div
          key={layer}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: layer * 10,
            pointerEvents: 'none',
            ...(layer > 0 && { filter: `brightness(${1 + layer * 0.03})` }),
          }}
        >
          {elements.map((el) => {
            const Component = getHudComponent(el.type)
            if (!Component) return null
            const shadowLevel = layer > 0 ? `var(--hud-shadow-${layer})` : 'none'
            const isFocused = focusedElementId === el.id
            const canFocus = isFocusable(el)
            return (
              <div
                key={el.id}
                style={{
                  position: 'absolute',
                  left: el.position.x,
                  top: el.position.y,
                  width: el.size.width,
                  height: el.size.height,
                  boxShadow: isFocused
                    ? 'var(--hud-focus-ring)'
                    : shadowLevel,
                  background: isFocused ? 'var(--hud-focus-bg)' : undefined,
                  borderRadius: isFocused ? 'var(--hud-radius-md)' : undefined,
                  pointerEvents: 'auto',
                  transition: 'box-shadow 0.15s ease, background 0.15s ease',
                  // Dim non-focusable elements slightly when something is focused
                  opacity: focusedElementId && !isFocused && !canFocus ? 0.7 : 1,
                }}
              >
                <Component {...el.props} focused={isFocused} />
              </div>
            )
          })}
        </div>
      ))}
    </>
  )
}
