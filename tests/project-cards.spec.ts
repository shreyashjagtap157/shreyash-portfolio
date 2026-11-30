import { test, expect } from '@playwright/test'

test('featured projects render bespoke artwork, maturity badges and capped tag rows', async ({ page }) => {
  await page.goto('/')
  for (const id of ['omni', 'nexus', 'kilo', 'helios', 'uep']) {
    await expect(page.locator(`.project-card .project-art[data-art="${id}"]`)).toHaveCount(1)
  }
  await expect(page.locator('.project-card .tag.s').first()).toBeVisible()
  const cardTags = page.locator('.project-card .tags').first()
  await expect(cardTags.locator('.tag').last()).toHaveText(/^\+\d+$/)
})

test('project summaries clamp on cards while the detail view keeps the artwork', async ({ page }) => {
  await page.goto('/')
  const clamp = await page.locator('.project-card .desc').first().evaluate(element => getComputedStyle(element).webkitLineClamp)
  expect(Number(clamp)).toBeGreaterThanOrEqual(2)
  const first = page.locator('.project-card').first()
  await first.locator('.project-title').click()
  await expect(page.locator('#project-detail')).toBeVisible()
  await expect(page.locator('#project-detail .project-art')).toHaveCount(1)
  await page.goBack()
  await expect(page.locator('.project-card').first()).toBeVisible()
})

test('artwork stays fully visible under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.project-card .project-art').first()).toBeVisible()
  await expect(page.locator('.project-card .tag.s').first()).toBeVisible()
})
