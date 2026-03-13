import { PanelHeader } from '@/components/layout/panel-header'
import { ScreenList } from './screen-list'
import { ElementPalette } from '@/components/canvas/element-palette'
import { TemplatePicker } from './template-picker'
import { Layers } from 'lucide-react'
import { useFlowStore } from '@/stores/flow-store'
import { useCanvasStore } from '@/stores/canvas-store'

const TABS = [
  { id: 'left' as const, label: 'Controls' },
  { id: 'center' as const, label: 'Home' },
  { id: 'right' as const, label: 'Apps' },
]

export function FlowPanel() {
  const { activeTab, setActiveTab } = useFlowStore()
  const app = useCanvasStore((s) => s.app)

  return (
    <div
      className="h-full flex flex-col"
      style={{ background: 'var(--color-background-secondary)' }}
    >
      <PanelHeader
        title="Flow"
        icon={<Layers size={14} />}
        actions={
          <span style={{ fontSize: 11, color: 'var(--color-foreground-muted)' }}>
            {app.screens.length} screens
          </span>
        }
      />
      <div
        className="flex shrink-0"
        style={{ borderBottom: '1px solid var(--color-border)' }}
      >
        {TABS.map((tab) => {
          const count = app.screens.filter((s) => s.tab === tab.id).length
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-1.5 transition-colors"
              style={{
                padding: '10px 0',
                fontSize: 12,
                fontWeight: activeTab === tab.id ? 600 : 400,
                color:
                  activeTab === tab.id
                    ? 'var(--color-primary)'
                    : 'var(--color-foreground-muted)',
                borderBottom:
                  activeTab === tab.id
                    ? '2px solid var(--color-primary)'
                    : '2px solid transparent',
              }}
            >
              {tab.label}
              {count > 0 && (
                <span
                  className="rounded-full"
                  style={{
                    padding: '0 5px',
                    fontSize: 10,
                    lineHeight: '16px',
                    background:
                      activeTab === tab.id
                        ? 'var(--color-primary)'
                        : 'var(--color-surface)',
                    color:
                      activeTab === tab.id
                        ? '#fff'
                        : 'var(--color-foreground-muted)',
                  }}
                >
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="flex-1 overflow-auto p-3">
        <ScreenList tab={activeTab} />
        <div className="mt-3">
          <ElementPalette />
        </div>
        <div className="mt-3">
          <TemplatePicker />
        </div>
      </div>
    </div>
  )
}
