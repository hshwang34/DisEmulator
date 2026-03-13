import { useRef, useEffect, useCallback } from 'react'
import Moveable from 'react-moveable'
import { useCanvasStore } from '@/stores/canvas-store'
import type { HudElement } from '@/types/hud'
import { getHudComponent } from '@/hud/registry'

interface CanvasElementProps {
  element: HudElement
  screenId: string
  isSelected: boolean
  interactive: boolean
}

export function CanvasElement({ element, screenId, isSelected, interactive }: CanvasElementProps) {
  const targetRef = useRef<HTMLDivElement>(null)
  const { setSelectedElement, moveElement, resizeElement, removeElement } = useCanvasStore()

  const Component = getHudComponent(element.type)

  // Handle keyboard delete
  useEffect(() => {
    if (!isSelected) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (document.activeElement?.tagName === 'INPUT') return
        removeElement(screenId, element.id)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSelected, screenId, element.id, removeElement])

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!interactive) return
    e.stopPropagation()
    setSelectedElement(element.id)
  }, [interactive, element.id, setSelectedElement])

  if (!Component) return null

  const shadowLevel = element.layer > 0 ? `var(--hud-shadow-${element.layer})` : 'none'

  return (
    <>
      <div
        ref={targetRef}
        data-element-id={element.id}
        onClick={handleClick}
        className="canvas-element"
        style={{
          position: 'absolute',
          left: element.position.x,
          top: element.position.y,
          width: element.size.width,
          height: element.size.height,
          boxShadow: shadowLevel,
          cursor: interactive ? 'pointer' : 'default',
          zIndex: element.layer * 10,
          filter: element.layer > 0 ? `brightness(${1 + element.layer * 0.03})` : undefined,
        }}
      >
        <Component {...element.props} />
        {/* Layer badge */}
        {isSelected && element.layer > 0 && (
          <div
            style={{
              position: 'absolute',
              top: -8,
              right: -8,
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: 'var(--hud-accent)',
              color: '#000',
              fontSize: 9,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 100,
            }}
          >
            {element.layer}
          </div>
        )}
      </div>

      {/* Moveable controls for selected element */}
      {isSelected && interactive && targetRef.current && (
        <Moveable
          target={targetRef.current}
          draggable={true}
          resizable={true}
          snappable={true}
          bounds={{ left: 0, top: 0, right: 600, bottom: 600 }}
          snapDirections={{ top: true, left: true, bottom: true, right: true, center: true, middle: true }}
          elementSnapDirections={{ top: true, left: true, bottom: true, right: true, center: true, middle: true }}
          snapThreshold={5}
          onDrag={(e) => {
            e.target.style.left = `${e.left}px`
            e.target.style.top = `${e.top}px`
          }}
          onDragEnd={(e) => {
            const left = parseFloat(e.target.style.left) || 0
            const top = parseFloat(e.target.style.top) || 0
            moveElement(screenId, element.id, {
              x: Math.round(Math.max(0, Math.min(600 - element.size.width, left))),
              y: Math.round(Math.max(0, Math.min(600 - element.size.height, top))),
            })
          }}
          onResize={(e) => {
            e.target.style.width = `${e.width}px`
            e.target.style.height = `${e.height}px`
            e.target.style.left = `${e.drag.left}px`
            e.target.style.top = `${e.drag.top}px`
          }}
          onResizeEnd={(e) => {
            const width = parseFloat(e.target.style.width) || element.size.width
            const height = parseFloat(e.target.style.height) || element.size.height
            const left = parseFloat(e.target.style.left) || element.position.x
            const top = parseFloat(e.target.style.top) || element.position.y
            resizeElement(screenId, element.id, {
              width: Math.round(Math.max(20, Math.min(600, width))),
              height: Math.round(Math.max(10, Math.min(600, height))),
            })
            moveElement(screenId, element.id, {
              x: Math.round(Math.max(0, left)),
              y: Math.round(Math.max(0, top)),
            })
          }}
          renderDirections={['nw', 'ne', 'sw', 'se', 'n', 's', 'e', 'w']}
          edge={false}
          origin={false}
        />
      )}
    </>
  )
}
