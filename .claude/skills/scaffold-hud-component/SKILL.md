---
name: scaffold-hud-component
description: Create a new HUD component for the 600x600 display component registry.
disable-model-invocation: true
---

# Scaffold HUD Component

To add a new HUD component:

1. **Add the type** to `HudElementType` union in `src/types/hud.ts`
2. **Create the component** in `src/hud/components/hud-{name}.tsx`:
   - Use `--hud-*` CSS custom properties only (no Tailwind)
   - Accept `props: Record<string, unknown>` and destructure expected props
   - Style with inline styles using CSS variables
   - Export as named export
3. **Register** in `src/hud/registry.ts` — add to the `componentRegistry` map
4. **Add defaults** in `src/lib/hud-defaults.ts` — default size and props for the palette
5. **Verify** — typecheck passes, component renders in canvas
