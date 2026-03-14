import type { HudElement, HudElementType, GridLayout } from '@/types/hud'

/** Element types that can receive focus (interactive elements) */
const FOCUSABLE_TYPES: Set<HudElementType> = new Set([
  'button',
  'notification',
  'stat-row',
  'media-controls',
  'card',
  'list-item',
  'toggle',
  'input',
  'slider',
  'app-tile',
])

export function isFocusable(el: HudElement): boolean {
  return FOCUSABLE_TYPES.has(el.type)
}

/** Threshold for grouping elements into the same row or column */
const ROW_THRESHOLD = 20 // elements within 20px Y are on the same row

/** Group focusable elements into rows (by Y position) */
function getRows(elements: HudElement[]): HudElement[][] {
  const focusable = elements.filter(isFocusable)
  if (focusable.length === 0) return []

  // Sort by Y then X
  const sorted = [...focusable].sort((a, b) => {
    const dy = a.position.y - b.position.y
    if (Math.abs(dy) > ROW_THRESHOLD) return dy
    return a.position.x - b.position.x
  })

  // Group into rows
  const rows: HudElement[][] = []
  let currentRow: HudElement[] = [sorted[0]]

  for (let i = 1; i < sorted.length; i++) {
    const prev = currentRow[0]
    const curr = sorted[i]
    if (Math.abs(curr.position.y - prev.position.y) <= ROW_THRESHOLD) {
      currentRow.push(curr)
    } else {
      // Sort row by X before pushing
      currentRow.sort((a, b) => a.position.x - b.position.x)
      rows.push(currentRow)
      currentRow = [curr]
    }
  }
  currentRow.sort((a, b) => a.position.x - b.position.x)
  rows.push(currentRow)

  return rows
}

/** Get all focusable elements sorted top-to-bottom, left-to-right */
export function getFocusableElements(elements: HudElement[]): HudElement[] {
  return getRows(elements).flat()
}

/** Get the default (first) focusable element on a screen */
export function getDefaultFocusId(elements: HudElement[]): string | null {
  const focusable = getFocusableElements(elements)
  return focusable[0]?.id ?? null
}

/**
 * Grid-based focus navigation.
 * - Left/right: move within the same row only
 * - Up/down: move to the nearest element in the same column on the adjacent row
 */
export function findNextFocus(
  elements: HudElement[],
  currentId: string,
  direction: 'up' | 'down' | 'left' | 'right'
): string | null {
  const rows = getRows(elements)
  if (rows.length === 0) return null

  // Find current element's row and column index
  let rowIdx = -1
  let colIdx = -1
  for (let r = 0; r < rows.length; r++) {
    const c = rows[r].findIndex((el) => el.id === currentId)
    if (c !== -1) {
      rowIdx = r
      colIdx = c
      break
    }
  }
  if (rowIdx === -1) return null

  const currentEl = rows[rowIdx][colIdx]

  switch (direction) {
    case 'left': {
      // Move to previous element in same row
      if (colIdx > 0) return rows[rowIdx][colIdx - 1].id
      return null // no element to the left — caller handles tab navigation
    }
    case 'right': {
      // Move to next element in same row
      if (colIdx < rows[rowIdx].length - 1) return rows[rowIdx][colIdx + 1].id
      return null // no element to the right — caller handles tab navigation
    }
    case 'up': {
      // Move to the closest-column element in the row above
      if (rowIdx <= 0) return null
      return findClosestInRow(rows[rowIdx - 1], currentEl)
    }
    case 'down': {
      // Move to the closest-column element in the row below
      if (rowIdx >= rows.length - 1) return null
      return findClosestInRow(rows[rowIdx + 1], currentEl)
    }
  }
}

/** Find the element in a row whose X position is closest to the given element */
function findClosestInRow(row: HudElement[], target: HudElement): string | null {
  if (row.length === 0) return null

  const targetCx = target.position.x + target.size.width / 2
  let best = row[0]
  let bestDist = Math.abs((row[0].position.x + row[0].size.width / 2) - targetCx)

  for (let i = 1; i < row.length; i++) {
    const cx = row[i].position.x + row[i].size.width / 2
    const dist = Math.abs(cx - targetCx)
    if (dist < bestDist) {
      best = row[i]
      bestDist = dist
    }
  }

  return best.id
}

/**
 * Grid-based focus navigation using the explicit GridLayout structure.
 * - Left/right: prev/next cell in same row (null at boundary → tab switch)
 * - Up/down: same cellIndex (clamped) in adjacent row, skip non-focusable
 */
export function findNextFocusGrid(
  grid: GridLayout,
  elements: HudElement[],
  currentId: string,
  direction: 'up' | 'down' | 'left' | 'right'
): string | null {
  const elementsById = new Map(elements.map((el) => [el.id, el]))

  // Find current element's position in grid
  let rowIdx = -1
  let cellIdx = -1
  for (let r = 0; r < grid.rows.length; r++) {
    const c = grid.rows[r].cells.findIndex((cell) => cell.elementId === currentId)
    if (c !== -1) {
      rowIdx = r
      cellIdx = c
      break
    }
  }

  // Also check sticky headers — treat them as row -1
  const stickyIdx = grid.stickyHeaderIds.indexOf(currentId)
  if (stickyIdx !== -1) {
    if (direction === 'down' && grid.rows.length > 0) {
      // Move to first focusable cell in first row
      const firstRow = grid.rows[0]
      for (const cell of firstRow.cells) {
        const el = elementsById.get(cell.elementId)
        if (el && isFocusable(el)) return cell.elementId
      }
    }
    return null
  }

  if (rowIdx === -1) return null

  const currentRow = grid.rows[rowIdx]

  switch (direction) {
    case 'left': {
      // Move to previous focusable cell in same row
      for (let i = cellIdx - 1; i >= 0; i--) {
        const el = elementsById.get(currentRow.cells[i].elementId)
        if (el && isFocusable(el)) return currentRow.cells[i].elementId
      }
      return null
    }
    case 'right': {
      for (let i = cellIdx + 1; i < currentRow.cells.length; i++) {
        const el = elementsById.get(currentRow.cells[i].elementId)
        if (el && isFocusable(el)) return currentRow.cells[i].elementId
      }
      return null
    }
    case 'up': {
      // Move up through rows, same cellIndex clamped
      for (let r = rowIdx - 1; r >= 0; r--) {
        const targetRow = grid.rows[r]
        const targetCellIdx = Math.min(cellIdx, targetRow.cells.length - 1)
        if (targetCellIdx < 0) continue
        const el = elementsById.get(targetRow.cells[targetCellIdx].elementId)
        if (el && isFocusable(el)) return targetRow.cells[targetCellIdx].elementId
      }
      // Check sticky headers
      for (let i = grid.stickyHeaderIds.length - 1; i >= 0; i--) {
        const el = elementsById.get(grid.stickyHeaderIds[i])
        if (el && isFocusable(el)) return grid.stickyHeaderIds[i]
      }
      return null
    }
    case 'down': {
      for (let r = rowIdx + 1; r < grid.rows.length; r++) {
        const targetRow = grid.rows[r]
        const targetCellIdx = Math.min(cellIdx, targetRow.cells.length - 1)
        if (targetCellIdx < 0) continue
        const el = elementsById.get(targetRow.cells[targetCellIdx].elementId)
        if (el && isFocusable(el)) return targetRow.cells[targetCellIdx].elementId
      }
      return null
    }
  }
}

/**
 * Get sequential next/prev for when spatial navigation doesn't find a match.
 * This does NOT wrap — returns null if at the boundary.
 */
export function findSequentialFocus(
  elements: HudElement[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  const focusable = getFocusableElements(elements)
  if (focusable.length === 0) return null

  const currentIdx = focusable.findIndex((el) => el.id === currentId)
  if (currentIdx === -1) return focusable[0]?.id ?? null

  if (direction === 'next') {
    return currentIdx < focusable.length - 1 ? focusable[currentIdx + 1].id : null
  } else {
    return currentIdx > 0 ? focusable[currentIdx - 1].id : null
  }
}
