import type { HudElementType } from '@/types/hud'

interface ElementDefault {
  size: { width: number; height: number }
  props: Record<string, unknown>
}

export const hudDefaults: Record<HudElementType, ElementDefault> = {
  text: { size: { width: 200, height: 24 }, props: { text: 'Text', fontSize: 16 } },
  header: { size: { width: 300, height: 36 }, props: { text: 'Header', fontSize: 24 } },
  icon: { size: { width: 32, height: 32 }, props: { icon: '●', size: 24 } },
  card: { size: { width: 280, height: 160 }, props: { padding: 16, radius: 12 } },
  button: { size: { width: 120, height: 40 }, props: { label: 'Button', variant: 'primary' } },
  list: { size: { width: 280, height: 200 }, props: { gap: 2 } },
  'list-item': { size: { width: 280, height: 44 }, props: { label: 'Item' } },
  badge: { size: { width: 60, height: 24 }, props: { text: 'Badge' } },
  divider: { size: { width: 280, height: 8 }, props: { thickness: 1 } },
  progress: { size: { width: 200, height: 24 }, props: { value: 50, max: 100 } },
  'tab-bar': { size: { width: 400, height: 40 }, props: { tabs: ['Controls', 'Home', 'Apps'], activeIndex: 1 } },
  'stat-row': { size: { width: 280, height: 36 }, props: { label: 'Stat', value: '0' } },
  notification: { size: { width: 340, height: 80 }, props: { title: 'Notification', body: 'Message' } },
  'media-controls': { size: { width: 300, height: 100 }, props: { title: 'Song', artist: 'Artist' } },
  container: { size: { width: 300, height: 200 }, props: { direction: 'column', gap: 8 } },
  image: { size: { width: 200, height: 200 }, props: { src: '', alt: 'Image' } },
  timer: { size: { width: 150, height: 48 }, props: { value: '00:00' } },
  weather: { size: { width: 200, height: 100 }, props: { temp: '72°F', condition: 'Sunny' } },
  navigation: { size: { width: 300, height: 80 }, props: { direction: 'Continue straight', distance: '0.3 mi' } },
  input: { size: { width: 240, height: 40 }, props: { placeholder: 'Type...' } },
  toggle: { size: { width: 48, height: 28 }, props: { enabled: false } },
  slider: { size: { width: 200, height: 32 }, props: { value: 50, min: 0, max: 100 } },
  minimap: { size: { width: 200, height: 200 }, props: {} },
  'app-tile': { size: { width: 160, height: 56 }, props: { icon: '📱', label: 'App', iconColor: 'rgba(255,255,255,0.15)' } },
  'nav-dots': { size: { width: 60, height: 20 }, props: { count: 3, activeIndex: 1 } },
  'status-bar': { size: { width: 200, height: 24 }, props: { glassesBattery: 90, caseBattery: 82 } },
}
