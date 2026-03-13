import { useCanvasStore } from '@/stores/canvas-store'
import { HudRenderer } from '@/hud/hud-renderer'
import { DropZone } from './drop-zone'
import { useRef, useEffect, useState, useCallback } from 'react'
import '@/hud/hud-tokens.css'

export function CanvasViewport() {
  const {
    app,
    activeScreenId,
    selectedElementId,
    focusedElementId,
    zoom,
    showGrid,
    simulateMode,
    setSelectedElement,
    arBackgroundUrl,
    hudOpacity,
  } = useCanvasStore()
  const activeScreen =
    app.screens.find((s) => s.id === activeScreenId) ?? null
  const containerRef = useRef<HTMLDivElement>(null)
  const [autoScale, setAutoScale] = useState(1)

  const updateAutoScale = useCallback(() => {
    if (!containerRef.current) return
    const { clientWidth, clientHeight } = containerRef.current
    const padding = 32
    const scaleX = (clientWidth - padding) / 600
    const scaleY = (clientHeight - padding) / 600
    setAutoScale(Math.min(scaleX, scaleY, 1))
  }, [])

  useEffect(() => {
    updateAutoScale()
    const observer = new ResizeObserver(updateAutoScale)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [updateAutoScale])

  const effectiveScale = autoScale * zoom

  return (
    <div
      ref={containerRef}
      className="flex-1 flex items-center justify-center overflow-hidden"
      style={{ position: 'relative' }}
    >
      {arBackgroundUrl && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            backgroundImage: `url(${arBackgroundUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      <DropZone style={{ position: 'relative', zIndex: 1 }}>
        <div
          className="hud-canvas"
          onClick={() => !simulateMode && setSelectedElement(null)}
          style={{
            width: 600,
            height: 600,
            background: activeScreen?.background || 'transparent',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: 12,
            position: 'relative',
            overflow: 'hidden',
            transform: `scale(${effectiveScale})`,
            transformOrigin: 'center center',
            boxShadow:
              '0 0 0 5px rgba(255,255,255,0.6)',
            transformStyle: 'preserve-3d',
            flexShrink: 0,
            opacity: hudOpacity,
          }}
        >
          {/* Grid overlay */}
          {showGrid && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
          <HudRenderer
            screen={activeScreen}
            interactive={!simulateMode}
            selectedElementId={selectedElementId}
            focusedElementId={simulateMode ? focusedElementId : null}
            onSelectElement={setSelectedElement}
          />
          {!activeScreen && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                color: 'var(--hud-foreground-secondary)',
                fontFamily: 'var(--hud-font)',
              }}
            >
              <div style={{ fontSize: 32, opacity: 0.3 }}>👓</div>
              <div style={{ fontSize: 14 }}>DisEmulator</div>
              <div style={{ fontSize: 11, opacity: 0.5 }}>600 x 600 HUD Canvas</div>
              <div style={{ fontSize: 11, opacity: 0.4, marginTop: 8 }}>
                Use chat to generate screens or add elements from the flow panel
              </div>
            </div>
          )}
        </div>
      </DropZone>
    </div>
  )
}
