import type { HudApp } from '@/types/hud'

const SHARE_PREFIX = 'share='

export function encodeAppState(app: HudApp): string {
  const json = JSON.stringify(app)
  return btoa(unescape(encodeURIComponent(json)))
}

export function decodeAppState(hash: string): HudApp | null {
  try {
    const encoded = hash.startsWith('#') ? hash.slice(1) : hash
    if (!encoded.startsWith(SHARE_PREFIX)) return null
    const base64 = encoded.slice(SHARE_PREFIX.length)
    const json = decodeURIComponent(escape(atob(base64)))
    const parsed = JSON.parse(json)
    if (!parsed || !parsed.id || !parsed.name || !Array.isArray(parsed.screens)) {
      return null
    }
    return parsed as HudApp
  } catch {
    return null
  }
}

export function generateShareUrl(app: HudApp): string {
  return (
    window.location.origin +
    window.location.pathname +
    '#' +
    SHARE_PREFIX +
    encodeAppState(app)
  )
}
