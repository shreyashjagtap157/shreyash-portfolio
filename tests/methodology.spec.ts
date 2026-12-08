import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

test.describe('Specify → Build → Verify → Report methodology', () => {
  test('keeps all four stages, outputs and the feedback loop in Compact density', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('density', 'compact'))
    await page.goto('/')
    const section = page.locator('#approach')
    const stages = section.locator('.approach-grid > li')
    await expect(stages).toHaveCount(4)
    await expect(stages.locator('h3')).toHaveText(['Specify', 'Build', 'Verify', 'Report'])
    await expect(section.locator('.approach-output')).toHaveCount(4)
    await expect(section.locator('.approach-output').first()).toContainText('Output')
    await expect(section.locator('.approach-feedback')).toBeVisible()
    await expect(section.locator('.approach-feedback')).toContainText('Route failures back to their cause')
    await expect(stages.first().locator('.approach-detail')).toBeHidden()
    await expect(stages.first().locator('.approach-evidence')).toBeHidden()
    await expect(stages.first().locator('.approach-record')).toBeHidden()
  })

  test('Comfortable density adds explanations and source examples', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('density', 'comfortable'))
    await page.goto('/')
    const section = page.locator('#approach')
    await expect(section.locator('.approach-grid > li')).toHaveCount(4)
    await expect(section.locator('.approach-detail').first()).toBeVisible()
    await expect(section.locator('.approach-evidence')).toHaveCount(4)
    await expect(section.locator('.approach-evidence').nth(0)).toHaveAttribute(
      'href',
      '#specify-evidence',
    )
    await expect(section.locator('.approach-evidence-page')).toHaveCount(4)
    await expect(section.locator('.approach-record').first()).toBeHidden()
  })

  test('Detailed density adds acceptance gates and explicit limitations', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('density', 'detailed'))
    await page.goto('/')
    const section = page.locator('#approach')
    await expect(section.locator('.approach-grid > li')).toHaveCount(4)
    await expect(section.locator('.approach-record')).toHaveCount(4)
    await expect(section.locator('.approach-record').first()).toBeVisible()
    await expect(section.locator('.approach-record').first()).toContainText('Acceptance gate')
    await expect(section.locator('.approach-record').first()).toContainText('Limit / decision')
    await expect(section.locator('.approach-evidence')).toHaveCount(4)
  })

  test('methodology remains readable on a narrow viewport without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')
    await page.locator('#approach').scrollIntoViewIfNeeded()
    const size = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      section: document.querySelector('#approach')?.scrollWidth ?? 0,
    }))
    expect(size.document).toBeLessThanOrEqual(size.viewport)
    expect(size.section).toBeLessThanOrEqual(size.viewport)
    await expect(page.locator('#approach .approach-grid > li')).toHaveCount(4)
  })

  test('methodology content is present in production prerendered HTML without JavaScript', async ({ browser }) => {
    const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
    try {
      const page = await context.newPage()
      await page.setContent(html, { waitUntil: 'domcontentloaded' })
      const section = page.locator('#approach')
      await expect(section.locator('.approach-grid > li')).toHaveCount(4)
      await expect(section.getByRole('heading', { name: 'Specify', exact: true })).toBeVisible()
      await expect(section.getByRole('heading', { name: 'Report', exact: true })).toBeVisible()
      await expect(section.locator('.approach-feedback')).toBeVisible()
    } finally {
      await context.close()
    }
  })

  test('stage labels and feedback are translated in all five maintained locales', async ({ page }) => {
    await page.goto('/')
    for (const locale of ['en', 'de', 'fr', 'hi', 'mr']) {
      await page.evaluate(value => localStorage.setItem('lang', value), locale)
      await page.reload()
      const section = page.locator('#approach')
      await expect(section.locator('.approach-grid > li')).toHaveCount(4)
      await expect(section.locator('.approach-grid h3').first()).not.toBeEmpty()
      await expect(section.locator('.approach-feedback h3')).not.toBeEmpty()
      await expect(section.locator('.approach-output')).toHaveCount(4)
    }
  })
})
