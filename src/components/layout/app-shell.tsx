import { Panel, Group, Separator } from 'react-resizable-panels'
import { ChatPanel } from '@/components/chat/chat-panel'
import { CanvasPanel } from '@/components/canvas/canvas-panel'
import { FlowPanel } from '@/components/flow/flow-panel'
import { GestureControlPanel } from '@/components/gesture/gesture-control-panel'
import { PresentMode } from '@/components/present/present-mode'
import { useCanvasStore } from '@/stores/canvas-store'

export function AppShell() {
  const presentMode = useCanvasStore((s) => s.presentMode)

  return (
    <div className="h-full w-full flex flex-col" style={{ background: 'var(--color-background)' }}>
      {presentMode && <PresentMode />}
      {/* Top bar */}
      <div
        className="flex items-center px-4 shrink-0"
        style={{
          height: 40,
          background: 'var(--color-background-secondary)',
          borderBottom: '1px solid var(--color-border)',
          gap: 10,
        }}
      >
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--color-success)',
              boxShadow: '0 0 6px var(--color-success)',
            }}
          />
          <span
            className="font-semibold tracking-tight"
            style={{ fontSize: 14, color: 'var(--color-foreground)' }}
          >
            DisEmulator
          </span>
        </div>
        <span style={{ fontSize: 11, color: 'var(--color-foreground-muted)' }}>
          Meta Ray-Ban Display Prototyping
        </span>
      </div>

      <div className="flex-1 min-h-0">
        <Group orientation="vertical">
          <Panel defaultSize={75} minSize={"300px"}>
            <Group orientation="horizontal">
              <Panel defaultSize={20} minSize={"280px"} maxSize={"500px"}>
                <ChatPanel />
              </Panel>
              <Separator />
              <Panel minSize={"400px"}>
                <CanvasPanel />
              </Panel>
              <Separator />
              <Panel defaultSize={20} minSize={"260px"} maxSize={"500px"}>
                <FlowPanel />
              </Panel>
            </Group>
          </Panel>
          <Separator />
          <Panel defaultSize={25} minSize={"180px"} maxSize={"400px"}>
            <GestureControlPanel />
          </Panel>
        </Group>
      </div>
    </div>
  )
}
