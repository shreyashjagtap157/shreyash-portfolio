import { test, expect } from '@playwright/test'

test('system explorer shows a different set of components for each system', async ({ page }) => {
  await page.goto('/')
  const counts: number[] = []
  const pick = async (domain: string, system?: string) => {
    await page.getByRole('tab', { name: domain }).click()
    if (system) await page.getByRole('button', { name: system, exact: true }).click()
    counts.push(await page.locator('.explorer-nodes .explorer-node').count())
  }
  await pick('Languages')
  await pick('Platforms', 'AetherOS')
  await pick('Agents', 'NexusAgent')
  await pick('Agents', 'Kilo Code fork')
  await pick('Agents', 'Helios')
  await pick('Platforms', 'UEP')
  expect(new Set(counts).size).toBeGreaterThan(2)
  await page.getByRole('tab', { name: 'Agents' }).click()
  await page.getByRole('button', { name: 'Helios', exact: true }).click()
  await expect(page.locator('.explorer-readout')).toContainText('Symbolic trusted core')
})

test('education is a timeline beside the courses with owner-approved entries', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#education .education-item')).toHaveCount(3)
  await expect(page.locator('#education .cert-item')).toHaveCount(4)
  await expect(page.locator('#education')).toContainText('Anthropic Academy')
  await expect(page.locator('#education')).toContainText('Post Graduate Diploma in Advanced Computing')
  const layout = await page.locator('#education .edu-layout').evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length)
  expect(layout).toBe(2)
})

test('the reserved research section stays hidden until real publications exist', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#research')).toHaveCount(0)
})
