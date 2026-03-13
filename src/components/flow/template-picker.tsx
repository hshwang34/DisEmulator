import { templates } from '@/lib/templates'
import { useCanvasStore } from '@/stores/canvas-store'
import { useState } from 'react'

export function TemplatePicker() {
  const setScreens = useCanvasStore((s) => s.setScreens)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const loadTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    if (!template) return
    setScreens(template.screens)
    setConfirmId(null)
  }

  return (
    <div>
      <div
        className="flex items-center gap-1.5 mb-2"
        style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-foreground-muted)' }}
      >
        TEMPLATES
      </div>
      <div className="flex flex-col gap-1.5">
        {templates.map((t) => (
          <div key={t.id}>
            <button
              onClick={() => {
                if (confirmId === t.id) {
                  loadTemplate(t.id)
                } else {
                  setConfirmId(t.id)
                }
              }}
              className="w-full flex items-center gap-2 rounded-md transition-colors"
              style={{
                padding: '8px 10px',
                background: confirmId === t.id ? 'var(--color-surface-hover)' : 'var(--color-surface)',
                border: `1px solid ${confirmId === t.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: 16 }}>{t.icon}</span>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-foreground)' }}>
                  {confirmId === t.id ? `Load ${t.name}?` : t.name}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: confirmId === t.id ? 'var(--color-primary)' : 'var(--color-foreground-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {confirmId === t.id ? 'Click again to confirm (replaces current)' : t.description}
                </div>
              </div>
              <span
                style={{
                  fontSize: 10,
                  color: 'var(--color-foreground-muted)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {t.screens.length}s
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
