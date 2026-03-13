---
name: generate-hud-ui
description: Generate a full HUD UI pipeline for any app within 600x600 display constraints. Use when asked to design an app for the display.
---

# Generate HUD UI

When asked to design an app for the Meta Ray-Ban Display:

1. **Research the target app** — identify its core features, primary use cases, and UI patterns
2. **Prioritize for glanceability** — select 3-5 key features that work on a 600×600 HUD
3. **Design the screen flow** — plan 3-6 screens using the 3-tab navigation (left: controls, center: home, right: detail)
4. **Generate JSON screens** — create structured `HudScreen[]` JSON using the component registry types from `src/types/hud.ts`
5. **Write to canvas store** — update the Zustand store with the generated screens
6. **Verify visually** — screenshot the canvas to confirm layout quality

## Component Types Available
Read `src/types/hud.ts` for the full `HudElementType` union and `HudElement` interface.
Read `src/hud/registry.ts` for all registered component types.

## Constraints
- Canvas is exactly 600×600px
- Use HUD design tokens (--hud-* CSS variables)
- Elements have layers 0-4 for depth
- Navigation uses gestures: swipe left/right for tabs, index pinch for select, middle pinch for back
- Keep text sizes readable: minimum 14px for body, 20px+ for headers
- Limit information density — this is a glanceable HUD, not a phone screen
