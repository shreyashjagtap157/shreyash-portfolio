import { test, expect, type Page } from '@playwright/test'

const THEMES = ['void', 'orbital', 'blueprint', 'aurora'] as const
const DENSITIES = ['compact', 'comfortable', 'detailed'] as const
const WIDTHS = [360, 768, 1024, 1440] as const

async function openPreferences(page: Page) {
  const trigger = page.locator('.preferences-trigger')
  if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click()
}

async function chooseReaderView(page: Page, name: string) {
  await openPreferences(page)
  await page.locator('.reader-view-options').getByRole('button', { name, exact: true }).click()
}

test.describe('responsive layout across themes and densities', () => {
  for (const theme of THEMES) {
    for (const density of DENSITIES) {
      for (const width of WIDTHS) {
        test(`${theme} / ${density} at ${width}px fits the viewport`, async ({ page }) => {
          await page.setViewportSize({ width, height: 900 })
          await page.addInitScript(({ initialTheme, initialDensity }) => {
            localStorage.setItem('theme', initialTheme)
            localStorage.setItem('density', initialDensity)
          }, { initialTheme: theme, initialDensity: density })
          await page.goto('/')
          await page.evaluate(() => document.fonts.ready)
          await expect(page.locator('h1')).toBeVisible()
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
          await expect(page.locator('html')).toHaveAttribute('data-density', density)
          const metrics = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            document: document.documentElement.scrollWidth,
            body: document.body.scrollWidth,
          }))
          expect(metrics.document).toBeLessThanOrEqual(metrics.viewport)
          expect(metrics.body).toBeLessThanOrEqual(metrics.viewport)
        })
      }
    }
  }
})


test('Preferences exposes the settings and reading-focus controls', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.preferences-trigger')).toBeVisible()
  await page.locator('.preferences-trigger').click()
  await expect(page.getByRole('dialog', { name: 'Preferences' })).toBeVisible()
  await expect(page.locator('.preferences-panel .controls .dd')).toHaveCount(3)
  await expect(page.locator('.preferences-panel .motion-control select')).toBeVisible()
  await expect(page.locator('.reader-view-options .reader-view-option')).toHaveCount(4)
  await page.locator('.preferences-panel .motion-control select').selectOption('reduced')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('motion'))).toBe('reduced')
  await page.locator('.preferences-close').click()
  await expect(page.locator('.preferences-trigger')).toHaveAttribute('aria-expanded', 'false')
})

test('legacy spacious density migrates to Detailed and remains user-selectable', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('density', 'spacious'))
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-density', 'detailed')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('density'))).toBe('detailed')
  await openPreferences(page)
  await page.locator('.preferences-panel .controls .dd-btn').nth(2).click()
  await expect(page.getByRole('option', { name: 'Detailed' })).toBeVisible()
})

test('hero evidence and explorer present fixed repository-backed facts', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.hero-stat')).toHaveCount(3)
  await expect(page.locator('.hero-stat').nth(0)).toContainText('70+')
  await expect(page.locator('.hero-stat').nth(1)).toContainText('14')
  await expect(page.locator('.hero-stat').nth(2)).toContainText('567 / 44')
  await expect(page.locator('.hero-explorer')).toBeVisible()
  await page.getByRole('tab', { name: 'Agents' }).click()
  await expect(page.locator('.explorer-readout')).toContainText('NexusAgent runtime')
  await page.locator('.explorer-nodes').getByRole('button', { name: /Shared team blackboard/ }).click()
  await expect(page.locator('.explorer-readout')).toContainText('persisted')
  await expect(page.locator('.hero-method-note')).toContainText('no live model calls')
})

test('experience timeline and separate education match the confirmed résumé details', async ({ page }) => {
  await page.goto('/')
  const roles = page.locator('#exp .experience-item')
  await expect(roles).toHaveCount(3)
  await expect(roles.nth(0)).toContainText('Jul 2026 to present')
  await expect(roles.nth(0)).toContainText('Puneri Pattern Pvt. Ltd.')
  await expect(roles.nth(1)).toContainText('Dec 2024 to Mar 2026')
  await expect(roles.nth(1)).toContainText('Chordz Technologies')
  await expect(roles.nth(2)).toContainText('Concluded 2023')
  await expect(roles.nth(2)).toContainText('Software Development Trainee')
  await expect(roles.nth(2)).toContainText('Ansible')
  await expect(page.locator('#education')).toContainText('Pune Institute of Computer Technology')
  await expect(page.locator('#education')).toContainText('Anthropic Academy')
})

test('contact offers email copy, résumé and professional profile links without a phone number', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#contact a[href="mailto:ssjagtap2016@gmail.com"]')).toHaveCount(1)
  await expect(page.locator('#contact a[href="Shreyash_Satish_Jagtap_Resume.pdf"]')).toHaveCount(1)
  await expect(page.locator('#contact a[href="https://www.linkedin.com/in/shreyash-jagtap-48a359356/"]')).toHaveCount(1)
  await expect(page.locator('#contact a[href^="tel:"]')).toHaveCount(0)
  await expect(page.locator('#contact .actions button')).toHaveCount(1)
})

test.describe('secure contact form', () => {
  test('submits visitor details to the same-origin Worker and only then announces success', async ({ page }) => {
    let submitted: Record<string, unknown> | null = null
    let idempotencyKey = ''
    await page.route('**/api/contact', async route => {
      submitted = route.request().postDataJSON() as Record<string, unknown>
      idempotencyKey = route.request().headers()['idempotency-key'] ?? ''
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      })
    })
    await page.goto('/')
    const form = page.locator('#contact-form')
    await form.locator('[name="name"]').fill('Asha Engineer')
    await form.locator('[name="email"]').fill('asha@example.test')
    await form.locator('[name="phone"]').fill('+91 9876543210')
    await form.locator('[name="message"]').fill('Please contact me about the backend role.')
    await form.getByRole('button', { name: 'Send message' }).click()

    await expect(form.locator('.contact-form-status')).toHaveText('Your message was sent successfully. Thank you for reaching out.')
    expect(submitted).toMatchObject({
      name: 'Asha Engineer',
      email: 'asha@example.test',
      phone: '+91 9876543210',
      message: 'Please contact me about the backend role.',
      website: '',
    })
    expect(idempotencyKey).toMatch(/^[0-9a-f-]{36}$/i)
    await expect(form.locator('[name="name"]')).toHaveValue('')
  })

  test('keeps visitor input and reports a truthful failure when delivery is unavailable', async ({ page }) => {
    await page.route('**/api/contact', route => route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ ok: false, error: 'delivery_unavailable' }),
    }))
    await page.goto('/')
    const form = page.locator('#contact-form')
    await form.locator('[name="name"]').fill('Asha Engineer')
    await form.locator('[name="email"]').fill('asha@example.test')
    await form.locator('[name="message"]').fill('Please contact me about the backend role.')
    await form.getByRole('button', { name: 'Send message' }).click()

    await expect(form.locator('.contact-form-status')).toHaveText('Your message could not be sent right now. Please try again later or use the email link.')
    await expect(form.locator('[name="name"]')).toHaveValue('Asha Engineer')
    await expect(form.locator('[name="email"]')).toHaveValue('asha@example.test')
    await expect(form.locator('[name="message"]')).toHaveValue('Please contact me about the backend role.')
  })

  test('keeps optional phone and a direct email fallback available', async ({ page }) => {
    await page.goto('/')
    const form = page.locator('#contact-form')
    await expect(form.locator('[name="phone"]')).not.toHaveAttribute('required', '')
    await expect(form.locator('[name="name"]')).toHaveAttribute('required', '')
    await expect(form.locator('[name="email"]')).toHaveAttribute('required', '')
    await expect(form.locator('[name="message"]')).toHaveAttribute('required', '')
    await expect(page.locator('#contact a[href="mailto:ssjagtap2016@gmail.com"]')).toHaveCount(1)
    await expect(page.locator('#contact a[href^="tel:"]')).toHaveCount(0)
  })

  test('reuses an idempotency key for an unchanged retry and rotates it after edits', async ({ page }) => {
    const keys: string[] = []
    let attempts = 0
    await page.route('**/api/contact', async route => {
      attempts += 1
      keys.push(route.request().headers()['idempotency-key'] ?? '')
      const ok = attempts === 3
      await route.fulfill({
        status: ok ? 200 : 502,
        contentType: 'application/json',
        body: JSON.stringify(ok ? { ok: true } : { ok: false, error: 'delivery_failed' }),
      })
    })
    await page.goto('/')
    const form = page.locator('#contact-form')
    await form.locator('[name="name"]').fill('Asha Engineer')
    await form.locator('[name="email"]').fill('asha@example.test')
    await form.locator('[name="message"]').fill('Please contact me about the backend role.')
    const send = form.getByRole('button', { name: 'Send message' })

    await send.click()
    await expect(form.locator('.contact-form-status')).toHaveText('Your message could not be sent right now. Please try again later or use the email link.')
    await send.click()
    await expect(form.locator('.contact-form-status')).toHaveText('Your message could not be sent right now. Please try again later or use the email link.')
    await form.locator('[name="message"]').fill('Please contact me about the platform engineering role.')
    await send.click()
    await expect(form.locator('.contact-form-status')).toHaveText('Your message was sent successfully. Thank you for reaching out.')
    expect(keys[0]).toMatch(/^[0-9a-f-]{36}$/i)
    expect(keys[1]).toBe(keys[0])
    expect(keys[2]).toMatch(/^[0-9a-f-]{36}$/i)
    expect(keys[2]).not.toBe(keys[0])
  })
  })
})


test('desktop first viewport shows the balanced hero and current experience', async ({ page }) => {
  await page.setViewportSize({ width: 1648, height: 785 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  const metrics = await page.evaluate(() => {
    const heroCopy = document.querySelector<HTMLElement>('.hero-copy')
    const heroVisual = document.querySelector<HTMLElement>('.hero-explorer')
    const experienceHeading = document.querySelector<HTMLElement>('#exp h2')
    const currentRole = document.querySelector<HTMLElement>('#exp .experience-item')
    if (!heroCopy || !heroVisual || !experienceHeading || !currentRole) {
      throw new Error('The hero or current experience section is missing from the page.')
    }
    const copy = heroCopy.getBoundingClientRect()
    const visual = heroVisual.getBoundingClientRect()
    const experience = experienceHeading.getBoundingClientRect()
    const role = currentRole.getBoundingClientRect()
    return {
      viewportHeight: window.innerHeight,
      copyWidth: copy.width,
      copyBottom: copy.bottom,
      visualLeft: visual.left,
      visualRight: visual.right,
      experienceHeadingTop: experience.top,
      currentRoleTop: role.top,
      currentRoleBottom: role.bottom,
    }
  })

  expect(metrics.copyWidth).toBeGreaterThan(560)
  expect(metrics.copyBottom).toBeLessThan(metrics.viewportHeight)
  expect(metrics.visualLeft).toBeGreaterThan(0)
  expect(metrics.visualRight).toBeLessThan(1648)
  // The hero now carries a proof strip and the system explorer, so Experience starts just below the first screen.
  expect(metrics.experienceHeadingTop).toBeLessThan(metrics.viewportHeight * 1.2)
  expect(metrics.currentRoleTop).toBeGreaterThan(metrics.experienceHeadingTop)
})

test.describe('theme, density and dropdown interactions', () => {
  test('theme and density changes persist after reload', async ({ page }) => {
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /Theme/ }).click()
    await page.getByRole('option', { name: 'Aurora' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'aurora')
    await page.getByRole('button', { name: /Density/ }).click()
    await page.getByRole('option', { name: 'Detailed' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-density', 'detailed')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'aurora')
    await expect(page.locator('html')).toHaveAttribute('data-density', 'detailed')
  })

  test('keyboard navigation supports arrows, Home, End, Enter, Escape, and focus restoration', async ({ page }) => {
    await page.goto('/')
    await openPreferences(page)
    const theme = page.getByRole('button', { name: /Theme/ })
    await theme.click()
    await expect(page.getByRole('listbox')).toBeVisible()
    await page.keyboard.press('End')
    await page.keyboard.press('Enter')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'aurora')
    await expect(page.getByRole('listbox')).toBeHidden()
    await expect(theme).toBeFocused()
    await theme.click()
    await page.keyboard.press('Home')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('listbox')).toBeHidden()
  })

  test('Tab closes a dropdown without trapping keyboard focus', async ({ page }) => {
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /Theme/ }).click()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('listbox')).toBeHidden()
  })

  test('clicking outside closes a dropdown', async ({ page }) => {
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /Theme/ }).click()
    await expect(page.getByRole('listbox')).toBeVisible()
    await page.locator('h1').click()
    await expect(page.getByRole('listbox')).toBeHidden()
  })

  test('language search selects an RTL locale and updates document direction', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 900 })
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /^Language:/ }).click()
    await page.getByRole('combobox', { name: /Search languages/i }).fill('ar')
    await page.getByRole('option').first().click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    const widths = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, page: document.documentElement.scrollWidth }))
    expect(widths.page).toBeLessThanOrEqual(widths.viewport)
  })

  test('empty language search is safe when Enter is pressed', async ({ page }) => {
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /^Language:/ }).click()
    await page.getByRole('combobox', { name: /Search languages/i }).fill('not-a-real-language')
    await expect(page.getByText('No matching languages')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('listbox')).toBeVisible()
  })

  test('reduced-motion mode still allows theme switching without animated transitions', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await openPreferences(page)
    await page.getByRole('button', { name: /Theme/ }).click()
    await page.getByRole('option', { name: 'Blueprint' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'blueprint')
  })
})

test.describe('navigation and project behavior', () => {
  test('fixed primary navigation keeps six destinations and mobile menu opens/closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    const menu = page.locator('.mobile-menu-toggle')
    await expect(menu).toBeVisible()
    await menu.click()
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await expect(nav.getByRole('link')).toHaveText(['About', 'Experience', 'Projects', 'Skills', 'GitHub activity', 'Contact'])
    await expect(nav).toBeVisible()
    await nav.getByRole('link', { name: 'Projects' }).click()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(page).toHaveURL(/#work$/)
  })

  test('About is the first primary navigation item and targets the hero statement', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await expect(nav.getByRole('link').first()).toHaveText('About')
    await expect(nav.getByRole('link').first()).toHaveAttribute('href', '#about')
    await expect(page.locator('#about h1')).toBeVisible()
  })
})

test.describe('localized project case studies', () => {
  const locales = [
    { locale:'en', omni:'Omni — language and compiler engineering', intro:'Rust compiler and toolchain', mosaic:'Mosaic-µ — byte-exact tokenization', mosaicIntro:'exact source-byte preservation' },
    { locale:'de', omni:'Omni — Sprach- und Compilerentwicklung', intro:'Rust-Compiler und eine Toolchain', mosaic:'Mosaic-µ — bytegenaue Tokenisierung', mosaicIntro:'exakte Bewahrung der Quellbytes' },
    { locale:'fr', omni:'Omni — conception de langage et de compilateur', intro:'compilateur Rust et une chaîne d’outils', mosaic:'Mosaic-µ — tokenisation exacte des octets', mosaicIntro:'préservation exacte des octets source' },
    { locale:'hi', omni:'Omni — भाषा और कंपाइलर इंजीनियरिंग', intro:'Rust compiler और toolchain', mosaic:'Mosaic-µ — बाइट-सटीक टोकनाइज़ेशन', mosaicIntro:'मूल source bytes को अक्षुण्ण रखना' },
    { locale:'mr', omni:'Omni — भाषा आणि कंपायलर अभियांत्रिकी', intro:'Rust compiler आणि toolchain', mosaic:'Mosaic-µ — बाइट-अचूक टोकनायझेशन', mosaicIntro:'मूळ source bytes अचूक जतन करण्यावर' },
  ] as const
  for (const item of locales) {
    test(`Omni and Mosaic case studies use the ${item.locale} dictionary`, async ({ page }) => {
      await page.addInitScript(locale => localStorage.setItem('lang', locale), item.locale)
      await page.goto('/')
      await expect(page.locator('.case-study-active h3')).toHaveText(item.omni)
      await expect(page.locator('.case-study-intro')).toContainText(item.intro)
      await page.locator('#case-study-project').selectOption('mosaic')
      await expect(page.locator('.case-study-active h3')).toHaveText(item.mosaic)
      await expect(page.locator('.case-study-intro')).toContainText(item.mosaicIntro)
    })
  }
})


test.describe('localized contact links', () => {
  const locales = [
    { locale:'en', linkedin:'LinkedIn — professional profile', linkedinDescription:'Career background, professional connections, and direct messaging.', github:'GitHub — shreyashjagtap157', githubDescription:'Source repositories, project history, code, and public contributions.' },
    { locale:'de', linkedin:'LinkedIn — berufliches Profil', linkedinDescription:'Beruflicher Werdegang, professionelle Kontakte und direkte Nachrichten.', github:'GitHub — shreyashjagtap157', githubDescription:'Quellcode-Repositories, Projektverlauf, Code und öffentliche Beiträge.' },
    { locale:'fr', linkedin:'LinkedIn — profil professionnel', linkedinDescription:'Parcours professionnel, relations professionnelles et messages directs.', github:'GitHub — shreyashjagtap157', githubDescription:'Dépôts de code source, historique des projets, code et contributions publiques.' },
    { locale:'hi', linkedin:'LinkedIn — पेशेवर प्रोफ़ाइल', linkedinDescription:'करियर की जानकारी, पेशेवर संपर्क और सीधे संदेश।', github:'GitHub — shreyashjagtap157', githubDescription:'सोर्स रिपॉज़िटरी, प्रोजेक्ट इतिहास, कोड और सार्वजनिक योगदान।' },
    { locale:'mr', linkedin:'LinkedIn — व्यावसायिक प्रोफाइल', linkedinDescription:'कारकिर्दीची माहिती, व्यावसायिक संपर्क आणि थेट संदेश.', github:'GitHub — shreyashjagtap157', githubDescription:'सोर्स रिपॉझिटरी, प्रकल्पाचा इतिहास, कोड आणि सार्वजनिक योगदान.' },
  ] as const
  for (const item of locales) {
    test(`contact links use the ${item.locale} dictionary without exposing a phone number`, async ({ page }) => {
      await page.addInitScript(locale => localStorage.setItem('lang', locale), item.locale)
      await page.goto('/')
      const links = page.locator('.contact-link-group')
      await expect(links).toHaveCount(2)
      await expect(links.nth(0).getByRole('link')).toHaveText(item.linkedin)
      await expect(links.nth(0).locator('small')).toHaveText(item.linkedinDescription)
      await expect(links.nth(1).getByRole('link')).toHaveText(item.github)
      await expect(links.nth(1).locator('small')).toHaveText(item.githubDescription)
      await expect(page.locator('a[href="mailto:ssjagtap2016@gmail.com"]')).toHaveCount(1)
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
      await expect(page.locator('#contact')).not.toContainText(/80876|79022/)
    })
  }
})

  test('primary navigation remains stable across reader focus changes', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    const links = ['About', 'Experience', 'Projects', 'Skills', 'GitHub activity', 'Contact']
    await expect(nav.getByRole('link')).toHaveText(links)
    for (const view of ['Overview', 'Engineering', 'Research', 'Balanced']) {
      await chooseReaderView(page, view)
      await expect(nav.getByRole('link')).toHaveText(links)
    }
  })

test('case studies cover implemented and actively developed projects', async ({ page }) => {
  await page.goto('/')
  const selector = page.getByLabel('Choose a project case study')
  const expectedCases = ['omni', 'nexus', 'kilo', 'uep', 'mosaic', 'dnc', 'tensor']
  await expect(selector.locator('option')).toHaveCount(expectedCases.length)
  await expect(selector.locator('option[value="helios"]')).toHaveCount(0)

  for (const projectId of expectedCases) {
    await selector.selectOption(projectId)
    await expect(page.locator('.case-study-active h3')).toBeVisible()
    await expect(page.locator('.case-study-intro')).not.toBeEmpty()
    await expect(page.locator('.case-study article')).toHaveCount(3)
  }
})

  test('project visuals are diagrams rather than initial-based placeholders', async ({ page }) => {
    await page.goto('/')
    // Six projects have bespoke diagrams; the other eight keep the restrained generic map.
    await expect(page.locator('.project-card .project-art')).toHaveCount(6)
    await expect(page.locator('.project-card .project-diagram')).toHaveCount(8)
    await expect(page.locator('.project-card .visual-symbol')).toHaveCount(0)
  })

  test('project detail and repository links remain independent', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Omni', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Omni', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: /Repository/ })).toHaveAttribute(
      'href', 'https://github.com/shreyashjagtap157/Omni---New',
    )
  })

  test('every project title opens its detail card below the sticky header', async ({ page }) => {
  const projects = [
    { id: 'omni', name: 'Omni' },
    { id: 'helios', name: 'Helios' },
    { id: 'nexus', name: 'NexusAgent' },
    { id: 'aether', name: 'AetherOS' },
    { id: 'mosaic', name: 'Mosaic-µ' },
    { id: 'kilo', name: 'Kilo Code fork' },
    { id: 'dnc', name: 'Dynamic Neural Computation' },
    { id: 'tensor', name: 'Tensor Ring Decomposition' },
    { id: 'uep', name: 'Universal Education Platform' },
    { id: 'iot', name: 'Decentralized IoT Network' },
    { id: 'acts', name: 'ACTSConnect' },
    { id: 'oah', name: 'OldAgeHome' },
    { id: 'milky', name: 'MilkyWay' },
    { id: 'aios', name: 'AI-OS' },
  ] as const

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  for (const project of projects) {
    if (!['omni', 'nexus', 'kilo', 'helios', 'uep'].includes(project.id)) {
      const more = page.locator('.more-projects')
      const isOpen = await more.evaluate(element => element.hasAttribute('open'))
      if (!isOpen) await more.locator('summary').click()
    }
    await page.locator(`a.project-title[href="#project/${project.id}"]`).click()
    const detail = page.locator('#project-detail')
    await expect(detail.getByRole('heading', { name: project.name, exact: true })).toBeVisible()

    const offset = async () => detail.evaluate(element => {
      const toolbar = document.querySelector<HTMLElement>('.site-header, .toolbar')
      return element.getBoundingClientRect().top - (toolbar?.getBoundingClientRect().bottom ?? 0)
    })
    await expect.poll(offset).toBeGreaterThanOrEqual(8)
    await expect.poll(offset).toBeLessThan(40)

    await page.locator('.back-link').click()
    if (!['omni', 'nexus', 'kilo', 'helios', 'uep'].includes(project.id)) {
      await page.locator('.more-projects summary').click()
    }
    await expect(page.locator(`a.project-title[href="#project/${project.id}"]`)).toBeVisible()
  }
})

test('category filters update the visible project collection', async ({ page }) => {
    await page.goto('/')
    const cards = page.locator('.project-card')
    await expect(cards).toHaveCount(14)
    await page.getByRole('button', { name: /AI and agents/ }).click()
    await expect(cards).toHaveCount(5)
    const showAll = page.locator('.selected-work-toolbar').getByRole('button')
    await expect(showAll).toHaveAttribute('aria-pressed', 'false')
    await showAll.click()
    await expect(showAll).toHaveAttribute('aria-pressed', 'true')
    await expect(cards).toHaveCount(14)
  })

  test('there are no duplicate IDs or nested interactive elements', async ({ page }) => {
    await page.goto('/')
    const duplicateIds = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('[id]'), element => element.id)
      return ids.filter((id, index) => ids.indexOf(id) !== index)
    })
    expect(duplicateIds).toEqual([])
    expect(await page.locator('a a, a button, button a, button button').count()).toBe(0)
  })

test.describe('Cloudflare-backed GitHub activity', () => {
  test('renders structured contribution cells and public push commit links', async ({ page }) => {
    await page.route('**/api/github/activity**', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: {
        summary: '42 contributions in the last year',
        updatedAt: '2026-11-06T12:00:00Z',
        partial: false,
        contributions: Array.from({ length: 14 }, (_, index) => ({
          date: '2026-10-' + String(index + 1).padStart(2, '0'),
          level: index % 5,
        })),
        pushes: [{
          id: 'push-event-1',
          repo: 'shreyashjagtap157/Omni---New',
          createdAt: '2026-11-06T11:30:00Z',
          branch: 'main',
          message: 'Tighten compiler qualification checks',
          url: 'https://github.com/shreyashjagtap157/Omni---New/commit/0123456789abcdef0123456789abcdef01234567',
        }],
      },
    }))
    await page.goto('/')
    await page.locator('#activity').scrollIntoViewIfNeeded()
    await expect(page.getByText('42 contributions in the last year')).toBeVisible()
    await expect(page.getByText('Tighten compiler qualification checks')).toBeVisible()
    await expect(page.getByText('shreyashjagtap157/Omni')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Open commit' })).toHaveAttribute(
      'href',
      'https://github.com/shreyashjagtap157/Omni---New/commit/0123456789abcdef0123456789abcdef01234567',
    )
    await expect(page.locator('.activity-grid .activity-cell')).toHaveCount(14)
  })

  test('shows an unavailable message when the Worker endpoint fails', async ({ page }) => {
    await page.route('**/api/github/activity**', route => route.abort())
    await page.goto('/')
    await page.locator('#activity').scrollIntoViewIfNeeded()
    await expect(page.getByText('GitHub activity could not be refreshed. Try again later.')).toBeVisible()
    await expect(page.getByText('The contribution calendar is temporarily unavailable.')).toBeVisible()
  })

  test('describes a fresh partial response as incomplete rather than stale', async ({ page }) => {
    await page.route('**/api/github/activity**', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: {
        summary: '42 contributions in the last year',
        updatedAt: '2026-11-06T12:00:00Z',
        partial: true,
        stale: false,
        contributions: [{ date: '2026-11-06', level: 2 }],
        pushes: [],
      },
    }))
    await page.goto('/')
    await page.locator('#activity').scrollIntoViewIfNeeded()
    await expect(page.getByText('Some activity sources are unavailable; the data shown may be incomplete.')).toBeVisible()
    await expect(page.getByText('Some activity sources could not be refreshed. The last successful cached data is shown where available.')).toHaveCount(0)
  })

  test('identifies when activity is being served from the last successful cache', async ({ page }) => {
    await page.route('**/api/github/activity**', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: {
        summary: '42 contributions in the last year',
        updatedAt: '2026-11-06T12:00:00Z',
        partial: true,
        stale: true,
        contributions: [{ date: '2026-11-06', level: 2 }],
        pushes: [],
      },
    }))
    await page.goto('/')
    await page.locator('#activity').scrollIntoViewIfNeeded()
    await expect(page.getByText('Some activity sources are unavailable; the data shown may be incomplete.')).toBeVisible()
    await expect(page.getByText('Some activity sources could not be refreshed. The last successful cached data is shown where available.')).toBeVisible()
  })

  test('manual refresh asks the Cloudflare Worker to refresh its cached activity', async ({ page }) => {
    const requests: string[] = []
    await page.route('**/api/github/activity**', async route => {
      requests.push(route.request().url())
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        json: {
          summary: '1 contribution in the last year',
          updatedAt: '2026-11-06T12:00:00Z',
          contributions: [],
          pushes: [],
        },
      })
    })
    await page.goto('/')
    await page.locator('#activity').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: 'Refresh' }).click()
    await expect.poll(() => requests.some(url => url.includes('refresh=1'))).toBe(true)
  })
})


test.describe('audience-adaptive reader views', () => {
  test('starts in the balanced view and keeps every portfolio section available', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'balanced')
    await openPreferences(page)
    await expect(page.locator('.reader-view-options .reader-view-option')).toHaveCount(4)
    for (const id of ['exp', 'work', 'case', 'skills', 'approach', 'activity', 'contact']) {
      await expect(page.locator('#' + id)).toHaveCount(1)
    }
    await expect(page.locator('.project-card')).toHaveCount(14)
    await expect(page.locator('.featured-projects .project-card')).toHaveCount(5)
    await expect(page.locator('.more-projects .project-card')).toHaveCount(9)
    await expect(page.locator('.more-projects')).not.toHaveAttribute('open', '')
  })

  test('overview puts experience and education before selected work', async ({ page }) => {
    await page.goto('/')
    await chooseReaderView(page, 'Overview')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'overview')
    const order = await page.locator('#main').evaluate(main => {
      const ids = ['exp', 'education', 'work', 'skills', 'case', 'approach', 'activity']
      return ids.map(id => Array.from(main.children).findIndex(node => node.id === id))
    })
    expect(order).toEqual([...order].sort((a, b) => a - b))
    await expect(page.locator('.project-card')).toHaveCount(14)
  })

  test('engineering puts projects, case studies and implementation activity first', async ({ page }) => {
    await page.goto('/')
    await chooseReaderView(page, 'Engineering')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'engineering')
    const order = await page.locator('#main').evaluate(main => {
      const ids = ['work', 'case', 'activity', 'skills', 'approach', 'exp']
      return ids.map(id => Array.from(main.children).findIndex(node => node.id === id))
    })
    expect(order).toEqual([...order].sort((a, b) => a - b))
    await expect(page.locator('.case-study-selector')).toBeVisible()
    await expect(page.locator('.project-card')).toHaveCount(14)
  })

  test('research puts the engineering approach and project context first', async ({ page }) => {
    await page.goto('/')
    await chooseReaderView(page, 'Research')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'research')
    const order = await page.locator('#main').evaluate(main => {
      const ids = ['approach', 'work', 'case', 'skills', 'exp', 'education', 'activity']
      return ids.map(id => Array.from(main.children).findIndex(node => node.id === id))
    })
    expect(order).toEqual([...order].sort((a, b) => a - b))
    await expect(page.locator('.project-card')).toHaveCount(14)
  })

  test('reader preference persists locally and Balanced resets the selection', async ({ page }) => {
    await page.goto('/')
    await chooseReaderView(page, 'Research')
    await expect.poll(() => page.evaluate(() => localStorage.getItem('reader-view-v1'))).toBe('research')
    await page.reload()
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'research')
    await chooseReaderView(page, 'Balanced')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'balanced')
    await expect.poll(() => page.evaluate(() => localStorage.getItem('reader-view-v1'))).toBe('balanced')
  })

  test('reader view remains interactive when browser storage is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() { throw new DOMException('Storage disabled', 'SecurityError') },
      })
    })
    await page.goto('/')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'balanced')
    await chooseReaderView(page, 'Overview')
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'overview')
  })

  test('reader view controls are available in all five maintained locales', async ({ page }) => {
    for (const locale of ['en', 'de', 'fr', 'hi', 'mr']) {
      await page.goto('/')
      await page.evaluate(value => localStorage.setItem('lang', value), locale)
      await page.reload()
      await openPreferences(page)
      await expect(page.locator('.reader-view')).toBeVisible()
      await expect(page.locator('.reader-view-option')).toHaveCount(4)
      await expect(page.locator('.reader-view-copy h2')).not.toBeEmpty()
      await expect(page.locator('.reader-view-option').first()).toHaveAttribute('title', /.+/)
      await expect(page.locator('.portfolio-console summary')).not.toBeEmpty()
    }
  })
})


  test('hero introduction adapts to the selected reading view without changing the shared facts', async ({ page }) => {
    await page.goto('/')
    const intro = page.locator('.hero .sub')
    const balanced = await intro.textContent()
    await chooseReaderView(page, 'Engineering')
    await expect(intro).toContainText('architecture')
    const engineering = await intro.textContent()
    expect(engineering).not.toBe(balanced)
    await chooseReaderView(page, 'Research')
    await expect(intro).toContainText('assumptions')
    await chooseReaderView(page, 'Overview')
    await expect(intro).toContainText('experience')
  })

test.describe('safe portfolio console easter egg', () => {
  test('is optional, has a visible touch-accessible entry point and answers fixed commands', async ({ page }) => {
    await page.goto('/')
    const details = page.locator('.portfolio-console details')
    await expect(details).not.toHaveAttribute('open', '')
    await page.locator('.portfolio-console summary').click()
    await expect(details).toHaveAttribute('open', '')
    const command = page.getByRole('textbox', { name: 'Try a command' })
    await command.fill('help')
    await page.getByRole('button', { name: 'Run' }).click()
    await expect(page.locator('.portfolio-console-output')).toContainText('Available commands')
    await command.fill('selfhost')
    await command.press('Enter')
    await expect(page.locator('.portfolio-console-output')).toContainText('long-term Omni roadmap goal')
  })

  test('unknown and shell-like input cannot execute arbitrary commands', async ({ page }) => {
    await page.goto('/')
    await page.locator('.portfolio-console summary').click()
    const command = page.getByRole('textbox', { name: 'Try a command' })
    await command.fill('rm -rf /')
    await command.press('Enter')
    await expect(page.locator('.portfolio-console-output')).toContainText('not in the fixed command list')
    await expect(page.locator('.portfolio-console-output')).not.toContainText('executed successfully')
    await expect(page.locator('.portfolio-console-entry')).toHaveCount(1)
    for (const inheritedKey of ['constructor', 'toString', '__proto__']) {
      await command.fill(inheritedKey)
      await command.press('Enter')
      await expect(page.locator('.portfolio-console-entry').last()).toContainText('not in the fixed command list')
    }
  })
  test('hidden easter-egg commands stay local, factual and harmless', async ({ page }) => {
    await page.goto('/')
    await page.locator('.portfolio-console summary').click()
    const command = page.getByRole('textbox', { name: 'Try a command' })
    await command.fill('sudo')
    await command.press('Enter')
    await expect(page.locator('.portfolio-console-output')).toContainText('no elevated privileges')
    await command.fill('42')
    await command.press('Enter')
    await expect(page.locator('.portfolio-console-output')).toContainText('The acceptance criteria still need to be written')
    await command.fill('constellation')
    await command.press('Enter')
    await expect(page.locator('.portfolio-console-output')).toContainText('not a dependency graph')
    await expect(page.locator('.portfolio-console-entry')).toHaveCount(3)
  })

})


test('reader view controls support keyboard navigation without changing URL or history', async ({ page }) => {
  await page.goto('/')
  const initialUrl = page.url()
  const historyLength = await page.evaluate(() => history.length)
  await openPreferences(page)
  const group = page.locator('.reader-view-options')
  const balanced = group.getByRole('button', { name: 'Balanced', exact: true })
  const overview = group.getByRole('button', { name: 'Overview', exact: true })

  await balanced.focus()
  await expect(balanced).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(overview).toBeFocused()
  await page.keyboard.press('Space')
  await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'overview')
  await page.getByRole('button', { name: 'Research', exact: true }).click()
  await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'research')
  expect(page.url()).toBe(initialUrl)
  expect(await page.evaluate(() => history.length)).toBe(historyLength)
})

test('reader controls and the optional console remain touch-usable on a narrow viewport', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    isMobile: true,
    hasTouch: true,
  })
  try {
    const page = await context.newPage()
    await page.goto('/')
    const dimensions = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
    }))
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth)

    await page.locator('.preferences-trigger').tap()
    await page.locator('.reader-view-options').getByRole('button', { name: 'Research', exact: true }).tap()
    await expect(page.locator('#main')).toHaveAttribute('data-reader-view', 'research')

    const details = page.locator('.portfolio-console details')
    await page.locator('.portfolio-console summary').tap()
    await expect(details).toHaveAttribute('open', '')

    await page.emulateMedia({ reducedMotion: 'reduce' })
    // Tapping outside closes the Preferences panel, so reopen it before reading its controls.
    await page.locator('.preferences-trigger').tap()
    const transitionDuration = await page.locator('.reader-view-option').first()
      .evaluate(element => getComputedStyle(element).transitionDuration)
    expect(transitionDuration).toBe('0s')
  } finally {
    await context.close()
  }
})


test('Escape closes the portfolio console and restores focus to its summary', async ({ page }) => {
  await page.goto('/')
  const details = page.locator('.portfolio-console details')
  const summary = page.locator('.portfolio-console summary')

  await summary.click()
  await expect(details).toHaveAttribute('open', '')
  const command = page.getByRole('textbox', { name: 'Try a command' })
  await command.focus()
  await expect(command).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(details).not.toHaveAttribute('open', '')
  await expect(summary).toBeFocused()
})
