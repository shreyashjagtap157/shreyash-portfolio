import { describe, expect, it, vi } from 'vitest'
import activityWorker, {
  isCacheFresh,
  isRefreshThrottled,
  parseAtomPushes,
  parseContributionCalendar,
  parsePushes,
  refreshRetryAfterSeconds,
  resolveActivityUpdatedAt,
} from './worker'

function graphCalendar(days = [{ date: '2026-11-09', contributionCount: 3, contributionLevel: 'SECOND_QUARTILE' }], total = 3) {
  return {
    data: {
      user: {
        contributionsCollection: {
          contributionCalendar: {
            totalContributions: total,
            weeks: [{ contributionDays: days }],
          },
        },
      },
    },
  }
}

describe('GitHub activity normalization', () => {
  it('normalizes GraphQL contribution days and the annual contribution summary', () => {
    const payload = graphCalendar([
      { date: '2026-11-02', contributionCount: 8, contributionLevel: 'FOURTH_QUARTILE' },
      { date: '2026-11-01', contributionCount: 1, contributionLevel: 'FIRST_QUARTILE' },
      { date: '2026-02-30', contributionCount: 2, contributionLevel: 'SECOND_QUARTILE' },
      { date: 'invalid', contributionCount: 2, contributionLevel: 'SECOND_QUARTILE' },
      { date: '2026-11-03', contributionCount: 0, contributionLevel: 'NONE' },
      { date: '2026-11-04', contributionCount: 1, contributionLevel: 'UNKNOWN' },
    ], 12)
    expect(parseContributionCalendar(payload)).toEqual({
      summary: '12 contributions in the last year',
      contributions: [
        { date: '2026-11-01', level: 1 },
        { date: '2026-11-02', level: 4 },
        { date: '2026-11-03', level: 0 },
      ],
    })
  })

  it('deduplicates repeated contribution dates and rejects malformed GraphQL data', () => {
    const payload = graphCalendar([
      { date: '2026-11-01', contributionCount: 1, contributionLevel: 'FIRST_QUARTILE' },
      { date: '2026-11-01', contributionCount: 7, contributionLevel: 'THIRD_QUARTILE' },
      { date: '2026-11-02', contributionCount: -1, contributionLevel: 'SECOND_QUARTILE' },
    ], 8)
    expect(parseContributionCalendar(payload).contributions).toEqual([
      { date: '2026-11-01', level: 3 },
    ])
    expect(() => parseContributionCalendar({ errors: [{ message: 'denied' }] })).toThrow('GraphQL returned errors')
    expect(() => parseContributionCalendar({ data: { user: null } })).toThrow('omitted the contribution calendar')
  })

  it('keeps only safe public PushEvents and constructs validated commit links', () => {
    const pushes = parsePushes([
      {
        id: '1',
        type: 'PushEvent',
        created_at: '2026-11-06T10:00:00Z',
        repo: { name: 'owner/project' },
        payload: {
          ref: 'refs/heads/main',
          head: '0123456789abcdef0123456789abcdef01234567',
          commits: [{ sha: '0123456789abcdef0123456789abcdef01234567', message: 'A commit\nbody' }],
        },
      },
      { id: '2', type: 'IssuesEvent', created_at: '2026-11-06T11:00:00Z', repo: { name: 'owner/project' } },
      { id: '3', type: 'PushEvent', created_at: '2026-11-06T12:00:00Z', repo: { name: 'javascript:alert(1)' }, payload: {} },
      { id: '4', type: 'PushEvent', created_at: 'not-a-date', repo: { name: 'owner/project' }, payload: {} },
      null,
      { type: 'PushEvent', created_at: '2026-11-06T13:00:00Z', repo: { name: 'owner/project' }, payload: { commits: [{ message: 4 }] } },
    ])
    expect(pushes).toHaveLength(1)
    expect(pushes[0]).toMatchObject({
      repo: 'owner/project',
      branch: 'main',
      message: 'A commit',
      url: 'https://github.com/owner/project/commit/0123456789abcdef0123456789abcdef01234567',
    })
  })

  it('returns newest valid push events first and limits the activity feed to six entries', () => {
    const events = Array.from({ length: 8 }, (_, index) => ({
      id: String(index),
      type: 'PushEvent',
      created_at: new Date(Date.UTC(2026, 10, 1, index)).toISOString(),
      repo: { name: 'owner/project-' + index },
      payload: { ref: 'refs/heads/main', head: '0123456789abcdef0123456789abcdef01234567' },
    }))
    const pushes = parsePushes(events)
    expect(pushes).toHaveLength(6)
    expect(pushes[0].id).toBe('7')
    expect(pushes.at(-1)?.id).toBe('2')
  })

  it('parses only public push entries from the GitHub user Atom timeline', () => {
    const feed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>tag:github.com,2008:/shreyashjagtap157</id>
  <entry>
    <id>tag:github.com,2008:push/26621893235</id>
    <published>2026-11-09T05:24:27Z</published>
    <content type="html"><![CDATA[
      <div class="repo-push">
        <a class="branch-name" href="/owner/project/tree/feature/atom-feed">feature/atom-feed</a>
        <a href="/owner/project/commit/0123456789abcdef0123456789abcdef01234567">0123456</a>
        <blockquote>Improve public activity feed<br>More details</blockquote>
      </div>
    ]]></content>
  </entry>
  <entry>
    <id>tag:github.com,2008:pr_merged/19527366640</id>
    <published>2026-11-09T06:00:00Z</published>
    <content type="html">&lt;blockquote&gt;Merged a pull request&lt;/blockquote&gt;</content>
  </entry>
</feed>`
    expect(parseAtomPushes(feed)).toEqual([{
      id: '26621893235',
      repo: 'owner/project',
      createdAt: '2026-11-09T05:24:27Z',
      branch: 'feature/atom-feed',
      message: 'Improve public activity feed',
      url: 'https://github.com/owner/project/commit/0123456789abcdef0123456789abcdef01234567',
    }])
    expect(parseAtomPushes('<html>not an Atom feed</html>')).toEqual([])
  })

  it('skips leading blank lines and uses the first real Atom commit summary', () => {
    const feed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>tag:github.com,2008:push/26621893235</id>
    <published>2026-11-09T05:24:27Z</published>
    <content type="html"><![CDATA[
      <a class="branch-name" href="/owner/project/tree/main">main</a>
      <blockquote>
        Fix production activity extraction
        <br>
        Additional commit details
      </blockquote>
    ]]></content>
  </entry>
</feed>`
    expect(parseAtomPushes(feed)[0]?.message).toBe('Fix production activity extraction')
  })

  it('returns an empty list for an invalid upstream event payload', () => {
    expect(parsePushes(null)).toEqual([])
    expect(parsePushes({ events: [] })).toEqual([])
    expect(parsePushes([undefined, 3, 'not-an-event'])).toEqual([])
  })
})


describe('GitHub activity cache policy', () => {
  const now = Date.parse('2026-11-06T12:00:00Z')

  it('serves fresh cache entries for five minutes', () => {
    expect(isCacheFresh('2026-11-06T11:56:00Z', now)).toBe(true)
    expect(isCacheFresh('2026-11-06T11:54:59Z', now)).toBe(false)
  })

  it('rejects malformed, future-dated, and stale cache timestamps', () => {
    expect(isCacheFresh('not-a-date', now)).toBe(false)
    expect(isCacheFresh('2026-11-06T12:01:00Z', now)).toBe(false)
    expect(isCacheFresh('2026-11-06T11:00:00Z', now)).toBe(false)
  })

  it('limits manual upstream refreshes to one per minute', () => {
    expect(isRefreshThrottled('2026-11-06T11:59:30Z', now)).toBe(true)
    expect(isRefreshThrottled('2026-11-06T11:58:59Z', now)).toBe(false)
    expect(isRefreshThrottled('not-a-date', now)).toBe(false)
  })

  it('calculates a bounded Retry-After value from the last refresh attempt', () => {
    expect(refreshRetryAfterSeconds('2026-11-06T11:59:30Z', now)).toBe(30)
    expect(refreshRetryAfterSeconds('2026-11-06T11:59:00.500Z', now)).toBe(1)
    expect(refreshRetryAfterSeconds('2026-11-06T11:59:00Z', now)).toBe(0)
    expect(refreshRetryAfterSeconds('2026-11-06T12:01:00Z', now)).toBe(0)
    expect(refreshRetryAfterSeconds('not-a-date', now)).toBe(0)
  })

  it('throttles automatic stale-cache refreshes while preserving the last-good payload', async () => {
    const oldPayload = {
      contributions: [{ date: '2026-11-01', level: 2 }],
      summary: 'Previously loaded contributions',
      pushes: [],
      updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      partial: false,
      stale: false,
    }
    const values = new Map<string, string>([
      ['github-activity:v1:last-successful', JSON.stringify(oldPayload)],
      ['github-activity:v1:last-refresh-attempt', new Date(Date.now() - 30 * 1000).toISOString()],
    ])
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put() { throw new Error('A throttled request must not write another attempt') },
    }
    const originalFetch = globalThis.fetch
    let upstreamRequests = 0
    globalThis.fetch = (async () => {
      upstreamRequests += 1
      return new Response('', { status: 503 })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: { fetch: async () => new Response('asset') }, ACTIVITY_KV: kv },
      )
      const body = await response.json() as typeof oldPayload
      expect(response.status).toBe(200)
      expect(body.updatedAt).toBe(oldPayload.updatedAt)
      expect(body.partial).toBe(true)
      expect(body.stale).toBe(true)
      expect(upstreamRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('returns a retryable unavailable response for automatic refreshes without a cached snapshot', async () => {
    const values = new Map<string, string>([
      ['github-activity:v1:last-refresh-attempt', new Date(Date.now() - 30 * 1000).toISOString()],
    ])
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put() { throw new Error('A throttled request must not write another attempt') },
    }
    const originalFetch = globalThis.fetch
    let upstreamRequests = 0
    globalThis.fetch = (async () => {
      upstreamRequests += 1
      return new Response('', { status: 503 })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: { fetch: async () => new Response('asset') }, ACTIVITY_KV: kv },
      )
      expect(response.status).toBe(502)
      expect(response.headers.get('Retry-After')).toBe('30')
      expect(upstreamRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('uses the stored attempt time when stale data is older than the cooldown', async () => {
    const oldPayload = {
      contributions: [{ date: '2026-11-01', level: 2 }],
      summary: 'Previously loaded contributions',
      pushes: [],
      updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      partial: false,
      stale: false,
    }
    const values = new Map<string, string>([
      ['github-activity:v1:last-successful', JSON.stringify(oldPayload)],
      ['github-activity:v1:last-refresh-attempt', new Date(Date.now() - 30 * 1000).toISOString()],
    ])
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put() { throw new Error('A throttled refresh must not write another attempt') },
    }
    const originalFetch = globalThis.fetch
    let upstreamRequests = 0
    globalThis.fetch = (async () => {
      upstreamRequests += 1
      return new Response('', { status: 503 })
    }) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity?refresh=1'),
        { ASSETS: { fetch: async () => new Response('asset') }, ACTIVITY_KV: kv },
      )
      const body = await response.json() as typeof oldPayload
      expect(response.status).toBe(200)
      expect(body.updatedAt).toBe(oldPayload.updatedAt)
      expect(body.partial).toBe(true)
      expect(body.stale).toBe(true)
      expect(upstreamRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('returns Retry-After when throttled and no last-good payload exists', async () => {
    const values = new Map<string, string>([
      ['github-activity:v1:last-refresh-attempt', new Date(Date.now() - 30 * 1000).toISOString()],
    ])
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put() { throw new Error('A throttled refresh must not write another attempt') },
    }
    const originalFetch = globalThis.fetch
    let upstreamRequests = 0
    globalThis.fetch = (async () => {
      upstreamRequests += 1
      return new Response('', { status: 503 })
    }) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity?refresh=1'),
        { ASSETS: { fetch: async () => new Response('asset') }, ACTIVITY_KV: kv },
      )
      expect(response.status).toBe(429)
      expect(response.headers.get('Retry-After')).toBe('30')
      expect(upstreamRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('preserves the last successful timestamp when stale cached data is reused', () => {
    expect(resolveActivityUpdatedAt(
      '2026-11-07T12:00:00.000Z',
      '2026-11-06T08:30:00.000Z',
      true,
    )).toBe('2026-11-06T08:30:00.000Z')
  })

  it('uses the current request timestamp when no stale fallback was used', () => {
    expect(resolveActivityUpdatedAt(
      '2026-11-07T12:00:00.000Z',
      '2026-11-06T08:30:00.000Z',
      false,
    )).toBe('2026-11-07T12:00:00.000Z')
    expect(resolveActivityUpdatedAt(
      '2026-11-07T12:00:00.000Z',
      null,
      true,
    )).toBe('2026-11-07T12:00:00.000Z')
  })
})


describe('GitHub activity KV persistence', () => {
  const assetEnv = { fetch: async () => new Response('asset') }

  it('serves a fresh KV snapshot without contacting GitHub', async () => {
    const payload = {
      contributions: [{ date: '2026-11-07', level: 3 }],
      summary: 'Fresh contribution snapshot',
      pushes: [],
      updatedAt: new Date().toISOString(),
      partial: false,
      stale: false,
    }
    const values = new Map<string, string>([
      ['github-activity:v1:last-successful', JSON.stringify(payload)],
    ])
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put() { throw new Error('Fresh cache reads must not write') },
    }
    const originalFetch = globalThis.fetch
    let upstreamRequests = 0
    globalThis.fetch = (async () => {
      upstreamRequests += 1
      return new Response('', { status: 503 })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, GITHUB_TOKEN: 'test-token' },
      )
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual(payload)
      expect(upstreamRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('logs sanitized GitHub public-events HTTP failures and rate-limit metadata', async () => {
    const originalFetch = globalThis.fetch
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {})
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      if (target === 'https://api.github.com/graphql') {
        return new Response(JSON.stringify(graphCalendar()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      return new Response('private upstream response detail', {
        status: 403,
        headers: {
          'Retry-After': '60',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': '1794207000',
        },
      })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as { partial: boolean; stale: boolean; pushes: unknown[] }
      expect(response.status).toBe(200)
      expect(body.partial).toBe(true)
      expect(body.stale).toBe(false)
      expect(body.pushes).toEqual([])
      expect(warning).toHaveBeenCalledWith(
        '[portfolio-activity] GitHub upstream failure',
        expect.objectContaining({
          source: 'public-events',
          stage: 'response',
          status: 403,
          retryAfter: '60',
          rateLimitRemaining: '0',
          rateLimitReset: '1794207000',
        }),
      )
      expect(JSON.stringify(warning.mock.calls)).not.toContain('private upstream response detail')
    } finally {
      globalThis.fetch = originalFetch
      warning.mockRestore()
    }
  })

  it('logs invalid public Atom content without exposing the response body', async () => {
    const originalFetch = globalThis.fetch
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {})
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      if (target === 'https://api.github.com/graphql') {
        return new Response(JSON.stringify(graphCalendar()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      return new Response('not-an-Atom-feed private body', {
        status: 200,
        headers: { 'Content-Type': 'application/atom+xml' },
      })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as { partial: boolean; pushes: unknown[] }
      expect(response.status).toBe(200)
      expect(body.partial).toBe(true)
      expect(body.pushes).toEqual([])
      expect(warning).toHaveBeenCalledWith(
        '[portfolio-activity] GitHub upstream failure',
        expect.objectContaining({
          source: 'public-events',
          stage: 'content',
          errorMessage: 'Expected a GitHub Atom feed response',
        }),
      )
      expect(JSON.stringify(warning.mock.calls)).not.toContain('not-an-Atom-feed private body')
    } finally {
      globalThis.fetch = originalFetch
      warning.mockRestore()
    }
  })

  it('logs rejected public-events fetches and identifies the failure stage', async () => {
    const originalFetch = globalThis.fetch
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {})
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      if (target === 'https://api.github.com/graphql') {
        return new Response(JSON.stringify(graphCalendar()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      throw new TypeError('upstream connection failed')
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as { partial: boolean; pushes: unknown[] }
      expect(response.status).toBe(200)
      expect(body.partial).toBe(true)
      expect(warning).toHaveBeenCalledWith(
        '[portfolio-activity] GitHub upstream failure',
        expect.objectContaining({
          source: 'public-events',
          stage: 'request',
          errorName: 'TypeError',
          errorMessage: 'upstream connection failed',
        }),
      )
    } finally {
      globalThis.fetch = originalFetch
      warning.mockRestore()
    }
  })

  it('uses the public user Atom feed for recent pushes and stores a complete snapshot', async () => {
    const atomFeed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>tag:github.com,2008:push/26621893235</id>
    <published>2026-11-09T05:24:27Z</published>
    <content type="html"><![CDATA[
      <a class="branch-name" href="/owner/project/tree/main">main</a>
      <a href="/owner/project/commit/0123456789abcdef0123456789abcdef01234567">0123456</a>
      <blockquote>Atom-backed public push</blockquote>
    ]]></content>
  </entry>
</feed>`
    const values = new Map<string, string>()
    const requests: string[] = []
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put(key: string, value: string) { values.set(key, value) },
    }
    const originalFetch = globalThis.fetch
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      requests.push(target)
      if (target === 'https://api.github.com/graphql') {
        return new Response(JSON.stringify(graphCalendar()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      if (target === 'https://github.com/shreyashjagtap157.atom') {
        return new Response(atomFeed, { status: 200, headers: { 'Content-Type': 'application/atom+xml' } })
      }
      throw new Error('Unexpected upstream request: ' + target)
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as {
        partial: boolean
        pushes: { repo: string; branch: string; message: string; url: string | null }[]
      }
      expect(response.status).toBe(200)
      expect(body.partial).toBe(false)
      expect(body.pushes).toEqual([{
        id: '26621893235',
        repo: 'owner/project',
        createdAt: '2026-11-09T05:24:27Z',
        branch: 'main',
        message: 'Atom-backed public push',
        url: 'https://github.com/owner/project/commit/0123456789abcdef0123456789abcdef01234567',
      }])
      expect(requests).toContain('https://github.com/shreyashjagtap157.atom')
      expect(requests.some(request => request.includes('/events/public'))).toBe(false)
      expect(values.has('github-activity:v1:last-successful')).toBe(true)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('persists a fully refreshed payload with the configured retention', async () => {
    const values = new Map<string, string>()
    const writes: { key: string; value: string; expirationTtl?: number }[] = []
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put(key: string, value: string, options?: { expirationTtl?: number }) {
        values.set(key, value)
        writes.push({ key, value, expirationTtl: options?.expirationTtl })
      },
    }
    const originalFetch = globalThis.fetch
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      if (target === 'https://api.github.com/graphql') {
        return new Response(JSON.stringify(graphCalendar()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      return new Response(
        '<feed xmlns="http://www.w3.org/2005/Atom"><id>tag:github.com,2008:/shreyashjagtap157</id></feed>',
        { status: 200, headers: { 'Content-Type': 'application/atom+xml' } },
      )
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as {
        contributions: { date: string; level: number }[]
        partial: boolean
        stale: boolean
      }
      expect(response.status).toBe(200)
      expect(body.contributions).toEqual([{ date: '2026-11-09', level: 2 }])
      expect(body.partial).toBe(false)
      expect(body.stale).toBe(false)
      expect(writes).toHaveLength(2)
      expect(writes[0]).toMatchObject({
        key: 'github-activity:v1:last-refresh-attempt',
        expirationTtl: 60,
      })
      expect(writes[1].key).toBe('github-activity:v1:last-successful')
      expect(writes[1].expirationTtl).toBe(7 * 24 * 60 * 60)
      expect(JSON.parse(writes[1].value).summary).toBe('3 contributions in the last year')
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('preserves the previous KV snapshot when upstream refreshes fail', async () => {
    const previous = {
      contributions: [{ date: '2026-11-01', level: 2 }],
      summary: 'Last successful snapshot',
      pushes: [],
      updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      partial: false,
      stale: false,
    }
    const values = new Map<string, string>([
      ['github-activity:v1:last-successful', JSON.stringify(previous)],
    ])
    const writes: string[] = []
    const kv = {
      async get(key: string) { return values.get(key) ?? null },
      async put(key: string, value: string) {
        writes.push(key)
        if (key === 'github-activity:v1:last-successful') {
          throw new Error('Partial or failed responses must not replace last-good data')
        }
        values.set(key, value)
      },
    }
    const originalFetch = globalThis.fetch
    globalThis.fetch = (async () => new Response('', { status: 503 })) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, GITHUB_TOKEN: 'test-token' },
      )
      const body = await response.json() as typeof previous
      expect(response.status).toBe(200)
      expect(body.updatedAt).toBe(previous.updatedAt)
      expect(body.contributions).toEqual(previous.contributions)
      expect(body.partial).toBe(true)
      expect(body.stale).toBe(true)
      expect(writes).toEqual(['github-activity:v1:last-refresh-attempt'])
      expect(values.get('github-activity:v1:last-refresh-attempt')).toBeDefined()
      expect(values.get('github-activity:v1:last-successful')).toBe(JSON.stringify(previous))
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})


describe('Worker API routing and response security', () => {
  it('returns public Atom pushes as partial activity when GraphQL credentials are absent', async () => {
    const atomFeed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>tag:github.com,2008:push/26621893235</id>
    <published>2026-11-09T05:24:27Z</published>
    <content type="html"><![CDATA[
      <a class="branch-name" href="/owner/project/tree/main">main</a>
      <a href="/owner/project/commit/0123456789abcdef0123456789abcdef01234567">0123456</a>
      <blockquote>Public push while calendar credentials are unavailable</blockquote>
    ]]></content>
  </entry>
</feed>`
    const originalFetch = globalThis.fetch
    const requests: string[] = []
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const target = String(input)
      requests.push(target)
      if (target !== 'https://github.com/shreyashjagtap157.atom') {
        throw new Error('Unexpected upstream request: ' + target)
      }
      return new Response(atomFeed, {
        status: 200,
        headers: { 'Content-Type': 'application/atom+xml' },
      })
    }) as typeof fetch

    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: { fetch: async () => new Response('asset') } },
      )
      const body = await response.json() as {
        contributions: unknown[]
        summary: string
        pushes: { repo: string; branch: string; message: string; url: string | null }[]
        partial: boolean
        stale: boolean
      }
      expect(response.status).toBe(200)
      expect(body).toMatchObject({
        contributions: [],
        summary: '',
        partial: true,
        stale: false,
      })
      expect(body.pushes).toEqual([{
        id: '26621893235',
        repo: 'owner/project',
        createdAt: '2026-11-09T05:24:27Z',
        branch: 'main',
        message: 'Public push while calendar credentials are unavailable',
        url: 'https://github.com/owner/project/commit/0123456789abcdef0123456789abcdef01234567',
      }])
      expect(requests).toEqual(['https://github.com/shreyashjagtap157.atom'])
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('returns a secured JSON 404 for unknown API paths instead of the SPA document', async () => {
    const response = await activityWorker.fetch(
      new Request('https://portfolio.test/api/not-a-route'),
      { ASSETS: { fetch: async () => new Response('<html>SPA</html>') } },
    )
    expect(response.status).toBe(404)
    expect(response.headers.get('Content-Type')).toContain('application/json')
    expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff')
    expect(response.headers.get('X-Frame-Options')).toBe('DENY')
    expect(response.headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin')
    expect(await response.json()).toEqual({ error: 'Not Found' })
  })

  it('adds security headers to activity JSON and reports missing GraphQL credentials safely', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = (async () => new Response('<feed xmlns="http://www.w3.org/2005/Atom"></feed>', {
      status: 200,
      headers: { 'Content-Type': 'application/atom+xml' },
    })) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        new Request('https://portfolio.test/api/github/activity'),
        { ASSETS: { fetch: async () => new Response('asset') } },
      )
      expect(response.status).toBe(502)
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff')
      expect(response.headers.get('X-Frame-Options')).toBe('DENY')
      expect(response.headers.get('Permissions-Policy')).toBe('camera=(), microphone=(), geolocation=()')
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})



describe('secure contact submission', () => {
  const assetEnv = { fetch: async () => new Response('asset') }
  const contactInput = {
    name: 'Asha <Engineer>',
    email: 'asha@example.test',
    phone: '+91 9876543210',
    message: 'Please contact me about the role. <script>alert(1)</script>',
    website: '',
  }
  const configured = {
    RESEND_API_KEY: 're_test_key',
    CONTACT_FROM_EMAIL: 'Portfolio <no-reply@verified.example>',
    CONTACT_TO_EMAIL: 'owner@example.test',
  }

  function makeContactRequest(
    body: unknown = contactInput,
    options: { origin?: string; ip?: string; idempotencyKey?: string; contentType?: string } = {},
  ) {
    const headers = new Headers({
      'Content-Type': options.contentType ?? 'application/json',
      'CF-Connecting-IP': options.ip ?? '203.0.113.25',
    })
    if (options.origin !== '') headers.set('Origin', options.origin ?? 'https://portfolio.test')
    if (options.idempotencyKey) headers.set('Idempotency-Key', options.idempotencyKey)
    return new Request('https://portfolio.test/api/contact', {
      method: 'POST',
      headers,
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
  }

  function createKv() {
    const values = new Map<string, string>()
    const writes: { key: string; value: string; expirationTtl?: number }[] = []
    return {
      values,
      writes,
      async get(key: string) { return values.get(key) ?? null },
      async put(key: string, value: string, options?: { expirationTtl?: number }) {
        values.set(key, value)
        writes.push({ key, value, expirationTtl: options?.expirationTtl })
      },
    }
  }

  it('validates and delivers a sanitized email through the server-side provider adapter', async () => {
    const originalFetch = globalThis.fetch
    const kv = createKv()
    let target = ''
    let sentHeaders = new Headers()
    let sentBody: Record<string, unknown> = {}
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      target = String(input)
      sentHeaders = new Headers(init?.headers)
      sentBody = JSON.parse(String(init?.body)) as Record<string, unknown>
      return new Response(JSON.stringify({ id: 're_contact_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        makeContactRequest(contactInput, { idempotencyKey: 'contact-test-123' }),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, ...configured },
      )
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ ok: true })
      expect(target).toBe('https://api.resend.com/emails')
      expect(sentHeaders.get('Authorization')).toBe('Bearer re_test_key')
      expect(sentHeaders.get('Idempotency-Key')).toBe('contact-test-123')
      expect(sentBody).toMatchObject({
        from: 'Portfolio <no-reply@verified.example>',
        to: ['owner@example.test'],
        reply_to: 'asha@example.test',
      })
      expect(String(sentBody.text)).toContain('Phone: +91 9876543210')
      expect(String(sentBody.html)).toContain('&lt;script&gt;')
      expect(String(sentBody.html)).not.toContain('<script>')
      expect(kv.writes).toHaveLength(1)
      expect(kv.writes[0].expirationTtl).toBe(16 * 60)
      const hmacKey = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(configured.RESEND_API_KEY),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign'],
      )
      const expectedDigest = await crypto.subtle.sign('HMAC', hmacKey, new TextEncoder().encode('203.0.113.25'))
      const expectedHex = Array.from(new Uint8Array(expectedDigest), byte => byte.toString(16).padStart(2, '0')).join('')
      expect(kv.writes[0].key).toBe('contact:rate:v1:' + expectedHex)
      expect(kv.writes[0].key).not.toContain('203.0.113.25')
      expect(kv.writes[0].value).not.toContain('asha@example.test')
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('returns 503 without contacting the provider when sender configuration is absent', async () => {
    const originalFetch = globalThis.fetch
    const kv = createKv()
    let providerRequests = 0
    globalThis.fetch = (async () => {
      providerRequests += 1
      return new Response(JSON.stringify({ id: 'should-not-send' }), { status: 200 })
    }) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        makeContactRequest(),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, RESEND_API_KEY: configured.RESEND_API_KEY, CONTACT_TO_EMAIL: configured.CONTACT_TO_EMAIL },
      )
      expect(response.status).toBe(503)
      expect(await response.json()).toMatchObject({ ok: false, error: 'delivery_unavailable' })
      expect(providerRequests).toBe(0)
      expect(kv.writes).toHaveLength(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('rejects cross-origin requests and invalid visitor data before delivery', async () => {
    const originalFetch = globalThis.fetch
    let providerRequests = 0
    globalThis.fetch = (async () => {
      providerRequests += 1
      return new Response(JSON.stringify({ id: 'should-not-send' }), { status: 200 })
    }) as typeof fetch
    try {
      const crossOrigin = await activityWorker.fetch(
        makeContactRequest(contactInput, { origin: 'https://attacker.example' }),
        { ASSETS: assetEnv, ACTIVITY_KV: createKv(), ...configured },
      )
      expect(crossOrigin.status).toBe(403)
      const invalid = await activityWorker.fetch(
        makeContactRequest({ ...contactInput, email: 'not-an-email' }),
        { ASSETS: assetEnv, ACTIVITY_KV: createKv(), ...configured },
      )
      expect(invalid.status).toBe(400)
      expect(await invalid.json()).toMatchObject({ ok: false, error: 'invalid_input' })
      expect(providerRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('quietly discards honeypot submissions before rate limiting or email delivery', async () => {
    const originalFetch = globalThis.fetch
    const kv = createKv()
    let providerRequests = 0
    globalThis.fetch = (async () => {
      providerRequests += 1
      return new Response(JSON.stringify({ id: 'should-not-send' }), { status: 200 })
    }) as typeof fetch
    try {
      const response = await activityWorker.fetch(
        makeContactRequest({ ...contactInput, website: 'filled-by-a-bot' }),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, ...configured },
      )
      expect(response.status).toBe(202)
      expect(await response.json()).toEqual({ ok: true })
      expect(kv.writes).toHaveLength(0)
      expect(providerRequests).toBe(0)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('enforces the three-submission fixed window per hashed client address', async () => {
    const originalFetch = globalThis.fetch
    const kv = createKv()
    let providerRequests = 0
    globalThis.fetch = (async () => {
      providerRequests += 1
      return new Response(JSON.stringify({ id: 're_contact_' + providerRequests }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }) as typeof fetch
    try {
      const statuses: number[] = []
      for (let index = 0; index < 4; index += 1) {
        const response = await activityWorker.fetch(
          makeContactRequest(contactInput, { ip: '203.0.113.77', idempotencyKey: 'contact-window-' + index }),
          { ASSETS: assetEnv, ACTIVITY_KV: kv, ...configured },
        )
        statuses.push(response.status)
        if (index === 3) expect(Number(response.headers.get('Retry-After'))).toBeGreaterThan(0)
      }
      expect(statuses).toEqual([200, 200, 200, 429])
      expect(providerRequests).toBe(3)
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('fails closed when KV rate limiting is unavailable and hides provider failures', async () => {
    const originalFetch = globalThis.fetch
    let providerRequests = 0
    globalThis.fetch = (async () => {
      providerRequests += 1
      return new Response('private provider details', { status: 503 })
    }) as typeof fetch
    try {
      const noKv = {
        async get() { throw new Error('KV unavailable') },
        async put() { throw new Error('KV unavailable') },
      }
      const blocked = await activityWorker.fetch(
        makeContactRequest(),
        { ASSETS: assetEnv, ACTIVITY_KV: noKv, ...configured },
      )
      expect(blocked.status).toBe(503)
      expect(providerRequests).toBe(0)

      const kv = createKv()
      const failed = await activityWorker.fetch(
        makeContactRequest(),
        { ASSETS: assetEnv, ACTIVITY_KV: kv, ...configured },
      )
      const failureBody = await failed.json()
      expect(failed.status).toBe(502)
      expect(failureBody).toMatchObject({ ok: false, error: 'delivery_failed' })
      expect(JSON.stringify(failureBody)).not.toContain('private provider details')
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  it('rejects oversized, non-JSON and malformed requests with bounded responses', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = (async () => {
      throw new Error('Invalid request must not call the provider')
    }) as typeof fetch
    try {
      const oversizedBody = JSON.stringify({ ...contactInput, message: 'x'.repeat(17_000) })
      const oversized = await activityWorker.fetch(
        makeContactRequest(oversizedBody),
        { ASSETS: assetEnv, ACTIVITY_KV: createKv(), ...configured },
      )
      expect(oversized.status).toBe(413)
      const nonJson = await activityWorker.fetch(
        makeContactRequest(contactInput, { contentType: 'text/plain' }),
        { ASSETS: assetEnv, ACTIVITY_KV: createKv(), ...configured },
      )
      expect(nonJson.status).toBe(415)
      const malformed = await activityWorker.fetch(
        makeContactRequest('{not json'),
        { ASSETS: assetEnv, ACTIVITY_KV: createKv(), ...configured },
      )
      expect(malformed.status).toBe(400)
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})
