// Temporary CI diagnostic: locate the Language dropdown button at 360x900
// and print its rect plus the positioning/overflow chain of its ancestors.
const { chromium } = require('@playwright/test')
async function main() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 360, height: 900 } })
  await page.goto('http://127.0.0.1:5173')
  await page.waitForTimeout(800)
  await page.locator('.preferences-trigger').click()
  await page.waitForTimeout(800)
  const info = await page.evaluate(() => {
    const out = []
    const buttons = [...document.querySelectorAll('button')].filter(b => (b.textContent || '').trim().startsWith('Language'))
    for (const b of buttons) {
      const r = b.getBoundingClientRect()
      const chain = []
      let el = b
      while (el && el !== document.documentElement) {
        const cs = getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        chain.push(
          el.tagName + '.' + String(el.className).slice(0, 40) +
          ' pos=' + cs.position + ' ovf=' + cs.overflow + ' transform=' + (cs.transform === 'none' ? 'none' : 'yes') +
          ' top=' + Math.round(rect.top) + ' left=' + Math.round(rect.left) +
          ' w=' + Math.round(rect.width) + ' h=' + Math.round(rect.height)
        )
        el = el.parentElement
      }
      out.push({ rect: { top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }, chain })
    }
    const panel = document.querySelector('.preferences-panel')
    const pr = panel ? panel.getBoundingClientRect() : null
    out.push({ panel: pr ? { top: Math.round(pr.top), left: Math.round(pr.left), w: Math.round(pr.width), h: Math.round(pr.height) } : null, scrollY: window.scrollY, innerHeight: window.innerHeight, innerWidth: window.innerWidth })
    return out
  })
  console.log('DIAGNOSTIC ' + JSON.stringify(info, null, 1))
  await browser.close()
}
main().catch(err => { console.error('DIAGNOSTIC FAILED', err); process.exit(0) })
