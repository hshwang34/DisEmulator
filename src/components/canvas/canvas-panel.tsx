import { PanelHeader } from '@/components/layout/panel-header'
import { CanvasViewport } from './canvas-viewport'
import { CanvasToolbar } from './canvas-toolbar'
import { ElementInspector } from './element-inspector'
import { Monitor } from 'lucide-react'

export function CanvasPanel() {
  return (
    <div
      className="h-full flex flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <PanelHeader title="Canvas" icon={<Monitor size={14} />} />
      <CanvasToolbar />
      <CanvasViewport />
      <ElementInspector />
    </div>
  )
}
