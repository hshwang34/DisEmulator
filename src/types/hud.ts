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

export interface HudScreen {
  id: string
  name: string
  elements: HudElement[]
  tab: 'left' | 'center' | 'right'
  navigation: Record<string, string>
  /** CSS background value — image url(), gradient, or color. Falls back to --hud-background. */
  background?: string
}

export interface HudApp {
  id: string
  name: string
  screens: HudScreen[]
}
