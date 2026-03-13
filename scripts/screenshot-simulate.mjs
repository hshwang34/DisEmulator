import puppeteer from 'puppeteer'

const output = process.argv.find(a => a.startsWith('--output='))?.split('=')[1] || '/tmp/dis-simulate.png'

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 15000 })
await page.waitForSelector('.hud-canvas', { timeout: 5000 })

// Click the Simulate button
const buttons = await page.$$('button')
for (const btn of buttons) {
  const text = await page.evaluate(el => el.textContent, btn)
  if (text?.includes('Simulate')) {
    await btn.click()
    break
  }
}

// Wait a moment for state to update
await new Promise(r => setTimeout(r, 500))

await page.screenshot({ path: output, fullPage: false })
console.log(`Screenshot saved to: ${output}`)
await browser.close()
