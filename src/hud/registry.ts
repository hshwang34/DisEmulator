import type { ComponentType } from 'react'
import type { HudElementType } from '@/types/hud'
import { HudText } from './components/hud-text'
import { HudHeader } from './components/hud-header'
import { HudCard } from './components/hud-card'
import { HudIcon } from './components/hud-icon'
import { HudButton } from './components/hud-button'
import { HudList } from './components/hud-list'
import { HudListItem } from './components/hud-list-item'
import { HudBadge } from './components/hud-badge'
import { HudDivider } from './components/hud-divider'
import { HudProgress } from './components/hud-progress'
import { HudTabBar } from './components/hud-tab-bar'
import { HudStatRow } from './components/hud-stat-row'
import { HudNotification } from './components/hud-notification'
import { HudMediaControls } from './components/hud-media-controls'
import { HudContainer } from './components/hud-container'
import { HudAppTile } from './components/hud-app-tile'
import { HudNavDots } from './components/hud-nav-dots'
import { HudStatusBar } from './components/hud-status-bar'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const componentRegistry: Partial<Record<HudElementType, ComponentType<any>>> = {
  text: HudText,
  header: HudHeader,
  card: HudCard,
  icon: HudIcon,
  button: HudButton,
  list: HudList,
  'list-item': HudListItem,
  badge: HudBadge,
  divider: HudDivider,
  progress: HudProgress,
  'tab-bar': HudTabBar,
  'stat-row': HudStatRow,
  notification: HudNotification,
  'media-controls': HudMediaControls,
  container: HudContainer,
  'app-tile': HudAppTile,
  'nav-dots': HudNavDots,
  'status-bar': HudStatusBar,
}

export function getHudComponent(type: HudElementType): ComponentType<Record<string, unknown>> | null {
  return (componentRegistry[type] as ComponentType<Record<string, unknown>>) ?? null
}
