export type HudElementType =
  | 'text'
  | 'icon'
  | 'card'
  | 'list'
  | 'list-item'
  | 'button'
  | 'progress'
  | 'divider'
  | 'image'
  | 'badge'
  | 'notification'
  | 'timer'
  | 'weather'
  | 'navigation'
  | 'tab-bar'
  | 'header'
  | 'input'
  | 'toggle'
  | 'slider'
  | 'container'
  | 'stat-row'
  | 'minimap'
  | 'media-controls'
  | 'app-tile'
  | 'nav-dots'
  | 'status-bar'

export interface HudElement {
  id: string
  type: HudElementType
  props: Record<string, unknown>
  position: { x: number; y: number }
  size: { width: number; height: number }
  layer: number
}

export interface GridCell {
  elementId: string   // references HudElement.id in the same screen
  colSpan: number     // 1–4
}

export interface GridRow {
  id: string          // nanoid
  cells: GridCell[]   // left-to-right; sum of colSpans ≤ maxColumns
  height?: number     // fixed px override; omit = auto (content-driven)
}

export interface GridLayout {
  rows: GridRow[]
  gap: number              // row gap, default 12
  columnGap: number        // column gap, default 12
  padding: number          // canvas edge padding, default 32
  maxColumns: number       // 1–4, default 2
  stickyHeaderIds: string[] // element IDs above the scrollable grid
}

export interface HudScreen {
  id: string
  name: string
  elements: HudElement[]
  tab: 'left' | 'center' | 'right'
  navigation: Record<string, string>
  /** CSS background value — image url(), gradient, or color. Falls back to --hud-background. */
  background?: string
  layoutMode?: 'freeform' | 'grid'  // default 'freeform' (backward compat)
  grid?: GridLayout                  // present when layoutMode === 'grid'
}

export interface HudApp {
  id: string
  name: string
  screens: HudScreen[]
}
