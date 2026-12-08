import { describe, expect, it } from 'vitest'
import { PROJECTS } from './projects'
import { SYSTEMS, SYSTEM_DOMAINS } from './systems'
import { PUBLICATIONS, validatePublication, type Publication } from './publications'
import { CERTIFICATIONS, EDUCATION, visibleEducation } from './credentials'

describe('system explorer data', () => {
  it('places every system in a known domain', () => {
    for (const system of SYSTEMS) expect(SYSTEM_DOMAINS).toContain(system.domain)
  })
  it('maps every system to a real project with unique ids', () => {
    const projectIds = new Set(PROJECTS.map(project => project.id))
    expect(new Set(SYSTEMS.map(system => system.id)).size).toBe(SYSTEMS.length)
    for (const system of SYSTEMS) expect(projectIds.has(system.id)).toBe(true)
  })
  it('gives each system its own component set instead of a fixed number of options', () => {
    expect(new Set(SYSTEMS.map(system => system.nodes.length)).size).toBeGreaterThan(2)
    for (const system of SYSTEMS) {
      expect(system.nodes.length).toBeGreaterThanOrEqual(4)
      expect(new Set(system.nodes.map(node => node.id)).size).toBe(system.nodes.length)
      for (const node of system.nodes) {
        expect(['verified', 'partial', 'planned']).toContain(node.state)
        expect(node.title && node.status && node.detail).toBeTruthy()
      }
    }
  })
  it('never presents a specification-only system as implemented', () => {
    const helios = SYSTEMS.find(system => system.id === 'helios')
    expect(helios?.nodes.every(node => node.state === 'planned')).toBe(true)
  })
})

describe('publication structure', () => {
  const base: Publication = { id: 'x', title: 'T', authors: ['A'], status: 'draft' }
  it('ships empty until real papers are supplied', () => {
    expect(PUBLICATIONS.filter(item => validatePublication(item).length > 0)).toEqual([])
  })
  it('requires evidence for each stronger status', () => {
    expect(validatePublication(base)).toEqual([])
    expect(validatePublication({ ...base, status: 'published' })).not.toEqual([])
    expect(validatePublication({ ...base, status: 'accepted' })).not.toEqual([])
    expect(validatePublication({ ...base, status: 'preprint' })).not.toEqual([])
    expect(validatePublication({ ...base, status: 'published', venue: 'V', date: '2027', doi: '10.1/x' })).toEqual([])
    expect(validatePublication({ ...base, authors: [] })).not.toEqual([])
    expect(validatePublication({ ...base, url: 'http://example.com' })).not.toEqual([])
  })
})

describe('education and certifications', () => {
  it('keeps unconfirmed education unpublished', () => {
    expect(EDUCATION.some(record => !record.visible && record.pending)).toBe(true)
    expect(visibleEducation().every(record => record.visible)).toBe(true)
    expect(visibleEducation().map(record => record.id)).toEqual(['hsc', 'pict'])
  })
  it('lists the Anthropic Academy courses side by side', () => {
    expect(CERTIFICATIONS.map(cert => cert.title)).toEqual(['Claude 101', 'Building with the Claude API', 'Claude Code in Action', 'Introduction to MCP'])
  })
})

describe('publication labels', () => {
  it('covers every status in each built-in locale and falls back to English', async () => {
    const { publicationLabels } = await import('../i18n/publicationLabels')
    for (const code of ['en', 'de', 'fr', 'hi', 'mr']) {
      for (const status of ['draft', 'review', 'preprint', 'accepted', 'published'] as const) expect(publicationLabels(code).status[status]).toBeTruthy()
    }
    expect(publicationLabels('xx').heading).toBe('Research and publications')
  })
})
