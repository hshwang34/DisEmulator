import { useDroppable } from '@dnd-kit/core'
import type { CSSProperties, ReactNode } from 'react'

interface DropZoneProps {
  children: ReactNode
  style?: CSSProperties
}

export function DropZone({ children, style }: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-drop-zone',
  })

  return (
    <div
      ref={setNodeRef}
      className="relative"
      style={{
        outline: isOver ? '2px dashed var(--color-primary)' : 'none',
        outlineOffset: 4,
        borderRadius: 12,
        transition: 'outline 0.15s',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
