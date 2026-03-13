import type { HudScreen } from '@/types/hud'

export interface HudTemplate {
  id: string
  name: string
  description: string
  icon: string
  screens: HudScreen[]
}

export const templates: HudTemplate[] = [
  {
    id: 'messaging',
    name: 'Messaging',
    description: 'Chat app with conversations list and message view',
    icon: '💬',
    screens: [
      {
        id: 'msg-inbox',
        name: 'Inbox',
        tab: 'center',
        navigation: {},
        elements: [
          { id: 'msg-h', type: 'header', props: { text: 'Messages', fontSize: 22, align: 'left' }, position: { x: 24, y: 20 }, size: { width: 300, height: 32 }, layer: 0 },
          { id: 'msg-badge', type: 'badge', props: { text: '3 new', variant: 'success' }, position: { x: 480, y: 24 }, size: { width: 80, height: 24 }, layer: 0 },
          { id: 'msg-n1', type: 'notification', props: { title: 'Alex', message: 'Hey, are you coming tonight?', time: '2m' }, position: { x: 24, y: 72 }, size: { width: 552, height: 64 }, layer: 0 },
          { id: 'msg-n2', type: 'notification', props: { title: 'Sarah', message: 'Check out this link!', time: '15m' }, position: { x: 24, y: 144 }, size: { width: 552, height: 64 }, layer: 0 },
          { id: 'msg-n3', type: 'notification', props: { title: 'Team Chat', message: 'Meeting moved to 3pm', time: '1h' }, position: { x: 24, y: 216 }, size: { width: 552, height: 64 }, layer: 0 },
          { id: 'msg-n4', type: 'notification', props: { title: 'Mom', message: 'Call me when you can', time: '2h' }, position: { x: 24, y: 288 }, size: { width: 552, height: 64 }, layer: 0 },
          { id: 'msg-div', type: 'divider', props: {}, position: { x: 24, y: 370 }, size: { width: 552, height: 1 }, layer: 0 },
          { id: 'msg-compose', type: 'button', props: { label: 'New Message', variant: 'primary' }, position: { x: 180, y: 400 }, size: { width: 240, height: 44 }, layer: 1 },
          { id: 'msg-tab', type: 'tab-bar', props: { tabs: ['Chats', 'Groups', 'Calls'], activeIndex: 0 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
    ],
  },
  {
    id: 'music',
    name: 'Music Player',
    description: 'Now playing with playlist and controls',
    icon: '🎵',
    screens: [
      {
        id: 'music-now',
        name: 'Now Playing',
        tab: 'center',
        navigation: {},
        elements: [
          { id: 'mu-h', type: 'header', props: { text: 'Now Playing', fontSize: 18, align: 'center' }, position: { x: 150, y: 24 }, size: { width: 300, height: 28 }, layer: 0 },
          { id: 'mu-art', type: 'card', props: { variant: 'elevated' }, position: { x: 150, y: 72 }, size: { width: 300, height: 300 }, layer: 0 },
          { id: 'mu-title', type: 'text', props: { text: 'Blinding Lights', fontSize: 20, align: 'center', weight: 'bold' }, position: { x: 100, y: 392 }, size: { width: 400, height: 28 }, layer: 0 },
          { id: 'mu-artist', type: 'text', props: { text: 'The Weeknd', fontSize: 14, align: 'center', color: 'secondary' }, position: { x: 150, y: 424 }, size: { width: 300, height: 20 }, layer: 0 },
          { id: 'mu-prog', type: 'progress', props: { value: 65 }, position: { x: 80, y: 460 }, size: { width: 440, height: 6 }, layer: 0 },
          { id: 'mu-ctrl', type: 'media-controls', props: { isPlaying: true }, position: { x: 150, y: 488 }, size: { width: 300, height: 48 }, layer: 1 },
          { id: 'mu-tab', type: 'tab-bar', props: { tabs: ['Library', 'Playing', 'Queue'], activeIndex: 1 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
      {
        id: 'music-queue',
        name: 'Queue',
        tab: 'right',
        navigation: {},
        elements: [
          { id: 'mq-h', type: 'header', props: { text: 'Up Next', fontSize: 20, align: 'left' }, position: { x: 24, y: 24 }, size: { width: 300, height: 28 }, layer: 0 },
          { id: 'mq-1', type: 'stat-row', props: { label: 'Save Your Tears', value: '3:35', icon: '🎵' }, position: { x: 24, y: 72 }, size: { width: 552, height: 44 }, layer: 0 },
          { id: 'mq-2', type: 'stat-row', props: { label: 'Starboy', value: '3:50', icon: '🎵' }, position: { x: 24, y: 124 }, size: { width: 552, height: 44 }, layer: 0 },
          { id: 'mq-3', type: 'stat-row', props: { label: 'After Hours', value: '6:01', icon: '🎵' }, position: { x: 24, y: 176 }, size: { width: 552, height: 44 }, layer: 0 },
          { id: 'mq-4', type: 'stat-row', props: { label: 'Die For You', value: '4:01', icon: '🎵' }, position: { x: 24, y: 228 }, size: { width: 552, height: 44 }, layer: 0 },
          { id: 'mq-tab', type: 'tab-bar', props: { tabs: ['Library', 'Playing', 'Queue'], activeIndex: 2 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
    ],
  },
  {
    id: 'fitness',
    name: 'Fitness Tracker',
    description: 'Workout stats with heart rate and activity rings',
    icon: '🏃',
    screens: [
      {
        id: 'fit-dash',
        name: 'Dashboard',
        tab: 'center',
        navigation: {},
        elements: [
          { id: 'ft-h', type: 'header', props: { text: 'Activity', fontSize: 22, align: 'left' }, position: { x: 24, y: 20 }, size: { width: 200, height: 32 }, layer: 0 },
          { id: 'ft-date', type: 'text', props: { text: 'Thursday, March 13', fontSize: 12, color: 'secondary' }, position: { x: 24, y: 56 }, size: { width: 200, height: 18 }, layer: 0 },
          { id: 'ft-cal', type: 'card', props: { variant: 'default' }, position: { x: 24, y: 90 }, size: { width: 268, height: 120 }, layer: 0 },
          { id: 'ft-cal-l', type: 'text', props: { text: '🔥 Calories', fontSize: 12, color: 'secondary' }, position: { x: 40, y: 100 }, size: { width: 120, height: 18 }, layer: 1 },
          { id: 'ft-cal-v', type: 'text', props: { text: '487', fontSize: 36, weight: 'bold' }, position: { x: 40, y: 124 }, size: { width: 120, height: 44 }, layer: 1 },
          { id: 'ft-cal-p', type: 'progress', props: { value: 72 }, position: { x: 40, y: 178 }, size: { width: 236, height: 6 }, layer: 1 },
          { id: 'ft-hr', type: 'card', props: { variant: 'default' }, position: { x: 308, y: 90 }, size: { width: 268, height: 120 }, layer: 0 },
          { id: 'ft-hr-l', type: 'text', props: { text: '❤️ Heart Rate', fontSize: 12, color: 'secondary' }, position: { x: 324, y: 100 }, size: { width: 140, height: 18 }, layer: 1 },
          { id: 'ft-hr-v', type: 'text', props: { text: '128 bpm', fontSize: 28, weight: 'bold' }, position: { x: 324, y: 124 }, size: { width: 200, height: 40 }, layer: 1 },
          { id: 'ft-steps', type: 'stat-row', props: { label: 'Steps', value: '8,432', icon: '👟' }, position: { x: 24, y: 230 }, size: { width: 552, height: 48 }, layer: 0 },
          { id: 'ft-dist', type: 'stat-row', props: { label: 'Distance', value: '5.2 km', icon: '📍' }, position: { x: 24, y: 286 }, size: { width: 552, height: 48 }, layer: 0 },
          { id: 'ft-time', type: 'stat-row', props: { label: 'Active Time', value: '47 min', icon: '⏱️' }, position: { x: 24, y: 342 }, size: { width: 552, height: 48 }, layer: 0 },
          { id: 'ft-start', type: 'button', props: { label: 'Start Workout', variant: 'primary' }, position: { x: 150, y: 420 }, size: { width: 300, height: 48 }, layer: 1 },
          { id: 'ft-tab', type: 'tab-bar', props: { tabs: ['History', 'Activity', 'Goals'], activeIndex: 1 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
    ],
  },
  {
    id: 'navigation',
    name: 'Navigation',
    description: 'Turn-by-turn directions with ETA',
    icon: '🧭',
    screens: [
      {
        id: 'nav-main',
        name: 'Navigation',
        tab: 'center',
        navigation: {},
        elements: [
          { id: 'nv-dir', type: 'card', props: { variant: 'elevated' }, position: { x: 24, y: 20 }, size: { width: 552, height: 100 }, layer: 2 },
          { id: 'nv-icon', type: 'text', props: { text: '↗️', fontSize: 32 }, position: { x: 40, y: 36 }, size: { width: 44, height: 44 }, layer: 3 },
          { id: 'nv-inst', type: 'text', props: { text: 'Turn right onto Main St', fontSize: 18, weight: 'bold' }, position: { x: 100, y: 36 }, size: { width: 400, height: 28 }, layer: 3 },
          { id: 'nv-dist', type: 'text', props: { text: 'in 200m', fontSize: 14, color: 'secondary' }, position: { x: 100, y: 68 }, size: { width: 200, height: 20 }, layer: 3 },
          { id: 'nv-map', type: 'container', props: {}, position: { x: 0, y: 130 }, size: { width: 600, height: 320 }, layer: 0 },
          { id: 'nv-map-label', type: 'text', props: { text: '🗺️ Map View', fontSize: 16, align: 'center', color: 'secondary' }, position: { x: 200, y: 270 }, size: { width: 200, height: 24 }, layer: 0 },
          { id: 'nv-eta-card', type: 'card', props: { variant: 'default' }, position: { x: 24, y: 466 }, size: { width: 268, height: 64 }, layer: 1 },
          { id: 'nv-eta-l', type: 'text', props: { text: 'ETA', fontSize: 11, color: 'secondary' }, position: { x: 40, y: 474 }, size: { width: 60, height: 16 }, layer: 2 },
          { id: 'nv-eta-v', type: 'text', props: { text: '2:45 PM', fontSize: 22, weight: 'bold' }, position: { x: 40, y: 494 }, size: { width: 200, height: 28 }, layer: 2 },
          { id: 'nv-rem-card', type: 'card', props: { variant: 'default' }, position: { x: 308, y: 466 }, size: { width: 268, height: 64 }, layer: 1 },
          { id: 'nv-rem-l', type: 'text', props: { text: 'Remaining', fontSize: 11, color: 'secondary' }, position: { x: 324, y: 474 }, size: { width: 100, height: 16 }, layer: 2 },
          { id: 'nv-rem-v', type: 'text', props: { text: '12 min · 3.4 km', fontSize: 18, weight: 'bold' }, position: { x: 324, y: 494 }, size: { width: 240, height: 28 }, layer: 2 },
          { id: 'nv-tab', type: 'tab-bar', props: { tabs: ['Search', 'Navigate', 'Saved'], activeIndex: 1 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
    ],
  },
  {
    id: 'golf',
    name: '18 Birdies',
    description: 'Golf scorecard with hole info and yardage',
    icon: '⛳',
    screens: [
      {
        id: 'golf-hole',
        name: 'Hole View',
        tab: 'center',
        navigation: {},
        elements: [
          { id: 'gf-h', type: 'header', props: { text: 'Hole 7 · Par 4', fontSize: 22, align: 'center' }, position: { x: 100, y: 20 }, size: { width: 400, height: 32 }, layer: 0 },
          { id: 'gf-course', type: 'text', props: { text: 'Pebble Beach Golf Links', fontSize: 12, align: 'center', color: 'secondary' }, position: { x: 150, y: 56 }, size: { width: 300, height: 18 }, layer: 0 },
          { id: 'gf-yard-card', type: 'card', props: { variant: 'elevated' }, position: { x: 100, y: 90 }, size: { width: 400, height: 140 }, layer: 0 },
          { id: 'gf-yard-l', type: 'text', props: { text: 'Distance to Pin', fontSize: 12, align: 'center', color: 'secondary' }, position: { x: 150, y: 100 }, size: { width: 300, height: 18 }, layer: 1 },
          { id: 'gf-yard-v', type: 'text', props: { text: '156', fontSize: 56, align: 'center', weight: 'bold' }, position: { x: 150, y: 120 }, size: { width: 300, height: 64 }, layer: 1 },
          { id: 'gf-yard-u', type: 'text', props: { text: 'yards', fontSize: 14, align: 'center', color: 'secondary' }, position: { x: 200, y: 190 }, size: { width: 200, height: 20 }, layer: 1 },
          { id: 'gf-front', type: 'stat-row', props: { label: 'Front', value: '142 yds', icon: '🟢' }, position: { x: 24, y: 250 }, size: { width: 268, height: 44 }, layer: 0 },
          { id: 'gf-back', type: 'stat-row', props: { label: 'Back', value: '168 yds', icon: '🔴' }, position: { x: 308, y: 250 }, size: { width: 268, height: 44 }, layer: 0 },
          { id: 'gf-div', type: 'divider', props: {}, position: { x: 24, y: 310 }, size: { width: 552, height: 1 }, layer: 0 },
          { id: 'gf-club', type: 'text', props: { text: 'Suggested: 7 Iron', fontSize: 14, align: 'center' }, position: { x: 150, y: 326 }, size: { width: 300, height: 20 }, layer: 0 },
          { id: 'gf-score-h', type: 'text', props: { text: 'Scorecard', fontSize: 16, weight: 'bold' }, position: { x: 24, y: 370 }, size: { width: 200, height: 24 }, layer: 0 },
          { id: 'gf-sc-thru', type: 'stat-row', props: { label: 'Thru 6', value: '+2', icon: '📊' }, position: { x: 24, y: 400 }, size: { width: 268, height: 44 }, layer: 0 },
          { id: 'gf-sc-total', type: 'stat-row', props: { label: 'Total', value: '26', icon: '🏌️' }, position: { x: 308, y: 400 }, size: { width: 268, height: 44 }, layer: 0 },
          { id: 'gf-score-btn', type: 'button', props: { label: 'Enter Score', variant: 'primary' }, position: { x: 150, y: 466 }, size: { width: 300, height: 44 }, layer: 1 },
          { id: 'gf-tab', type: 'tab-bar', props: { tabs: ['Scorecard', 'Hole', 'Stats'], activeIndex: 1 }, position: { x: 0, y: 540 }, size: { width: 600, height: 60 }, layer: 2 },
        ],
      },
    ],
  },
]
