# DisEmulator

A gesture-controlled UI prototyping environment for the Meta Ray-Ban Display (600×600px HUD).

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 + shadcn/ui (New York style)
- Zustand + Immer for state
- react-moveable for canvas element manipulation
- @dnd-kit for drag-and-drop (palette → canvas, screen flow)
- react-resizable-panels for editor layout
- assistant-ui for AI chat panel
- MediaPipe Hands for gesture detection (runs in browser on video frames)
- Claude API (BYOK, direct browser calls via assistant-ui custom runtime)
- WebSocket client for receiving video stream from iOS companion app (future)

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — tsc --noEmit

## Architecture
- TWO separate design systems: App Shell (shadcn/Tailwind) and HUD (custom CSS vars under `.hud-canvas`)
- HUD components use `--hud-*` CSS custom properties, NOT Tailwind utilities
- App shell uses 13px base font (design tool standard)
- Component registry pattern: AI generates JSON schemas, not raw React code
- All HUD component types defined in `src/types/hud.ts`
- Component registry maps types to renderers in `src/hud/registry.ts`
- 3D depth layering: elements have z-layer property, rendered with CSS z-index + box-shadow + backdrop-blur

## Code Style
- Use ES modules (import/export), not CommonJS
- Destructure imports when possible
- Prefer named exports over default exports
- Use `cn()` from `@/lib/utils` for conditional classes in app shell components
- HUD components use inline styles with CSS custom properties, not Tailwind

## Design Tokens
- App shell tokens: `src/index.css` (@theme + shadcn CSS vars)
- HUD tokens: `src/hud/hud-tokens.css` (scoped under `.hud-canvas`)
- Fonts: Inter (UI), JetBrains Mono (code/data)
- NEVER hardcode colors — always use tokens

## Testing
- Run single tests, not full suite, for performance
- Use Playwright MCP to screenshot the 600×600 canvas for visual verification
- After UI changes, always screenshot and visually verify

## Important
- HUD canvas is 600×600px exactly — never resize it
- 3-tab navigation paradigm matches Meta Ray-Ban Display (left: controls, center: home, right: app grid)
- Gesture simulation via on-screen control panel (buttons + d-pad + slider) for testing without glasses
- MediaPipe Hands runs in browser for real gesture detection from glasses video feed
- Future: iOS companion app streams raw glasses video via WebSocket, web app processes with MediaPipe
