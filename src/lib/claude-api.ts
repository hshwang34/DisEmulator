import type { HudScreen } from '@/types/hud'

interface ClaudeMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ClaudeStreamCallbacks {
  onToken: (token: string) => void
  onComplete: (fullText: string) => void
  onError: (error: Error) => void
}

const HUD_SYSTEM_PROMPT = `You are a HUD UI designer for the Meta Ray-Ban Display — a 600×600px heads-up display.

You generate structured JSON screen definitions using a component registry. Your output MUST be valid JSON matching this schema:

HudScreen[] — an array of screens, where each screen has:
- id: string (unique, use kebab-case like "home-main")
- name: string (human-readable screen name)
- tab: "left" | "center" | "right" (which tab this screen belongs to)
- navigation: Record<string, string> (gesture → target screen id mapping)
- elements: HudElement[] where each element has:
  - id: string (unique within screen)
  - type: one of: "text" | "header" | "icon" | "card" | "button" | "list" | "list-item" | "badge" | "divider" | "progress" | "tab-bar" | "stat-row" | "notification" | "media-controls" | "container"
  - props: object (component-specific props)
  - position: { x: number, y: number } (absolute position within 600×600 canvas)
  - size: { width: number, height: number }
  - layer: number (0-4, where 0=background, 4=foreground overlay)

Component props reference:
- text: { text, fontSize, color, fontWeight, align, opacity }
- header: { text, fontSize, color, align }
- icon: { icon (emoji/symbol), size, color }
- card: { padding, radius, background, border, blur }
- button: { label, variant: "primary"|"secondary"|"ghost", fontSize }
- list-item: { label, value, icon, fontSize }
- badge: { text, color, background, fontSize }
- divider: { color, thickness, vertical }
- progress: { value, max, color, trackColor, height, showLabel }
- tab-bar: { tabs: string[], activeIndex, accentColor }
- stat-row: { label, value, unit, icon, fontSize }
- notification: { title, body, icon, time, appName }
- media-controls: { title, artist, isPlaying, progress }
- container: { direction, gap, padding, align, justify }

Design rules:
- Canvas is exactly 600×600px — all elements must fit within these bounds
- Use the 3-tab paradigm: left (controls/settings), center (home/main), right (detail/grid)
- Keep text readable: minimum 14px for body, 20px+ for headers
- Limit to 5-7 visible items per screen for glanceability
- Use green accent (#00FF88) sparingly for key actions and highlights
- Leave breathing room — don't fill every pixel
- Tab bar goes at bottom of each screen (position y: ~548, centered)
- Colors use CSS variable names: "var(--hud-foreground)", "var(--hud-accent)", "var(--hud-foreground-secondary)"
- Navigation: swipe-left/right switches tabs, index-pinch selects, middle-pinch goes back

When asked to design an app, create 3-6 screens covering the key features adapted for a glanceable HUD.

IMPORTANT: Return ONLY the JSON array. No markdown, no code fences, no explanation. Just the raw JSON.`

export async function streamClaudeResponse(
  apiKey: string,
  model: string,
  messages: ClaudeMessage[],
  currentScreenJson?: string,
  callbacks?: ClaudeStreamCallbacks,
): Promise<string> {
  const systemParts = [HUD_SYSTEM_PROMPT]
  if (currentScreenJson) {
    systemParts.push(`\nCurrent screen JSON for context:\n${currentScreenJson}`)
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: 8192,
      system: systemParts.join('\n'),
      messages,
      stream: true,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Claude API error ${response.status}: ${errorText}`)
  }

  const reader = response.body?.getReader()
  if (!reader) throw new Error('No response body')

  const decoder = new TextDecoder()
  let fullText = ''
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6)
        if (data === '[DONE]') continue

        try {
          const event = JSON.parse(data)
          if (event.type === 'content_block_delta' && event.delta?.text) {
            const token = event.delta.text
            fullText += token
            callbacks?.onToken(token)
          }
        } catch {
          // Skip non-JSON lines
        }
      }
    }
  }

  callbacks?.onComplete(fullText)
  return fullText
}

export function parseScreensFromResponse(text: string): HudScreen[] | null {
  // Try to extract JSON from the response
  let jsonStr = text.trim()

  // Remove markdown code fences if present
  const fenceMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenceMatch) {
    jsonStr = fenceMatch[1].trim()
  }

  // Try to find the JSON array
  const arrayStart = jsonStr.indexOf('[')
  const arrayEnd = jsonStr.lastIndexOf(']')
  if (arrayStart !== -1 && arrayEnd !== -1) {
    jsonStr = jsonStr.slice(arrayStart, arrayEnd + 1)
  }

  try {
    const parsed = JSON.parse(jsonStr)
    if (Array.isArray(parsed)) {
      return parsed as HudScreen[]
    }
    return null
  } catch {
    return null
  }
}
