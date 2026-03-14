import type { HudScreen } from '@/types/hud'

// Background presets for different contexts
const BG = {
  // System screens — dark navy atmosphere
  system: 'linear-gradient(160deg, #0c1220 0%, #111d38 15%, #1a2d50 30%, #1e3355 45%, #2a3558 55%, #3d2d52 65%, #4a2d48 72%, #3a2842 80%, #1a1e38 90%, #0d1528 100%)',
  // WhatsApp — green tinted
  whatsapp: 'linear-gradient(160deg, #0a1a10 0%, #0d2818 30%, #122e1c 50%, #0d2818 70%, #0a1a10 100%)',
  // Instagram — warm purple/orange
  instagram: 'linear-gradient(160deg, #1a0c20 0%, #2d1235 30%, #3a1540 50%, #2a1838 70%, #1a0c20 100%)',
  // Messenger — blue tinted
  messenger: 'linear-gradient(160deg, #0c1228 0%, #0d1838 30%, #122448 50%, #0d1838 70%, #0c1228 100%)',
  // Music — deep purple
  music: 'linear-gradient(160deg, #120c28 0%, #1a1040 30%, #241450 50%, #1a1040 70%, #120c28 100%)',
  // Navigation — teal/green
  navigation: 'linear-gradient(160deg, #0c1820 0%, #0d2830 30%, #103028 50%, #0d2830 70%, #0c1820 100%)',
  // Camera — neutral dark
  camera: 'linear-gradient(160deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)',
  // Phone — blue
  phone: 'linear-gradient(160deg, #0c1020 0%, #0d1830 30%, #102040 50%, #0d1830 70%, #0c1020 100%)',
  // Meta AI — vibrant blue-purple
  metaai: 'linear-gradient(160deg, #100c28 0%, #1a1248 30%, #221858 50%, #1a1248 70%, #100c28 100%)',
}

export const referenceScreens: HudScreen[] = [
  // ─── LEFT: Quick Controls ─────────────────────────────────
  {
    id: 'ref-left',
    name: 'Quick Controls',
    tab: 'left',
    navigation: {},
    layoutMode: 'grid',
    grid: {
      rows: [
        { id: 'ql-r1', cells: [
          { elementId: 'ql-cc', colSpan: 1 },
          { elementId: 'ql-camera', colSpan: 1 },
          { elementId: 'ql-music', colSpan: 2 },
        ], height: 72 },
        { id: 'ql-r2', cells: [
          { elementId: 'ql-vol', colSpan: 2 },
          { elementId: 'ql-bright', colSpan: 2 },
        ], height: 68 },
        { id: 'ql-r3', cells: [
          { elementId: 'ql-audio', colSpan: 2 },
          { elementId: 'ql-dnd', colSpan: 2 },
        ], height: 68 },
        { id: 'ql-r4', cells: [
          { elementId: 'ql-settings', colSpan: 2 },
        ], height: 68 },
      ],
      gap: 12,
      columnGap: 12,
      padding: 32,
      maxColumns: 4,
      stickyHeaderIds: ['ql-status'],
    },
    elements: [
      {
        id: 'ql-status',
        type: 'status-bar',
        props: { glassesBattery: 90, caseBattery: 82 },
        position: { x: 32, y: 40 },
        size: { width: 220, height: 24 },
        layer: 0,
      },
      {
        id: 'ql-cc',
        type: 'app-tile',
        props: { icon: '🔤', label: '', iconOnly: true, iconColor: 'rgba(210, 170, 80, 0.35)' },
        position: { x: 32, y: 84 },
        size: { width: 72, height: 72 },
        layer: 0,
      },
      {
        id: 'ql-camera',
        type: 'app-tile',
        props: { icon: '📷', label: '', iconOnly: true, iconColor: 'rgba(255, 100, 80, 0.35)' },
        position: { x: 114, y: 84 },
        size: { width: 72, height: 72 },
        layer: 0,
      },
      {
        id: 'ql-music',
        type: 'app-tile',
        props: { icon: '🎵', label: 'Music', iconColor: 'rgba(180, 100, 255, 0.35)' },
        position: { x: 196, y: 84 },
        size: { width: 200, height: 72 },
        layer: 0,
      },
      {
        id: 'ql-vol',
        type: 'app-tile',
        props: { icon: '🔊', label: 'Volume', iconColor: 'rgba(100, 180, 255, 0.35)' },
        position: { x: 32, y: 168 },
        size: { width: 175, height: 68 },
        layer: 0,
      },
      {
        id: 'ql-bright',
        type: 'app-tile',
        props: { icon: '☀️', label: 'Brightness', iconColor: 'rgba(255, 200, 50, 0.35)' },
        position: { x: 219, y: 168 },
        size: { width: 177, height: 68 },
        layer: 0,
      },
      {
        id: 'ql-audio',
        type: 'app-tile',
        props: { icon: '🎧', label: 'Audio only', iconColor: 'rgba(100, 200, 150, 0.35)' },
        position: { x: 32, y: 248 },
        size: { width: 175, height: 68 },
        layer: 0,
      },
      {
        id: 'ql-dnd',
        type: 'app-tile',
        props: { icon: '🌙', label: 'Do not\ndisturb', iconColor: 'rgba(150, 130, 200, 0.35)' },
        position: { x: 219, y: 248 },
        size: { width: 177, height: 68 },
        layer: 0,
      },
      {
        id: 'ql-settings',
        type: 'app-tile',
        props: { icon: '⚙️', label: 'Settings', iconColor: 'rgba(180, 180, 180, 0.25)' },
        position: { x: 32, y: 328 },
        size: { width: 175, height: 68 },
        layer: 0,
      },
    ],
  },

  // ─── CENTER: Home / Notifications ─────────────────────────
  {
    id: 'ref-center',
    name: 'Home',
    tab: 'center',
    navigation: {},
    layoutMode: 'grid',
    grid: {
      rows: [
        { id: 'hm-r1', cells: [{ elementId: 'hm-notif1', colSpan: 1 }], height: 76 },
        { id: 'hm-r2', cells: [{ elementId: 'hm-notif2', colSpan: 1 }], height: 76 },
        { id: 'hm-r3', cells: [{ elementId: 'hm-notif3', colSpan: 1 }], height: 76 },
        { id: 'hm-r4', cells: [{ elementId: 'hm-notif4', colSpan: 1 }], height: 76 },
      ],
      gap: 12,
      columnGap: 12,
      padding: 32,
      maxColumns: 1,
      stickyHeaderIds: ['hm-datetime'],
    },
    elements: [
      {
        id: 'hm-datetime',
        type: 'text',
        props: { text: 'Fri, Jul 18 · 10:08 AM', fontSize: 15, align: 'center', fontWeight: '500' },
        position: { x: 100, y: 36 },
        size: { width: 400, height: 24 },
        layer: 0,
      },
      {
        id: 'hm-notif1',
        type: 'notification',
        props: {
          title: 'Barbara Johnson',
          body: "Yes! Let's do it!",
          icon: '👩',
          time: '1m',
          avatarColor: 'rgba(100, 160, 255, 0.35)',
        },
        position: { x: 48, y: 80 },
        size: { width: 504, height: 76 },
        layer: 0,
      },
      {
        id: 'hm-notif2',
        type: 'notification',
        props: {
          title: 'Alicia Dayton',
          body: '5 messages',
          icon: '👩‍💼',
          time: '2m',
          avatarColor: 'rgba(34, 197, 94, 0.35)',
          active: true,
        },
        position: { x: 48, y: 168 },
        size: { width: 504, height: 76 },
        layer: 0,
      },
      {
        id: 'hm-notif3',
        type: 'notification',
        props: {
          title: 'Carl Rogers',
          body: "Let's meet at 3pm",
          icon: '👨',
          time: '7m',
          avatarColor: 'rgba(255, 150, 100, 0.35)',
        },
        position: { x: 48, y: 256 },
        size: { width: 504, height: 76 },
        layer: 0,
      },
      {
        id: 'hm-notif4',
        type: 'notification',
        props: {
          title: 'Reminder',
          body: 'Check up with Sheena',
          icon: '📅',
          time: '12m',
          avatarColor: 'rgba(100, 140, 255, 0.35)',
        },
        position: { x: 48, y: 344 },
        size: { width: 504, height: 76 },
        layer: 0,
      },
    ],
  },

  // ─── RIGHT: App Grid (2-column) ───────────────────────────
  {
    id: 'ref-right',
    name: 'App Grid',
    tab: 'right',
    navigation: {
      'ag-wa': 'app-whatsapp',
      'ag-ig': 'app-instagram',
      'ag-msg': 'app-messenger',
      'ag-music': 'app-music',
      'ag-nav': 'app-navigation',
      'ag-cam': 'app-camera',
      'ag-phone': 'app-phone',
      'ag-ai': 'app-metaai',
    },
    layoutMode: 'grid',
    grid: {
      rows: [
        { id: 'ag-r1', cells: [
          { elementId: 'ag-wa', colSpan: 1 },
          { elementId: 'ag-ig', colSpan: 1 },
        ], height: 68 },
        { id: 'ag-r2', cells: [
          { elementId: 'ag-msg', colSpan: 1 },
          { elementId: 'ag-sms', colSpan: 1 },
        ], height: 68 },
        { id: 'ag-r3', cells: [
          { elementId: 'ag-phone', colSpan: 1 },
          { elementId: 'ag-cam', colSpan: 1 },
        ], height: 68 },
        { id: 'ag-r4', cells: [
          { elementId: 'ag-music', colSpan: 1 },
          { elementId: 'ag-photos', colSpan: 1 },
        ], height: 68 },
      ],
      gap: 12,
      columnGap: 12,
      padding: 32,
      maxColumns: 2,
      stickyHeaderIds: [],
    },
    elements: [
      {
        id: 'ag-wa',
        type: 'app-tile',
        props: { icon: '💬', label: 'WhatsApp', iconColor: 'rgba(37, 211, 102, 0.45)', active: true },
        position: { x: 32, y: 40 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-ig',
        type: 'app-tile',
        props: { icon: '📸', label: 'Instagram', iconColor: 'rgba(225, 48, 108, 0.45)' },
        position: { x: 304, y: 40 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-msg',
        type: 'app-tile',
        props: { icon: '💭', label: 'Messenger', iconColor: 'rgba(0, 132, 255, 0.45)' },
        position: { x: 32, y: 120 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-sms',
        type: 'app-tile',
        props: { icon: '✉️', label: 'Messages', iconColor: 'rgba(52, 199, 89, 0.45)' },
        position: { x: 304, y: 120 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-phone',
        type: 'app-tile',
        props: { icon: '📞', label: 'Calls', iconColor: 'rgba(52, 199, 89, 0.45)' },
        position: { x: 32, y: 200 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-cam',
        type: 'app-tile',
        props: { icon: '📷', label: 'Camera', iconColor: 'rgba(255, 100, 80, 0.45)' },
        position: { x: 304, y: 200 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-music',
        type: 'app-tile',
        props: { icon: '🎵', label: 'Music', iconColor: 'rgba(180, 100, 255, 0.45)' },
        position: { x: 32, y: 280 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
      {
        id: 'ag-photos',
        type: 'app-tile',
        props: { icon: '🖼️', label: 'Photos', iconColor: 'rgba(255, 180, 50, 0.45)' },
        position: { x: 304, y: 280 },
        size: { width: 260, height: 68 },
        layer: 0,
      },
    ],
  },

  // === App screens (navigated to from App Grid via index pinch) ===

  {
    id: 'app-whatsapp',
    name: 'WhatsApp',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.whatsapp,
    elements: [
      { id: 'wa-h', type: 'header', props: { text: 'WhatsApp', fontSize: 22, align: 'left' }, position: { x: 24, y: 24 }, size: { width: 300, height: 32 }, layer: 0 },
      { id: 'wa-n1', type: 'notification', props: { title: 'Alex', body: 'Hey, are you free tonight?', icon: '💬', time: '2m' }, position: { x: 24, y: 80 }, size: { width: 552, height: 64 }, layer: 0 },
      { id: 'wa-n2', type: 'notification', props: { title: 'Sarah', body: 'Check out this link!', icon: '💬', time: '15m' }, position: { x: 24, y: 152 }, size: { width: 552, height: 64 }, layer: 0 },
      { id: 'wa-n3', type: 'notification', props: { title: 'Team Chat', body: 'Meeting moved to 3pm', icon: '💬', time: '1h' }, position: { x: 24, y: 224 }, size: { width: 552, height: 64 }, layer: 0 },
      { id: 'wa-n4', type: 'notification', props: { title: 'Mom', body: 'Call me when you can', icon: '💬', time: '2h' }, position: { x: 24, y: 296 }, size: { width: 552, height: 64 }, layer: 0 },
    ],
  },
  {
    id: 'app-instagram',
    name: 'Instagram',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.instagram,
    elements: [
      { id: 'ig-h', type: 'header', props: { text: 'Instagram', fontSize: 22, align: 'left' }, position: { x: 24, y: 24 }, size: { width: 300, height: 32 }, layer: 0 },
      { id: 'ig-n1', type: 'notification', props: { title: 'johndoe liked your photo', body: '', icon: '❤️', time: '5m' }, position: { x: 24, y: 80 }, size: { width: 552, height: 56 }, layer: 0 },
      { id: 'ig-n2', type: 'notification', props: { title: 'jane_smith started following you', body: '', icon: '👤', time: '20m' }, position: { x: 24, y: 144 }, size: { width: 552, height: 56 }, layer: 0 },
      { id: 'ig-n3', type: 'notification', props: { title: 'travel_pics mentioned you', body: 'Check out this amazing view!', icon: '📷', time: '1h' }, position: { x: 24, y: 208 }, size: { width: 552, height: 64 }, layer: 0 },
    ],
  },
  {
    id: 'app-messenger',
    name: 'Messenger',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.messenger,
    elements: [
      { id: 'ms-h', type: 'header', props: { text: 'Messenger', fontSize: 22, align: 'left' }, position: { x: 24, y: 24 }, size: { width: 300, height: 32 }, layer: 0 },
      { id: 'ms-n1', type: 'notification', props: { title: 'Dave', body: 'Sounds good, see you there', icon: '💭', time: '3m' }, position: { x: 24, y: 80 }, size: { width: 552, height: 64 }, layer: 0 },
      { id: 'ms-n2', type: 'notification', props: { title: 'Work Group', body: 'Lisa: Updated the doc', icon: '💭', time: '30m' }, position: { x: 24, y: 152 }, size: { width: 552, height: 64 }, layer: 0 },
    ],
  },
  {
    id: 'app-music',
    name: 'Music',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.music,
    elements: [
      { id: 'mu-h', type: 'header', props: { text: 'Now Playing', fontSize: 18, align: 'center' }, position: { x: 150, y: 24 }, size: { width: 300, height: 28 }, layer: 0 },
      { id: 'mu-title', type: 'text', props: { text: 'Blinding Lights', fontSize: 20, align: 'center', weight: 'bold' }, position: { x: 100, y: 200 }, size: { width: 400, height: 28 }, layer: 0 },
      { id: 'mu-artist', type: 'text', props: { text: 'The Weeknd', fontSize: 14, align: 'center', color: 'secondary' }, position: { x: 150, y: 236 }, size: { width: 300, height: 20 }, layer: 0 },
      { id: 'mu-prog', type: 'progress', props: { value: 65 }, position: { x: 80, y: 280 }, size: { width: 440, height: 6 }, layer: 0 },
      { id: 'mu-ctrl', type: 'media-controls', props: { isPlaying: true }, position: { x: 150, y: 310 }, size: { width: 300, height: 48 }, layer: 1 },
    ],
  },
  {
    id: 'app-navigation',
    name: 'Navigation',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.navigation,
    elements: [
      { id: 'nv-inst', type: 'card', props: { variant: 'elevated' }, position: { x: 24, y: 20 }, size: { width: 552, height: 80 }, layer: 2 },
      { id: 'nv-arrow', type: 'text', props: { text: '↗️ Turn right onto Main St', fontSize: 18, weight: 'bold' }, position: { x: 40, y: 32 }, size: { width: 500, height: 28 }, layer: 3 },
      { id: 'nv-dist', type: 'text', props: { text: 'in 200m', fontSize: 14, color: 'secondary' }, position: { x: 40, y: 64 }, size: { width: 200, height: 20 }, layer: 3 },
      { id: 'nv-eta', type: 'stat-row', props: { label: 'ETA', value: '2:45 PM', icon: '🕐' }, position: { x: 24, y: 480 }, size: { width: 268, height: 48 }, layer: 1 },
      { id: 'nv-rem', type: 'stat-row', props: { label: 'Remaining', value: '3.4 km', icon: '📍' }, position: { x: 308, y: 480 }, size: { width: 268, height: 48 }, layer: 1 },
    ],
  },
  {
    id: 'app-camera',
    name: 'Camera',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.camera,
    elements: [
      { id: 'cm-h', type: 'text', props: { text: '📸', fontSize: 48, align: 'center' }, position: { x: 250, y: 250 }, size: { width: 100, height: 60 }, layer: 0 },
      { id: 'cm-label', type: 'text', props: { text: 'Viewfinder Active', fontSize: 14, align: 'center', color: 'secondary' }, position: { x: 175, y: 320 }, size: { width: 250, height: 20 }, layer: 0 },
      { id: 'cm-capture', type: 'button', props: { label: 'Capture', variant: 'primary' }, position: { x: 200, y: 480 }, size: { width: 200, height: 48 }, layer: 1 },
    ],
  },
  {
    id: 'app-phone',
    name: 'Phone',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.phone,
    elements: [
      { id: 'ph-h', type: 'header', props: { text: 'Phone', fontSize: 22, align: 'left' }, position: { x: 24, y: 24 }, size: { width: 200, height: 32 }, layer: 0 },
      { id: 'ph-r1', type: 'stat-row', props: { label: 'Mom', value: 'Yesterday', icon: '📞' }, position: { x: 24, y: 80 }, size: { width: 552, height: 48 }, layer: 0 },
      { id: 'ph-r2', type: 'stat-row', props: { label: 'Alex', value: '2 days ago', icon: '📞' }, position: { x: 24, y: 136 }, size: { width: 552, height: 48 }, layer: 0 },
      { id: 'ph-r3', type: 'stat-row', props: { label: 'Work', value: 'Mar 10', icon: '📞' }, position: { x: 24, y: 192 }, size: { width: 552, height: 48 }, layer: 0 },
    ],
  },
  {
    id: 'app-metaai',
    name: 'Meta AI',
    tab: 'right',
    navigation: { 'middle-pinch': 'ref-right' },
    background: BG.metaai,
    elements: [
      { id: 'ai-h', type: 'header', props: { text: '✨ Meta AI', fontSize: 22, align: 'center' }, position: { x: 150, y: 40 }, size: { width: 300, height: 32 }, layer: 0 },
      { id: 'ai-sub', type: 'text', props: { text: 'How can I help you?', fontSize: 16, align: 'center', color: 'secondary' }, position: { x: 125, y: 80 }, size: { width: 350, height: 24 }, layer: 0 },
      { id: 'ai-q1', type: 'button', props: { label: '🗓️ What\'s on my calendar?', variant: 'secondary' }, position: { x: 24, y: 160 }, size: { width: 552, height: 48 }, layer: 0 },
      { id: 'ai-q2', type: 'button', props: { label: '🌤️ What\'s the weather?', variant: 'secondary' }, position: { x: 24, y: 216 }, size: { width: 552, height: 48 }, layer: 0 },
      { id: 'ai-q3', type: 'button', props: { label: '📍 Navigate home', variant: 'secondary' }, position: { x: 24, y: 272 }, size: { width: 552, height: 48 }, layer: 0 },
    ],
  },
]
