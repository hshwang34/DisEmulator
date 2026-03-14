import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { nanoid } from 'nanoid'
import type { HudApp, HudScreen, HudElement, GridRow } from '@/types/hud'
import { referenceScreens } from '@/lib/reference-screens'
import { decodeAppState } from '@/lib/share'
import { getDefaultFocusId, findNextFocus, findNextFocusGrid } from '@/lib/focus-navigation'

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

  // Grid layout actions
  setScreenLayoutMode: (screenId: string, mode: 'freeform' | 'grid') => void
  addGridRow: (screenId: string, afterRowId?: string) => string | null
  removeGridRow: (screenId: string, rowId: string) => void
  moveGridRow: (screenId: string, rowId: string, newIndex: number) => void
  addElementToGrid: (screenId: string, rowId: string, element: Omit<HudElement, 'id'>, colSpan?: number, insertIndex?: number) => string | null
  moveElementInGrid: (screenId: string, elementId: string, targetRowId: string, targetCellIndex: number) => void
  removeElementFromGrid: (screenId: string, elementId: string) => void
  setElementColSpan: (screenId: string, elementId: string, colSpan: number) => void
  toggleStickyHeader: (screenId: string, elementId: string) => void
  swapGridElements: (screenId: string, elementIdA: string, elementIdB: string) => void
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

        // Route to grid or freeform navigation
        if (screen.layoutMode === 'grid' && screen.grid) {
          const next = findNextFocusGrid(screen.grid, screen.elements, state.focusedElementId, direction)
          if (next) {
            state.focusedElementId = next
          }
        } else {
          const next = findNextFocus(screen.elements, state.focusedElementId, direction)
          if (next) {
            state.focusedElementId = next
          }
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

    // ── Grid layout actions ──────────────────────────────────

    setScreenLayoutMode: (screenId, mode) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen) return
        screen.layoutMode = mode
        if (mode === 'grid' && !screen.grid) {
          screen.grid = {
            rows: [],
            gap: 12,
            columnGap: 12,
            padding: 32,
            maxColumns: 2,
            stickyHeaderIds: [],
          }
        }
      }),

    addGridRow: (screenId, afterRowId) => {
      const rowId = nanoid()
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return
        const newRow: GridRow = { id: rowId, cells: [] }
        if (afterRowId) {
          const idx = screen.grid.rows.findIndex((r) => r.id === afterRowId)
          if (idx !== -1) {
            screen.grid.rows.splice(idx + 1, 0, newRow)
            return
          }
        }
        screen.grid.rows.push(newRow)
      })
      return rowId
    },

    removeGridRow: (screenId, rowId) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return
        screen.grid.rows = screen.grid.rows.filter((r) => r.id !== rowId)
      }),

    moveGridRow: (screenId, rowId, newIndex) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return
        const rows = screen.grid.rows
        const oldIdx = rows.findIndex((r) => r.id === rowId)
        if (oldIdx === -1) return
        const [row] = rows.splice(oldIdx, 1)
        rows.splice(Math.max(0, Math.min(rows.length, newIndex)), 0, row)
      }),

    addElementToGrid: (screenId, rowId, element, colSpan = 1, insertIndex) => {
      const elementId = nanoid()
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return

        // Add element to screen.elements
        screen.elements.push({ ...element, id: elementId })

        // Find target row
        const row = screen.grid!.rows.find((r) => r.id === rowId)
        if (!row) return

        // Validate colSpan fits
        const currentSpan = row.cells.reduce((sum, c) => sum + c.colSpan, 0)
        const maxCols = screen.grid!.maxColumns
        const effectiveSpan = Math.min(colSpan, maxCols - currentSpan)
        if (effectiveSpan <= 0) return

        const cell = { elementId, colSpan: effectiveSpan }
        if (insertIndex !== undefined && insertIndex >= 0 && insertIndex <= row.cells.length) {
          row.cells.splice(insertIndex, 0, cell)
        } else {
          row.cells.push(cell)
        }
      })
      return elementId
    },

    moveElementInGrid: (screenId, elementId, targetRowId, targetCellIndex) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return

        // Find source row and cell
        let sourceRow = null as typeof screen.grid.rows[0] | null
        let sourceIdx = -1
        for (const row of screen.grid.rows) {
          const idx = row.cells.findIndex((c) => c.elementId === elementId)
          if (idx !== -1) {
            sourceRow = row
            sourceIdx = idx
            break
          }
        }
        if (!sourceRow || sourceIdx === -1) return
        const movedCell = sourceRow.cells[sourceIdx]

        // Find target row
        const targetRow = screen.grid.rows.find((r) => r.id === targetRowId)
        if (!targetRow) return

        // Same row reorder
        if (sourceRow.id === targetRow.id) {
          sourceRow.cells.splice(sourceIdx, 1)
          const clampedIdx = Math.max(0, Math.min(sourceRow.cells.length, targetCellIndex))
          sourceRow.cells.splice(clampedIdx, 0, movedCell)
          return
        }

        // Different row — check capacity BEFORE removing
        const targetSpan = targetRow.cells.reduce((sum, c) => sum + c.colSpan, 0)
        if (targetSpan + movedCell.colSpan > screen.grid.maxColumns) return

        // Now safe to remove and insert
        sourceRow.cells.splice(sourceIdx, 1)
        const insertIdx = Math.max(0, Math.min(targetRow.cells.length, targetCellIndex))
        targetRow.cells.splice(insertIdx, 0, movedCell)

        // Clean up empty rows left behind
        screen.grid.rows = screen.grid.rows.filter((r) => r.cells.length > 0)
      }),

    removeElementFromGrid: (screenId, elementId) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return

        // Remove from grid rows
        for (const row of screen.grid.rows) {
          const idx = row.cells.findIndex((c) => c.elementId === elementId)
          if (idx !== -1) {
            row.cells.splice(idx, 1)
            break
          }
        }

        // Remove from sticky headers
        screen.grid.stickyHeaderIds = screen.grid.stickyHeaderIds.filter((id) => id !== elementId)

        // Remove from elements array
        screen.elements = screen.elements.filter((e) => e.id !== elementId)
        if (state.selectedElementId === elementId) {
          state.selectedElementId = null
        }
      }),

    setElementColSpan: (screenId, elementId, colSpan) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return

        for (const row of screen.grid.rows) {
          const cell = row.cells.find((c) => c.elementId === elementId)
          if (cell) {
            const otherSpan = row.cells.reduce((sum, c) => c.elementId === elementId ? sum : sum + c.colSpan, 0)
            cell.colSpan = Math.max(1, Math.min(colSpan, screen.grid.maxColumns - otherSpan))
            break
          }
        }
      }),

    toggleStickyHeader: (screenId, elementId) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid) return

        const idx = screen.grid.stickyHeaderIds.indexOf(elementId)
        if (idx !== -1) {
          // Remove from sticky, element stays in elements but not in grid rows
          screen.grid.stickyHeaderIds.splice(idx, 1)
        } else {
          screen.grid.stickyHeaderIds.push(elementId)
          // Remove from grid rows if present
          for (const row of screen.grid.rows) {
            const cellIdx = row.cells.findIndex((c) => c.elementId === elementId)
            if (cellIdx !== -1) {
              row.cells.splice(cellIdx, 1)
              break
            }
          }
        }
      }),

    swapGridElements: (screenId, elementIdA, elementIdB) =>
      set((state) => {
        const screen = state.app.screens.find((s) => s.id === screenId)
        if (!screen?.grid || elementIdA === elementIdB) return

        // Find both cells
        let cellA: { row: typeof screen.grid.rows[0]; idx: number } | null = null
        let cellB: { row: typeof screen.grid.rows[0]; idx: number } | null = null

        for (const row of screen.grid.rows) {
          for (let i = 0; i < row.cells.length; i++) {
            if (row.cells[i].elementId === elementIdA) cellA = { row, idx: i }
            if (row.cells[i].elementId === elementIdB) cellB = { row, idx: i }
          }
          if (cellA && cellB) break
        }

        if (!cellA || !cellB) return

        // Swap elementIds (keep colSpans in place so layout stays stable)
        const tmpId = cellA.row.cells[cellA.idx].elementId
        cellA.row.cells[cellA.idx].elementId = cellB.row.cells[cellB.idx].elementId
        cellB.row.cells[cellB.idx].elementId = tmpId
      }),
  }))
)
