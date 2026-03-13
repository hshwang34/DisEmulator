import type { ReactNode } from 'react'

interface PanelHeaderProps {
  title: string
  icon?: ReactNode
  actions?: ReactNode
}

export function PanelHeader({ title, icon, actions }: PanelHeaderProps) {
  return (
    <div
      className="flex items-center justify-between px-4 shrink-0"
      style={{
        height: 36,
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-background-tertiary)',
      }}
    >
      <div
        className="flex items-center gap-2"
        style={{ color: 'var(--color-foreground-muted)', fontSize: 12 }}
      >
        {icon}
        <span className="font-semibold uppercase tracking-wider">{title}</span>
      </div>
      {actions && <div className="flex items-center gap-1.5">{actions}</div>}
    </div>
  )
}
