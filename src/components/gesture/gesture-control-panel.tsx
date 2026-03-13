import { PanelHeader } from '@/components/layout/panel-header'
import { GestureVisualizer } from './gesture-visualizer'
import { ConnectionStatus } from './connection-status'
import { VideoPreview } from './video-preview'
import { CalibrationWizard } from './calibration-wizard'
import { useGestureStore } from '@/stores/gesture-store'
import { useCanvasStore } from '@/stores/canvas-store'
import { handleGesture } from '@/lib/gestures'
import {
  Gamepad2,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import type { GestureType } from '@/types/gesture'
import type { ReactNode } from 'react'

export function GestureControlPanel() {
  const fireGesture = useGestureStore((s) => s.fireGesture)
  const twistValue = useGestureStore((s) => s.twistValue)
  const setTwistValue = useGestureStore((s) => s.setTwistValue)
  const simulateMode = useCanvasStore((s) => s.simulateMode)

  const fire = (type: GestureType) => {
    fireGesture(type)
    handleGesture(type)
  }

  return (
    <div
      className="h-full flex flex-col"
      style={{ background: 'var(--color-background-secondary)' }}
    >
      <PanelHeader
        title="Gesture Controls"
        icon={<Gamepad2 size={14} />}
        actions={
          !simulateMode ? (
            <span
              style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 999,
                background: 'var(--color-surface)',
                color: 'var(--color-foreground-muted)',
              }}
            >
              Enable Simulate mode to use
            </span>
          ) : (
            <span
              style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 999,
                background: 'rgba(0, 255, 136, 0.1)',
                color: 'var(--color-success)',
                border: '1px solid rgba(0, 255, 136, 0.2)',
              }}
            >
              Active
            </span>
          )
        }
      />
      <div className="flex-1 flex items-center gap-8 px-6 overflow-hidden">
        {/* D-Pad */}
        <div className="flex flex-col items-center gap-1.5">
          <span
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--color-foreground-muted)',
              marginBottom: 2,
            }}
          >
            Navigation
          </span>
          <div className="grid grid-cols-3 gap-1" style={{ width: 108 }}>
            <div />
            <DpadButton
              icon={<ArrowUp size={15} />}
              onClick={() => fire('swipe-up')}
              disabled={!simulateMode}
            />
            <div />
            <DpadButton
              icon={<ArrowLeft size={15} />}
              onClick={() => fire('swipe-left')}
              disabled={!simulateMode}
            />
            <div
              className="flex items-center justify-center rounded-md"
              style={{
                width: 34,
                height: 34,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground-muted)',
                fontSize: 10,
              }}
            >
              ●
            </div>
            <DpadButton
              icon={<ArrowRight size={15} />}
              onClick={() => fire('swipe-right')}
              disabled={!simulateMode}
            />
            <div />
            <DpadButton
              icon={<ArrowDown size={15} />}
              onClick={() => fire('swipe-down')}
              disabled={!simulateMode}
            />
            <div />
          </div>
        </div>

        {/* Gesture Buttons */}
        <div className="flex flex-col gap-2">
          <span
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--color-foreground-muted)',
              marginBottom: 2,
            }}
          >
            Gestures
          </span>
          <GestureButton
            label="Index Pinch"
            gesture="index-pinch"
            onFire={fire}
            disabled={!simulateMode}
            color="var(--color-success)"
          />
          <GestureButton
            label="Middle Pinch"
            gesture="middle-pinch"
            onFire={fire}
            disabled={!simulateMode}
            color="var(--color-warning)"
          />
          <GestureButton
            label="Dbl Mid Pinch"
            gesture="double-middle-pinch"
            onFire={fire}
            disabled={!simulateMode}
            color="var(--color-destructive)"
          />
        </div>

        {/* Twist Slider */}
        <div className="flex flex-col gap-2 min-w-[160px]">
          <div className="flex items-center justify-between">
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: 'var(--color-foreground-muted)',
              }}
            >
              Twist
            </span>
            <span
              className="tabular-nums"
              style={{
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                color: 'var(--color-foreground-muted)',
              }}
            >
              {twistValue}°
            </span>
          </div>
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
            disabled={!simulateMode}
            className="w-full"
            style={{ accentColor: 'oklch(0.65 0.20 250)' }}
          />
        </div>

        {/* Visualizer */}
        <div className="flex-1 min-w-[200px] h-full py-2">
          <GestureVisualizer />
        </div>

        {/* Divider */}
        <div
          style={{
            width: 1,
            alignSelf: 'stretch',
            background: 'var(--color-border)',
            margin: '8px 0',
          }}
        />

        {/* Video Bridge & Calibration */}
        <div className="flex flex-col gap-3 py-2">
          <VideoPreview />
          <ConnectionStatus />
          <CalibrationWizard />
        </div>
      </div>
    </div>
  )
}

function DpadButton({
  icon,
  onClick,
  disabled,
}: {
  icon: ReactNode
  onClick: () => void
  disabled: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center rounded-md transition-all"
      style={{
        width: 34,
        height: 34,
        background: disabled ? 'var(--color-surface)' : 'var(--color-surface-hover)',
        color: disabled
          ? 'var(--color-foreground-muted)'
          : 'var(--color-foreground)',
        opacity: disabled ? 0.35 : 1,
        border: '1px solid var(--color-border)',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {icon}
    </button>
  )
}

function GestureButton({
  label,
  gesture,
  onFire,
  disabled,
  color,
}: {
  label: string
  gesture: GestureType
  onFire: (g: GestureType) => void
  disabled: boolean
  color: string
}) {
  return (
    <button
      onClick={() => onFire(gesture)}
      disabled={disabled}
      className="rounded-md font-medium transition-all"
      style={{
        padding: '7px 16px',
        fontSize: 12,
        background: disabled ? 'var(--color-surface)' : 'var(--color-surface)',
        color: disabled ? 'var(--color-foreground-muted)' : color,
        border: `1px solid ${disabled ? 'var(--color-border)' : color}`,
        opacity: disabled ? 0.35 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  )
}
