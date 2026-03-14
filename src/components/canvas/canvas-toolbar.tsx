import { useRef, useState } from 'react'
import { useCanvasStore } from '@/stores/canvas-store'
import { Download, Grid3x3, ImageOff, ImagePlus, LayoutGrid, Maximize, Move, Play, Share2, Square, ZoomIn, ZoomOut } from 'lucide-react'
import { toPng } from 'html-to-image'
import { generateShareUrl } from '@/lib/share'

export function CanvasToolbar() {
  const { zoom, setZoom, showGrid, toggleGrid, simulateMode, toggleSimulateMode, setPresentMode, app, activeScreenId, arBackgroundUrl, hudOpacity, setArBackground, setHudOpacity, setScreenLayoutMode } =
    useCanvasStore()
  const activeScreen = app.screens.find((s) => s.id === activeScreenId)
  const isGridMode = activeScreen?.layoutMode === 'grid'
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div
      className="flex items-center gap-1 px-4 shrink-0"
      style={{
        height: 36,
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-background)',
      }}
    >
      {/* Zoom controls */}
      <ToolbarButton
        onClick={() => setZoom(zoom - 0.1)}
        title="Zoom out"
      >
        <ZoomOut size={14} />
      </ToolbarButton>
      <button
        onClick={() => setZoom(1)}
        className="tabular-nums font-medium rounded px-1.5"
        style={{
          fontSize: 11,
          color: 'var(--color-foreground-muted)',
          minWidth: 42,
          textAlign: 'center',
          height: 26,
          background: 'var(--color-surface)',
        }}
        title="Reset zoom"
      >
        {Math.round(zoom * 100)}%
      </button>
      <ToolbarButton
        onClick={() => setZoom(zoom + 0.1)}
        title="Zoom in"
      >
        <ZoomIn size={14} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        onClick={toggleGrid}
        active={showGrid}
        title="Toggle grid overlay"
      >
        <Grid3x3 size={14} />
      </ToolbarButton>

      {activeScreen && (
        <ToolbarButton
          onClick={() => {
            if (activeScreenId) {
              setScreenLayoutMode(activeScreenId, isGridMode ? 'freeform' : 'grid')
            }
          }}
          active={isGridMode}
          title={isGridMode ? 'Switch to freeform layout' : 'Switch to grid layout'}
        >
          {isGridMode ? <LayoutGrid size={14} /> : <Move size={14} />}
        </ToolbarButton>
      )}

      <Divider />

      {/* AR Background controls */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (!file) return
          const reader = new FileReader()
          reader.onload = () => setArBackground(reader.result as string)
          reader.readAsDataURL(file)
          e.target.value = ''
        }}
      />
      <ToolbarButton
        onClick={() => fileInputRef.current?.click()}
        active={!!arBackgroundUrl}
        title="Upload AR background"
      >
        <ImagePlus size={14} />
      </ToolbarButton>
      {arBackgroundUrl && (
        <>
          <ToolbarButton
            onClick={() => setArBackground(null)}
            title="Clear AR background"
          >
            <ImageOff size={14} />
          </ToolbarButton>
          <div className="flex items-center gap-1.5" style={{ marginLeft: 2 }}>
            <input
              type="range"
              min={10}
              max={100}
              value={Math.round(hudOpacity * 100)}
              onChange={(e) => setHudOpacity(Number(e.target.value) / 100)}
              style={{ width: 64, accentColor: 'oklch(0.65 0.20 250)' }}
              title="HUD opacity"
            />
            <span
              style={{
                fontSize: 10,
                color: 'var(--color-foreground-muted)',
                fontFamily: 'monospace',
                minWidth: 28,
                textAlign: 'right',
              }}
            >
              {Math.round(hudOpacity * 100)}%
            </span>
          </div>
        </>
      )}

      <Divider />

      <ToolbarButton
        onClick={() => {
          const node = document.querySelector<HTMLElement>('.hud-canvas')
          if (!node) return
          toPng(node, { width: 600, height: 600, pixelRatio: 1 }).then(
            (dataUrl) => {
              const link = document.createElement('a')
              link.download = `hud-export-${Date.now()}.png`
              link.href = dataUrl
              link.click()
            }
          )
        }}
        title="Export as PNG"
      >
        <Download size={14} />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => {
          const url = generateShareUrl(app)
          navigator.clipboard.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          })
        }}
        active={copied}
        title="Copy share link"
      >
        <Share2 size={14} />
        {copied && (
          <span style={{ fontSize: 10, marginLeft: 2, color: 'var(--color-success)' }}>
            Copied!
          </span>
        )}
      </ToolbarButton>

      <div className="flex-1" />

      <ToolbarButton
        onClick={() => setPresentMode(true)}
        title="Present mode"
      >
        <Maximize size={14} />
      </ToolbarButton>

      {/* Simulate toggle */}
      <button
        onClick={toggleSimulateMode}
        className="flex items-center gap-1.5 rounded-md font-medium transition-all"
        style={{
          padding: '5px 14px',
          fontSize: 12,
          background: simulateMode
            ? 'var(--color-success)'
            : 'var(--color-surface)',
          color: simulateMode ? '#000' : 'var(--color-foreground-muted)',
          border: simulateMode
            ? 'none'
            : '1px solid var(--color-border)',
          boxShadow: simulateMode
            ? '0 0 12px rgba(0, 255, 136, 0.3)'
            : 'none',
        }}
      >
        {simulateMode ? <Square size={10} /> : <Play size={10} />}
        {simulateMode ? 'Stop' : 'Simulate'}
      </button>
    </div>
  )
}

function ToolbarButton({
  children,
  onClick,
  active,
  title,
}: {
  children: React.ReactNode
  onClick: () => void
  active?: boolean
  title?: string
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex items-center justify-center rounded transition-colors"
      style={{
        width: 28,
        height: 28,
        color: active ? 'var(--color-primary)' : 'var(--color-foreground-muted)',
        background: active ? 'var(--color-surface)' : 'transparent',
      }}
    >
      {children}
    </button>
  )
}

function Divider() {
  return (
    <div
      style={{
        width: 1,
        height: 16,
        background: 'var(--color-border)',
        margin: '0 4px',
      }}
    />
  )
}
