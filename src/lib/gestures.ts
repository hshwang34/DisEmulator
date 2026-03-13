import type { GestureType } from '@/types/gesture'
import { useCanvasStore } from '@/stores/canvas-store'
import { useFlowStore } from '@/stores/flow-store'
import { findNextFocus, getDefaultFocusId } from '@/lib/focus-navigation'

const TAB_ORDER: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right']

export function handleGesture(gesture: GestureType) {
  const canvasStore = useCanvasStore.getState()
  const flowStore = useFlowStore.getState()

  if (!canvasStore.simulateMode) return

  switch (gesture) {
    case 'swipe-left':
    case 'swipe-right':
    case 'swipe-up':
    case 'swipe-down': {
      handleNavigation(gesture, canvasStore, flowStore)
      break
    }
    case 'index-pinch': {
      handleActivation(canvasStore)
      break
    }
    case 'middle-pinch': {
      // Back / toggle display — check screen navigation mapping
      const activeScreen = canvasStore.app.screens.find(
        (s) => s.id === canvasStore.activeScreenId
      )
      if (activeScreen?.navigation['middle-pinch']) {
        canvasStore.setActiveScreen(activeScreen.navigation['middle-pinch'])
      }
      break
    }
  }
}

function handleNavigation(
  gesture: 'swipe-left' | 'swipe-right' | 'swipe-up' | 'swipe-down',
  canvasStore: ReturnType<typeof useCanvasStore.getState>,
  flowStore: ReturnType<typeof useFlowStore.getState>
) {
  const screen = canvasStore.app.screens.find((s) => s.id === canvasStore.activeScreenId)
  if (!screen) return

  const focusedId = canvasStore.focusedElementId
  const isHorizontal = gesture === 'swipe-left' || gesture === 'swipe-right'

  // Map swipe gestures to focus movement directions
  const dirMap: Record<string, 'up' | 'down' | 'left' | 'right'> = {
    'swipe-up': 'up',
    'swipe-down': 'down',
    'swipe-left': 'left',
    'swipe-right': 'right',
  }
  const direction = dirMap[gesture]

  // If nothing is focused, focus the first element
  if (!focusedId) {
    const defaultId = getDefaultFocusId(screen.elements)
    if (defaultId) canvasStore.setFocusedElement(defaultId)
    return
  }

  // Try spatial navigation: is there a focusable element in this direction?
  const spatialNext = findNextFocus(screen.elements, focusedId, direction)

  if (spatialNext) {
    // There's an element in that direction — move focus to it
    canvasStore.setFocusedElement(spatialNext)
    return
  }

  // No element found in that direction.
  // For left/right: navigate to the next/previous tab (screen)
  if (isHorizontal) {
    navigateTab(gesture as 'swipe-left' | 'swipe-right', canvasStore, flowStore)
    return
  }

  // For up/down with no spatial match: stay put (no wrapping)
}

function navigateTab(
  gesture: 'swipe-left' | 'swipe-right',
  canvasStore: ReturnType<typeof useCanvasStore.getState>,
  flowStore: ReturnType<typeof useFlowStore.getState>
) {
  const currentIdx = TAB_ORDER.indexOf(flowStore.activeTab)

  // swipe-right = move to next tab (right), swipe-left = move to prev tab (left)
  if (gesture === 'swipe-right' && currentIdx < TAB_ORDER.length - 1) {
    const nextTab = TAB_ORDER[currentIdx + 1]
    flowStore.setActiveTab(nextTab)
    const screens = canvasStore.app.screens.filter((s) => s.tab === nextTab)
    if (screens[0]) canvasStore.setActiveScreen(screens[0].id)
  } else if (gesture === 'swipe-left' && currentIdx > 0) {
    const prevTab = TAB_ORDER[currentIdx - 1]
    flowStore.setActiveTab(prevTab)
    const screens = canvasStore.app.screens.filter((s) => s.tab === prevTab)
    if (screens[0]) canvasStore.setActiveScreen(screens[0].id)
  }
}

function handleActivation(
  canvasStore: ReturnType<typeof useCanvasStore.getState>
) {
  const focusedId = canvasStore.focusedElementId
  const screen = canvasStore.app.screens.find(
    (s) => s.id === canvasStore.activeScreenId
  )

  if (!focusedId || !screen) {
    // Fall back to screen-level navigation
    if (screen?.navigation['index-pinch']) {
      canvasStore.setActiveScreen(screen.navigation['index-pinch'])
    }
    return
  }

  const element = screen.elements.find((e) => e.id === focusedId)
  if (!element) return

  // Check if the element has a navigation target
  if (screen.navigation[focusedId]) {
    canvasStore.setActiveScreen(screen.navigation[focusedId])
    return
  }

  // For tab-bar: navigate to the tab
  if (element.type === 'tab-bar') {
    // Tab bar activation could toggle through tabs or stay
    // For now, the tab-bar swipe handles this
    return
  }

  // Fall back to screen-level index-pinch navigation
  if (screen.navigation['index-pinch']) {
    canvasStore.setActiveScreen(screen.navigation['index-pinch'])
  }
}
