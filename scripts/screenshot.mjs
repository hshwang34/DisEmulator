#!/usr/bin/env node
/**
 * Takes a screenshot of the DisEmulator app.
 * Usage:
 *   node scripts/screenshot.mjs                    # full page
 *   node scripts/screenshot.mjs --canvas            # just the 600x600 HUD canvas
 *   node scripts/screenshot.mjs --output path.png   # custom output path
 */
import puppeteer from 'puppeteer'
import { existsSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'

const args = process.argv.slice(2)
const canvasOnly = args.includes('--canvas')
const outputIdx = args.indexOf('--output')
const defaultName = canvasOnly ? 'canvas-screenshot.png' : 'full-screenshot.png'
const outputPath = outputIdx !== -1
  ? resolve(args[outputIdx + 1])
  : resolve('screenshots', defaultName)
const url = args.find(a => a.startsWith('http')) ?? 'http://localhost:5173'

// Ensure output directory exists
const dir = dirname(outputPath)
if (!existsSync(dir)) mkdirSync(dir, { recursive: true })

async function main() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })

  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 })

  // Wait a moment for rendering
  await new Promise(r => setTimeout(r, 1000))

  if (canvasOnly) {
    const canvas = await page.$('.hud-canvas')
    if (!canvas) {
      console.error('Error: .hud-canvas element not found')
      await browser.close()
      process.exit(1)
    }
    await canvas.screenshot({ path: outputPath })
  } else {
    await page.screenshot({ path: outputPath, fullPage: false })
  }

  console.log(`Screenshot saved to: ${outputPath}`)
  await browser.close()
}

main().catch((err) => {
  console.error('Screenshot failed:', err.message)
  process.exit(1)
})
