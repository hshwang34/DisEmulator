import { AppShell } from '@/components/layout/app-shell'
import { DndProvider } from '@/components/canvas/dnd-provider'

export function App() {
  return (
    <DndProvider>
      <AppShell />
    </DndProvider>
  )
}
