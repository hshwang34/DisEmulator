---
name: visual-verify
description: Screenshot the DisEmulator app and evaluate the visual quality of the UI. Run this after making UI changes.
---

# Visual Verify

Take a screenshot of the running DisEmulator app and evaluate its visual quality.

## Steps

1. **Ensure dev server is running** — check if `http://localhost:5173` is reachable. If not, start it with `npm run dev &` and wait 3 seconds.

2. **Take screenshots** — run both:
   ```bash
   node scripts/screenshot.mjs --output screenshots/full.png
   node scripts/screenshot.mjs --canvas --output screenshots/canvas.png
   ```

3. **View the screenshots** — use the Read tool to view:
   - `screenshots/full.png` — the full app layout (panels, toolbar, controls)
   - `screenshots/canvas.png` — just the 600×600 HUD canvas

4. **Evaluate the UI** and check for:
   - **Layout**: proper panel proportions, nothing crushed or overflowing
   - **Canvas**: 600×600 HUD renders correctly, elements positioned properly
   - **Typography**: readable at scale, proper hierarchy (headers > body > metadata)
   - **Colors**: dark theme consistent, HUD uses green accent on black
   - **Spacing**: nothing cramped, consistent gaps between elements
   - **Controls**: gesture panel, flow panel, chat panel all functional-looking
   - **Depth**: layer stacking visible via shadows/brightness on canvas elements

5. **Report** findings and suggest specific fixes if issues are found.
