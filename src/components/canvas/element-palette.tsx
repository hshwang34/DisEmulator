import { useDraggable } from '@dnd-kit/core'
import type { HudElementType } from '@/types/hud'
import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

const PALETTE_ITEMS: { type: HudElementType; label: string; icon: string }[] = [
  { type: 'text', label: 'Text', icon: 'T' },
  { type: 'header', label: 'Header', icon: 'H' },
  { type: 'card', label: 'Card', icon: '▢' },
  { type: 'button', label: 'Button', icon: '⊡' },
  { type: 'icon', label: 'Icon', icon: '●' },
  { type: 'list-item', label: 'List Item', icon: '☰' },
  { type: 'badge', label: 'Badge', icon: '•' },
  { type: 'divider', label: 'Divider', icon: '—' },
  { type: 'progress', label: 'Progress', icon: '▰' },
  { type: 'stat-row', label: 'Stat Row', icon: '⇔' },
  { type: 'tab-bar', label: 'Tab Bar', icon: '⊞' },
  { type: 'notification', label: 'Notification', icon: '🔔' },
  { type: 'media-controls', label: 'Media', icon: '▶' },
  { type: 'container', label: 'Container', icon: '☐' },
]

export function ElementPalette() {
  const [expanded, setExpanded] = useState(true)

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 w-full py-2"
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--color-foreground-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        Elements
      </button>
      {expanded && (
        <div className="grid grid-cols-2 gap-1">
          {PALETTE_ITEMS.map((item) => (
            <PaletteItem key={item.type} {...item} />
          ))}
        </div>
      )}
    </div>
  )
}

function PaletteItem({ type, label, icon }: { type: HudElementType; label: string; icon: string }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type, source: 'palette' },
  })

  const style: React.CSSProperties = {
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="flex items-center gap-2 rounded-md cursor-grab active:cursor-grabbing"
      style={{
        ...style,
        padding: '6px 8px',
        fontSize: 11,
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        color: 'var(--color-foreground)',
      }}
    >
      <span style={{ fontSize: 13, width: 18, textAlign: 'center', color: 'var(--color-primary)', opacity: 0.7 }}>
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </div>
  )
}
