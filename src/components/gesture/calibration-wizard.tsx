import { useGestureStore } from '@/stores/gesture-store'
import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'

export function CalibrationWizard() {
  const { calibration, setCalibration } = useGestureStore()
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex flex-col gap-1.5">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5"
        style={{
          fontSize: 11,
          fontWeight: 500,
          color: 'var(--color-foreground-muted)',
        }}
      >
        <SlidersHorizontal size={11} />
        Calibration
      </button>

      {expanded && (
        <div className="flex flex-col gap-2" style={{ fontSize: 10 }}>
          <CalSlider
            label="Pinch sensitivity"
            value={calibration.pinchThreshold}
            min={0.01}
            max={0.15}
            step={0.005}
            onChange={(v) => setCalibration({ pinchThreshold: v })}
          />
          <CalSlider
            label="Swipe sensitivity"
            value={calibration.swipeVelocity}
            min={0.05}
            max={0.6}
            step={0.01}
            onChange={(v) => setCalibration({ swipeVelocity: v })}
          />
          <CalSlider
            label="Twist angle"
            value={calibration.twistAngle}
            min={5}
            max={45}
            step={1}
            onChange={(v) => setCalibration({ twistAngle: v })}
          />
          <button
            onClick={() =>
              setCalibration({
                pinchThreshold: 0.05,
                swipeVelocity: 0.3,
                twistAngle: 15,
              })
            }
            className="rounded"
            style={{
              padding: '3px 8px',
              fontSize: 10,
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-foreground-muted)',
              alignSelf: 'flex-start',
            }}
          >
            Reset defaults
          </button>
        </div>
      )}
    </div>
  )
}

function CalSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <span style={{ minWidth: 80, color: 'var(--color-foreground-muted)' }}>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1"
        style={{ accentColor: 'oklch(0.65 0.20 250)' }}
      />
      <span
        className="tabular-nums"
        style={{
          minWidth: 32,
          textAlign: 'right',
          fontFamily: 'var(--font-mono)',
          color: 'var(--color-foreground-muted)',
        }}
      >
        {value.toFixed(step < 1 ? 2 : 0)}
      </span>
    </div>
  )
}
