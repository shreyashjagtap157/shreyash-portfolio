import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// Visitor-facing copy must not contain agent or engineering directives. Add a phrase here when one leaks.
const BANNED = [
  /\bavoid placeholders\b/i,
  /\bupdate the evidence register\b/i,
  /\bmust be reconciled\b/i,
  /\bpreserve interfaces\b/i,
  /\bkeep local experiments\b/i,
  /\bTODO\b/,
  /\bFIXME\b/,
]

describe('public copy guard', () => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), 'locales')
  for (const file of readdirSync(dir).filter(name => name.endsWith('.json'))) {
    it(`${file} contains no internal directives`, () => {
      const data: Record<string, unknown> = JSON.parse(readFileSync(join(dir, file), 'utf8'))
      const leaks = Object.entries(data)
        .filter(([, value]) => typeof value === 'string')
        .filter(([, value]) => BANNED.some(pattern => pattern.test(value as string)))
        .map(([key]) => key)
      expect(leaks).toEqual([])
    })
  }
})
