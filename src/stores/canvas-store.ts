import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { nanoid } from 'nanoid'
import type { HudApp, HudScreen, HudElement } from '@/types/hud'
import { referenceScreens } from '@/lib/reference-screens'
import { decodeAppState } from '@/lib/share'
import { getDefaultFocusId, findNextFocus } from '@/lib/focus-navigation'

function getInitialApp(): { app: HudApp; activeScreenId: string | null } {
  if (typeof window !== 'undefined' && window.location.hash) {
    const shared = decodeAppState(window.location.hash)
    if (shared) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
      return {
        app: shared,
        activeScreenId: shared.screens[0]?.id ?? null,
      }
    }
  }
  return {
    app: {
      id: nanoid(),
      name: 'Meta Ray-Ban Display',
      screens: referenceScreens,
    },
    activeScreenId: referenceScreens[1].id,
  }
}

const initial = getInitialApp()

interface CanvasState {
  app: HudApp
  activeScreenId: string | null
  selectedElementId: string | null
  focusedElementId: string | null
  zoom: number
  showGrid: boolean
  simulateMode: boolean
  presentMode: boolean
  arBackgroundUrl: string | null
  hudOpacity: number

  setActiveScreen: (id: string) => void
  setSelectedElement: (id: string | null) => void
  setFocusedElement: (id: string | null) => void
  moveFocus: (direction: 'up' | 'down' | 'left' | 'right') => void
  setZoom: (zoom: number) => void
  toggleGrid: () => void
  toggleSimulateMode: () => void
  setPresentMode: (on: boolean) => void

  addScreen: (screen: Omit<HudScreen, 'id'>) => string
  updateScreen: (id: string, updates: Partial<HudScreen>) => void
  removeScreen: (id: string) => void
  setScreens: (screens: HudScreen[]) => void

  addElement: (screenId: string, element: Omit<HudElement, 'id'>) => string
  updateElement: (screenId: string, elementId: string, updates: Partial<HudElement>) => void
  removeElement: (screenId: string, elementId: string) => void
  moveElement: (screenId: string, elementId: string, position: { x: number; y: number }) => void
  resizeElement: (screenId: string, elementId: string, size: { width: number; height: number }) => void
  setElementLayer: (screenId: string, elementId: string, layer: number) => void

  setArBackground: (url: string | null) => void
  setHudOpacity: (opacity: number) => void
}

export const useCanvasStore = create<CanvasState>()(
  immer((set) => ({
    app: initial.app,
    activeScreenId: initial.activeScreenId,
    selectedElementId: null,
    focusedElementId: (() => {
      const screen = initial.app.screens.find((s) => s.id === initial.activeScreenId)
      return screen ? getDefaultFocusId(screen.elements) : null
    })(),
    zoom: 1,
    showGrid: false,
    simulateMode: false,
    presentMode: false,
    arBackgroundUrl: null,
    hudOpacity: 1,

    setActiveScreen: (id) =>
      set((state) => {
        state.activeScreenId = id
        state.selectedElementId = null
        // Auto-focus the first focusable element on the new screen
        const screen = state.app.screens.find((s) => s.id === id)
        state.focusedElementId = screen ? getDefaultFocusId(screen.elements) : null
      }),

    setSelectedElement: (id) =>
      set((state) => {
        state.selectedElementId = id
      }),

    setFocusedElement: (id) =>
      set((state) => {
        state.focusedElementId = id
      }),

    moveFocus: (direction) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === state.activeScreenId)
        if (!screen) return

        // If nothing is focused, focus the first element
        if (!state.focusedElementId) {
          state.focusedElementId = getDefaultFocusId(screen.elements)
          return
        }

        // Spatial navigation only — gesture handler owns the fallback logic
        // (left/right with no match → tab navigation, up/down → sequential wrap)
        const next = findNextFocus(screen.elements, state.focusedElementId, direction)
        if (next) {
          state.focusedElementId = next
        }
      }),

    setZoom: (zoom) =>
      set((state) => {
        state.zoom = Math.max(0.25, Math.min(2, zoom))
      }),

    toggleGrid: () =>
      set((state) => {
        state.showGrid = !state.showGrid
      }),

    toggleSimulateMode: () =>
      set((state) => {
        state.simulateMode = !state.simulateMode
        if (state.simulateMode) {
          state.selectedElementId = null
          // Auto-focus when entering simulate mode
          const screen = state.app.screens.find((s) => s.id === state.activeScreenId)
          state.focusedElementId = screen ? getDefaultFocusId(screen.elements) : null
        } else {
          state.focusedElementId = null
        }
      }),

    setPresentMode: (on) =>
      set((state) => {
        state.presentMode = on
        if (on) {
          state.simulateMode = true
          state.selectedElementId = null
          const screen = state.app.screens.find((s) => s.id === state.activeScreenId)
          state.focusedElementId = screen ? getDefaultFocusId(screen.elements) : null
        }
      }),

    addScreen: (screen) => {
      const id = nanoid()
      set((state) => {
        state.app.screens.push({ ...screen, id })
        if (!state.activeScreenId) {
          state.activeScreenId = id
        }
      })
      return id
    },

    updateScreen: (id, updates) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === id)
        if (screen) Object.assign(screen, updates)
      }),

    removeScreen: (id) =>
      set((state) => {
        state.app.screens = state.app.screens.filter((s) => s.id !== id)
        if (state.activeScreenId === id) {
          state.activeScreenId = state.app.screens[0]?.id ?? null
        }
      }),

    setScreens: (screens) =>
      set((state) => {
        state.app.screens = screens
        if (!screens.find((s) => s.id === state.activeScreenId)) {
          state.activeScreenId = screens[0]?.id ?? null
        }
      }),

    addElement: (screenId, element) => {
      const id = nanoid()
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          screen.elements.push({ ...element, id })
        }
      })
      return id
    },

    updateElement: (screenId, elementId, updates) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          const element = screen.elements.find((e) => e.id === elementId)
          if (element) Object.assign(element, updates)
        }
      }),

    removeElement: (screenId, elementId) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          screen.elements = screen.elements.filter((e) => e.id !== elementId)
        }
        if (state.selectedElementId === elementId) {
          state.selectedElementId = null
        }
      }),

    moveElement: (screenId, elementId, position) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          const element = screen.elements.find((e) => e.id === elementId)
          if (element) element.position = position
        }
      }),

    resizeElement: (screenId, elementId, size) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          const element = screen.elements.find((e) => e.id === elementId)
          if (element) element.size = size
        }
      }),

    setElementLayer: (screenId, elementId, layer) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (screen) {
          const element = screen.elements.find((e) => e.id === elementId)
          if (element) element.layer = Math.max(0, Math.min(4, layer))
        }
      }),

    setArBackground: (url) =>
      set((state) => {
        state.arBackgroundUrl = url
        state.hudOpacity = url ? 0.3 : 1
      }),

    setHudOpacity: (opacity) =>
      set((state) => {
        state.hudOpacity = Math.max(0.1, Math.min(1, opacity))
      }),
  }))
)
