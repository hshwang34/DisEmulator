import { useCanvasStore } from '@/stores/canvas-store'
import { useGestureStore } from '@/stores/gesture-store'
import { HudRenderer } from '@/hud/hud-renderer'
import { handleGesture } from '@/lib/gestures'
import { useRef, useEffect, useState, useCallback } from 'react'
import {
  X,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import type { GestureType } from '@/types/gesture'
import '@/hud/hud-tokens.css'

export function PresentMode() {
  const { app, activeScreenId, focusedElementId, setPresentMode, arBackgroundUrl, hudOpacity } = useCanvasStore()
  const fireGesture = useGestureStore((s) => s.fireGesture)
  const twistValue = useGestureStore((s) => s.twistValue)
  const setTwistValue = useGestureStore((s) => s.setTwistValue)

  const activeScreen =
    app.screens.find((s) => s.id === activeScreenId) ?? null

  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  const updateScale = useCallback(() => {
    if (!containerRef.current) return
    const { clientWidth, clientHeight } = containerRef.current
    // Reserve space for the controls bar (~80px) and some padding
    const availableHeight = clientHeight - 100
    const padding = 48
    const scaleX = (clientWidth - padding) / 600
    const scaleY = (availableHeight - padding) / 600
    setScale(Math.min(scaleX, scaleY, 1.5))
  }, [])

  useEffect(() => {
    updateScale()
    const observer = new ResizeObserver(updateScale)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [updateScale])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPresentMode(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPresentMode])

  const fire = (type: GestureType) => {
    fireGesture(type)
    handleGesture(type)
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: arBackgroundUrl ? `url(${arBackgroundUrl}) center/cover` : '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Close button */}
      <button
        onClick={() => setPresentMode(false)}
        title="Exit present mode (ESC)"
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          zIndex: 10,
          width: 36,
          height: 36,
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.12)',
          background: 'rgba(255,255,255,0.06)',
          color: 'rgba(255,255,255,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <X size={18} />
      </button>

      {/* Canvas */}
      <div
        className="hud-canvas"
        style={{
          width: 600,
          height: 600,
          background: activeScreen?.background || 'transparent',
          borderRadius: 16,
          position: 'relative',
          overflow: 'hidden',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          boxShadow:
            '0 0 0 1px rgba(255,255,255,0.08), 0 16px 64px rgba(0,0,0,0.7)',
          flexShrink: 0,
          opacity: hudOpacity,
        }}
      >
        <HudRenderer screen={activeScreen} interactive={false} focusedElementId={focusedElementId} />
      </div>

      {/* Compact controls bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          marginTop: 20,
          padding: '10px 24px',
          borderRadius: 12,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* D-Pad */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <PresentButton onClick={() => fire('swipe-left')}>
            <ArrowLeft size={14} />
          </PresentButton>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <PresentButton onClick={() => fire('swipe-up')}>
              <ArrowUp size={14} />
            </PresentButton>
            <PresentButton onClick={() => fire('swipe-down')}>
              <ArrowDown size={14} />
            </PresentButton>
          </div>
          <PresentButton onClick={() => fire('swipe-right')}>
            <ArrowRight size={14} />
          </PresentButton>
        </div>

        <BarDivider />

        {/* Gesture buttons */}
        <div style={{ display: 'flex', gap: 6 }}>
          <GestureChip
            label="Index Pinch"
            color="#00FF88"
            onClick={() => fire('index-pinch')}
          />
          <GestureChip
            label="Middle Pinch"
            color="#FFAA00"
            onClick={() => fire('middle-pinch')}
          />
          <GestureChip
            label="Dbl Mid"
            color="#FF4466"
            onClick={() => fire('double-middle-pinch')}
          />
        </div>

        <BarDivider />

        {/* Twist */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              whiteSpace: 'nowrap',
            }}
          >
            Twist
          </span>
          <input
            type="range"
            min={-180}
            max={180}
            value={twistValue}
            onChange={(e) => {
              const val = Number(e.target.value)
              setTwistValue(val)
              fire('twist')
            }}
            style={{
              width: 100,
              accentColor: 'oklch(0.65 0.20 250)',
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontFamily: 'monospace',
              color: 'rgba(255,255,255,0.4)',
              width: 36,
              textAlign: 'right',
            }}
          >
            {twistValue}&deg;
          </span>
        </div>
      </div>
    </div>
  )
}

function PresentButton({
  children,
  onClick,
}: {
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 32,
        height: 32,
        borderRadius: 6,
        border: '1px solid rgba(255,255,255,0.12)',
        background: 'rgba(255,255,255,0.06)',
        color: 'rgba(255,255,255,0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  )
}

function GestureChip({
  label,
  color,
  onClick,
}: {
  label: string
  color: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 12px',
        fontSize: 11,
        fontWeight: 500,
        borderRadius: 6,
        border: `1px solid ${color}44`,
        background: `${color}11`,
        color,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  )
}

function BarDivider() {
  return (
    <div
      style={{
        width: 1,
        height: 28,
        background: 'rgba(255,255,255,0.1)',
      }}
    />
  )
}
