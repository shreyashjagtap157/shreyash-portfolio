interface AssetFetcher { fetch(request: Request): Promise<Response> }
interface ActivityKV {
  get(key: string, options?: { type: 'text'; cacheTtl?: number }): Promise<string | null>
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
}
// Locally these come from the gitignored .env (see .env.example, loaded by
// wrangler dev --env-file); in production they are Worker secrets set with
// `wrangler secret put`. The browser never receives them.
interface Env {
  ASSETS: AssetFetcher
  ACTIVITY_KV?: ActivityKV
  GITHUB_TOKEN?: string
  RESEND_API_KEY?: string
  CONTACT_FROM_EMAIL?: string
  CONTACT_TO_EMAIL?: string
}

type Contribution = { date: string; level: number }
type PushRecord = {
  id: string
  repo: string
  createdAt: string
  branch: string
  message: string
  url: string | null
}
type ActivityPayload = {
  contributions: Contribution[]
  summary: string
  pushes: PushRecord[]
  updatedAt: string
  partial: boolean
  stale: boolean
}

const USERNAME = 'shreyashjagtap157'
const FRESH_CACHE_MS = 5 * 60 * 1000
const REFRESH_COOLDOWN_MS = 60 * 1000
const CACHE_RETENTION_SECONDS = 7 * 24 * 60 * 60
const REFRESH_STATE_RETENTION_SECONDS = 60
const KV_READ_CACHE_SECONDS = 30
const ACTIVITY_PAYLOAD_KEY = 'github-activity:v1:last-successful'
const REFRESH_ATTEMPT_KEY = 'github-activity:v1:last-refresh-attempt'
const UPSTREAM_TIMEOUT_MS = 8 * 1000

function plainText(value: string): string {
  return value.replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
}


function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(value + 'T00:00:00.000Z')
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

export function parseContributionCalendar(payload: unknown) {
  if (!payload || typeof payload !== 'object') throw new Error('Invalid GitHub GraphQL response')
  const response = payload as {
    errors?: unknown[]
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions?: number
            weeks?: Array<{ contributionDays?: Array<{
              date?: string
              contributionCount?: number
              contributionLevel?: string
            }> }>
          }
        }
      } | null
    }
  }
  if (response.errors?.length) throw new Error('GitHub GraphQL returned errors')
  const calendar = response.data?.user?.contributionsCollection?.contributionCalendar
  if (!calendar || !Array.isArray(calendar.weeks)) throw new Error('GitHub GraphQL response omitted the contribution calendar')
  const levels: Record<string, number> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  }
  const days = new Map<string, number>()
  for (const week of calendar.weeks) {
    if (!Array.isArray(week.contributionDays)) continue
    for (const day of week.contributionDays) {
      const date = day.date
      const level = day.contributionLevel
      if (typeof date !== 'string' || !isCalendarDate(date) ||
        typeof level !== 'string' || !Object.prototype.hasOwnProperty.call(levels, level) ||
        !Number.isFinite(day.contributionCount) || (day.contributionCount ?? -1) < 0) continue
      days.set(date, levels[level])
    }
  }
  const total = calendar.totalContributions
  const summary = Number.isInteger(total) && (total ?? -1) >= 0
    ? String(total) + (total === 1 ? ' contribution in the last year' : ' contributions in the last year')
    : ''
  return {
    contributions: [...days.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([date, level]) => ({ date, level })),
    summary,
  }
}

export function parsePushes(payload: unknown): PushRecord[] {
  if (!Array.isArray(payload)) return []
  const pushes: PushRecord[] = []

  for (const item of payload as unknown[]) {
    if (!item || typeof item !== 'object') continue
    const event = item as Record<string, unknown>
    if (event.type !== 'PushEvent') continue

    const id = typeof event.id === 'string' ? event.id : ''
    const createdAt = typeof event.created_at === 'string' ? event.created_at : ''
    const repoValue = event.repo && typeof event.repo === 'object'
      ? (event.repo as Record<string, unknown>).name
      : undefined
    const repo = typeof repoValue === 'string' ? repoValue : ''

    if (!id || !Number.isFinite(Date.parse(createdAt)) ||
      !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) continue

    const eventPayload = event.payload && typeof event.payload === 'object'
      ? event.payload as Record<string, unknown>
      : {}
    const commits = Array.isArray(eventPayload.commits) ? eventPayload.commits : []
    const lastCommit = commits.at(-1)
    const commit = lastCommit && typeof lastCommit === 'object'
      ? lastCommit as Record<string, unknown>
      : {}
    const rawSha = typeof commit.sha === 'string'
      ? commit.sha
      : typeof eventPayload.head === 'string'
        ? eventPayload.head
        : ''
    const branchRef = typeof eventPayload.ref === 'string' ? eventPayload.ref : ''
    const branch = branchRef.replace(/^refs\/heads\//, '')
    const message = typeof commit.message === 'string' ? commit.message.split('\n')[0] : ''
    const validSha = /^[a-f0-9]{7,40}$/i.test(rawSha)

    pushes.push({
      id,
      repo,
      createdAt,
      branch,
      message,
      url: validSha ? 'https://github.com/' + repo + '/commit/' + rawSha : null,
    })
  }

  return pushes
    .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt))
    .slice(0, 6)
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_match, digits: string) => String.fromCodePoint(Number(digits)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, digits: string) => String.fromCodePoint(Number.parseInt(digits, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
}

function atomElement(source: string, name: string): string {
  const match = source.match(new RegExp('<' + name + '\\b[^>]*>([\\s\\S]*?)</' + name + '\\s*>', 'i'))
  return match ? decodeXmlEntities(match[1]).trim() : ''
}

function isAtomFeed(source: string): boolean {
  return /<feed\b[^>]*xmlns=["']http:\/\/www\.w3\.org\/2005\/Atom["'][^>]*>/i.test(source) &&
    /<\/feed\s*>/i.test(source)
}

export function parseAtomPushes(source: string): PushRecord[] {
  const pushes: PushRecord[] = []
  const entries = source.match(/<entry\b[^>]*>[\s\S]*?<\/entry\s*>/gi) ?? []

  for (const entry of entries) {
    const eventId = atomElement(entry, 'id')
    const pushId = eventId.match(/^tag:github\.com,2008:push\/([A-Za-z0-9_-]+)$/)?.[1]
    if (!pushId) continue

    const createdAt = atomElement(entry, 'published') || atomElement(entry, 'updated')
    if (!Number.isFinite(Date.parse(createdAt))) continue

    const content = atomElement(entry, 'content')
    const branchLink = content.match(
      /<a\b[^>]*\bhref=["'](?:https?:\/\/github\.com)?\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/tree\/([^"'?#]+)["'][^>]*>/i,
    )
    if (!branchLink) continue

    const repo = branchLink[1] + '/' + branchLink[2]
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) continue

    let branch: string
    try {
      branch = decodeURIComponent(branchLink[3]).replace(/^refs\/heads\//, '')
    } catch {
      continue
    }
    if (!branch || /[\u0000-\u001f]/.test(branch)) continue

    const commitPattern = /<a\b[^>]*\bhref=["'](?:https?:\/\/github\.com)?\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/commit\/([a-f0-9]{7,40})["'][^>]*>/gi
    let rawSha = ''
    for (const match of content.matchAll(commitPattern)) {
      if ((match[1] + '/' + match[2]).toLowerCase() === repo.toLowerCase()) rawSha = match[3]
    }

    const messageMatch = content.match(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote\s*>/i)
    const messageLines = messageMatch
      ? decodeXmlEntities(messageMatch[1])
        .replace(/<br\b[^>]*>/gi, '\n')
        .split(/[\r\n]+/)
        .map((line) => plainText(line))
        .filter(Boolean)
      : []
    const message = messageLines[0] ?? ''

    pushes.push({
      id: pushId,
      repo,
      createdAt,
      branch,
      message,
      url: rawSha ? 'https://github.com/' + repo + '/commit/' + rawSha : null,
    })
  }

  return pushes
    .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt))
    .slice(0, 6)
}

export function isCacheFresh(updatedAt: string, now = Date.now()): boolean {
  const timestamp = Date.parse(updatedAt)
  return Number.isFinite(timestamp) &&
    timestamp <= now &&
    now - timestamp < FRESH_CACHE_MS
}

export function isRefreshThrottled(updatedAt: string, now = Date.now()): boolean {
  const timestamp = Date.parse(updatedAt)
  return Number.isFinite(timestamp) &&
    timestamp <= now &&
    now - timestamp < REFRESH_COOLDOWN_MS
}

export function refreshRetryAfterSeconds(attemptedAt: string, now = Date.now()): number {
  const timestamp = Date.parse(attemptedAt)
  if (!Number.isFinite(timestamp) || timestamp > now) return 0
  const remaining = REFRESH_COOLDOWN_MS - (now - timestamp)
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0
}

export function resolveActivityUpdatedAt(
  requestTime: string,
  cachedUpdatedAt: string | null,
  usedStaleData: boolean,
): string {
  return usedStaleData && cachedUpdatedAt ? cachedUpdatedAt : requestTime
}

function isActivityPayload(value: unknown): value is ActivityPayload {
  if (!value || typeof value !== 'object') return false
  const payload = value as Partial<ActivityPayload>
  return Array.isArray(payload.contributions) &&
    Array.isArray(payload.pushes) &&
    typeof payload.summary === 'string' &&
    typeof payload.updatedAt === 'string' &&
    Number.isFinite(Date.parse(payload.updatedAt))
}

const JSON_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Resource-Policy': 'same-origin',
}
function jsonResponse(payload: unknown, status = 200, extraHeaders: HeadersInit = {}): Response {
  const headers = new Headers(JSON_SECURITY_HEADERS)
  headers.set('Cache-Control', 'no-store')
  new Headers(extraHeaders).forEach((value, key) => headers.set(key, value))
  return Response.json(payload, { status, headers })
}

type ActivityUpstream = 'contributions' | 'public-events'
type ActivityUpstreamFailureStage = 'request' | 'response' | 'parse' | 'content'

function logUpstreamFailure(
  source: ActivityUpstream,
  stage: ActivityUpstreamFailureStage,
  details: { response?: Response; error?: unknown } = {},
): void {
  const { response, error } = details
  console.warn('[portfolio-activity] GitHub upstream failure', {
    source,
    stage,
    status: response?.status ?? null,
    retryAfter: response?.headers.get('retry-after') ?? null,
    rateLimitRemaining: response?.headers.get('x-ratelimit-remaining') ?? null,
    rateLimitReset: response?.headers.get('x-ratelimit-reset') ?? null,
    errorName: error instanceof Error ? error.name : error === undefined ? null : 'UnknownError',
    errorMessage: error instanceof Error ? error.message.slice(0, 160) : null,
  })
}

async function githubActivity(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  const forceRefresh = url.searchParams.get('refresh') === '1'
  const kv = env.ACTIVITY_KV
  let cachedPayload: ActivityPayload | null = null
  let lastRefreshAttemptAt: string | null = null

  // KV is the persistent store for the last successful public activity
  // snapshot. Reads use a short edge cache; remote locations can observe
  // recent writes up to 60 seconds later because KV is eventually consistent.
  if (kv) {
    try {
      const cachedText = await kv.get(ACTIVITY_PAYLOAD_KEY, {
        type: 'text',
        cacheTtl: KV_READ_CACHE_SECONDS,
      })
      if (cachedText) {
        const candidate: unknown = JSON.parse(cachedText)
        if (isActivityPayload(candidate)) cachedPayload = candidate
      }
    } catch {
      // A KV read failure must not prevent a live upstream request.
    }

    try {
      lastRefreshAttemptAt = await kv.get(REFRESH_ATTEMPT_KEY, {
        type: 'text',
        cacheTtl: KV_READ_CACHE_SECONDS,
      })
    } catch {
      // An unavailable cooldown marker must not block a refresh.
    }
  }

  if (cachedPayload && !forceRefresh && isCacheFresh(cachedPayload.updatedAt)) {
    return jsonResponse(cachedPayload)
  }

  if (lastRefreshAttemptAt) {
    const retryAfter = refreshRetryAfterSeconds(lastRefreshAttemptAt)
    if (retryAfter > 0) {
      if (cachedPayload) {
        const cacheStillFresh = isCacheFresh(cachedPayload.updatedAt)
        return jsonResponse(cacheStillFresh
          ? cachedPayload
          : { ...cachedPayload, partial: true, stale: true })
      }
      return jsonResponse({
        error: forceRefresh
          ? 'Manual refresh is temporarily rate-limited.'
          : 'GitHub activity is temporarily unavailable.',
      }, forceRefresh ? 429 : 502, { 'Retry-After': String(retryAfter) })
    }
  }

  // Track every upstream attempt independently of updatedAt. This bounds
  // automatic and manual retries while keeping updatedAt tied to successful data.
  if (kv) {
    try {
      await kv.put(REFRESH_ATTEMPT_KEY, new Date().toISOString(), {
        expirationTtl: REFRESH_STATE_RETENTION_SECONDS,
      })
    } catch {
      // Cooldown persistence is best-effort; do not fail otherwise valid data.
    }
  }

  const signal = AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
  const agent = 'shreyash-portfolio'
  const [calendarResult, eventsResult] = await Promise.allSettled([
    env.GITHUB_TOKEN
      ? fetch('https://api.github.com/graphql', {
          method: 'POST',
          headers: {
            Authorization: 'Bearer ' + env.GITHUB_TOKEN,
            'Content-Type': 'application/json',
            Accept: 'application/vnd.github+json',
            'User-Agent': agent,
            'X-GitHub-Api-Version': '2022-11-28',
          },
          body: JSON.stringify({
            query: 'query PortfolioContributions($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }',
            variables: { login: USERNAME },
          }),
          signal,
        })
      : Promise.reject(new Error('GITHUB_TOKEN secret is not configured')),
    fetch('https://github.com/' + USERNAME + '.atom', {
      headers: { 'User-Agent': agent, Accept: 'application/atom+xml' },
      signal,
    }),
  ])

  let contributions: Contribution[] = []
  let summary = ''
  let pushes: PushRecord[] = []
  let calendarOk = false
  let eventsOk = false

  if (calendarResult.status === 'rejected') {
    logUpstreamFailure('contributions', 'request', { error: calendarResult.reason })
  } else if (!calendarResult.value.ok) {
    logUpstreamFailure('contributions', 'response', { response: calendarResult.value })
  } else {
    try {
      const parsed = parseContributionCalendar(await calendarResult.value.json())
      if (parsed.contributions.length > 0) {
        contributions = parsed.contributions
        summary = parsed.summary
        calendarOk = true
      } else {
        logUpstreamFailure('contributions', 'content', {
          error: new Error('No valid contribution days were parsed from the response'),
        })
      }
    } catch (error) {
      logUpstreamFailure('contributions', 'parse', { error })
      // Fall back to the last successful cached calendar, if one exists.
    }
  }

  if (eventsResult.status === 'rejected') {
    logUpstreamFailure('public-events', 'request', { error: eventsResult.reason })
  } else if (!eventsResult.value.ok) {
    logUpstreamFailure('public-events', 'response', { response: eventsResult.value })
  } else {
    try {
      const atomFeed = await eventsResult.value.text()
      if (!isAtomFeed(atomFeed)) {
        logUpstreamFailure('public-events', 'content', {
          error: new Error('Expected a GitHub Atom feed response'),
        })
      } else {
        pushes = parseAtomPushes(atomFeed)
        eventsOk = true
      }
    } catch (error) {
      logUpstreamFailure('public-events', 'parse', { error })
      // Fall back to the last successful cached event list, if one exists.
    }
  }

  let usedStaleData = false
  if (!calendarOk && cachedPayload) {
    contributions = cachedPayload.contributions
    summary = cachedPayload.summary
    usedStaleData = true
  }
  if (!eventsOk && cachedPayload) {
    pushes = cachedPayload.pushes
    usedStaleData = true
  }

  const partial = !calendarOk || !eventsOk
  if (partial && contributions.length === 0 && pushes.length === 0) {
    return jsonResponse({ error: 'GitHub activity is temporarily unavailable.' }, 502)
  }

  const payload: ActivityPayload = {
    contributions,
    summary,
    pushes,
    updatedAt: resolveActivityUpdatedAt(new Date().toISOString(), cachedPayload?.updatedAt ?? null, usedStaleData),
    partial,
    stale: usedStaleData,
  }

  // Store only fully refreshed results. Partial responses never overwrite the
  // last known-good snapshot.
  if (kv && !partial) {
    try {
      await kv.put(ACTIVITY_PAYLOAD_KEY, JSON.stringify(payload), {
        expirationTtl: CACHE_RETENTION_SECONDS,
      })
    } catch {
      // A valid live response remains usable if persistence is unavailable.
    }
  }

  return jsonResponse(payload)
}


const CONTACT_MAX_BODY_BYTES = 16 * 1024
const CONTACT_RATE_LIMIT = 3
const CONTACT_RATE_WINDOW_MS = 15 * 60 * 1000
const CONTACT_PROVIDER_TIMEOUT_MS = 8 * 1000

type ContactInput = { name: string; email: string; phone: string; message: string }

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function readContactJson(request: Request): Promise<
  { ok: true; value: unknown } | { ok: false; status: number }
> {
  const declaredLength = request.headers.get('content-length')
  if (declaredLength !== null) {
    const length = Number(declaredLength)
    if (!Number.isSafeInteger(length) || length < 0) return { ok: false, status: 400 }
    if (length > CONTACT_MAX_BODY_BYTES) return { ok: false, status: 413 }
  }
  if (!request.body) return { ok: false, status: 400 }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const part = await reader.read()
      if (part.done) break
      if (!part.value) continue
      total += part.value.byteLength
      if (total > CONTACT_MAX_BODY_BYTES) {
        await reader.cancel()
        return { ok: false, status: 413 }
      }
      chunks.push(part.value)
    }
  } catch {
    return { ok: false, status: 400 }
  }

  const bytes = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    return { ok: true, value: JSON.parse(decoded) as unknown }
  } catch {
    return { ok: false, status: 400 }
  }
}

function isValidContactEmail(value: string): boolean {
  if (value.length > 254 || /[\s\r\n\x00-\x1f\x7f<>]/.test(value)) return false
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(value)
}

function configuredEmailAddress(value: string | undefined): string | null {
  if (!value || /[\r\n\x00-\x1f\x7f]/.test(value)) return null
  const candidate = value.trim()
  const match = /^(?:[^<>]*<([^<>]+)>|([^<>]+))$/.exec(candidate)
  const address = (match?.[1] ?? match?.[2] ?? '').trim()
  return isValidContactEmail(address) ? candidate : null
}

function parseContactInput(value: Record<string, unknown>): ContactInput | null {
  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const email = typeof value.email === 'string' ? value.email.trim() : ''
  const phone = typeof value.phone === 'string' ? value.phone.trim() : ''
  const message = typeof value.message === 'string' ? value.message.trim() : ''

  if (name.length < 2 || name.length > 100 || /[\x00-\x1f\x7f]/.test(name)) return null
  if (!isValidContactEmail(email)) return null
  if (phone.length > 40 || (phone.length > 0 && !/^[+()\d.\-\s]+$/.test(phone))) return null
  if (message.length < 10 || message.length > 5000 ||
    /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)) return null
  return { name, email, phone, message }
}

function escapeContactHtml(value: string): string {
  return value.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function contactRateLimit(
  kv: ActivityKV,
  ipAddress: string,
  hmacSecret: string,
  now = Date.now(),
): Promise<{ allowed: true } | { allowed: false; retryAfter: number }> {
  const normalizedIp = ipAddress.trim()
  if (!normalizedIp || normalizedIp.length > 80 || !hmacSecret) throw new Error('Missing trusted rate-limit input')
  const hmacKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(hmacSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const digest = await crypto.subtle.sign('HMAC', hmacKey, new TextEncoder().encode(normalizedIp))
  const digestHex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
  const key = 'contact:rate:v1:' + digestHex
  const windowStart = Math.floor(now / CONTACT_RATE_WINDOW_MS) * CONTACT_RATE_WINDOW_MS
  const stored = await kv.get(key, { type: 'text', cacheTtl: 30 })

  let count = 0
  if (stored) {
    try {
      const parsed: unknown = JSON.parse(stored)
      if (isPlainObject(parsed) && parsed.windowStart === windowStart &&
        Number.isInteger(parsed.count) && typeof parsed.count === 'number' && parsed.count >= 0) {
        count = parsed.count
      }
    } catch {
      count = 0
    }
  }

  if (count >= CONTACT_RATE_LIMIT) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((windowStart + CONTACT_RATE_WINDOW_MS - now) / 1000)),
    }
  }

  await kv.put(key, JSON.stringify({ windowStart, count: count + 1 }), {
    expirationTtl: Math.ceil(CONTACT_RATE_WINDOW_MS / 1000) + 60,
  })
  return { allowed: true }
}

async function submitContact(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  if (request.headers.get('origin') !== url.origin) {
    return jsonResponse({ ok: false, error: 'origin_not_allowed' }, 403)
  }
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') {
    return jsonResponse({ ok: false, error: 'unsupported_media_type' }, 415)
  }

  const body = await readContactJson(request)
  if (!body.ok) {
    return jsonResponse({ ok: false, error: body.status === 413 ? 'payload_too_large' : 'invalid_json' }, body.status)
  }
  if (!isPlainObject(body.value)) return jsonResponse({ ok: false, error: 'invalid_input' }, 400)

  // The honeypot is a quiet no-op; it never reaches KV or the mail provider.
  if (typeof body.value.website === 'string' && body.value.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 202)
  }

  const contact = parseContactInput(body.value)
  if (!contact) return jsonResponse({ ok: false, error: 'invalid_input' }, 400)

  const sender = configuredEmailAddress(env.CONTACT_FROM_EMAIL)
  const recipient = configuredEmailAddress(env.CONTACT_TO_EMAIL)
  if (!env.RESEND_API_KEY || !sender || !recipient) {
    return jsonResponse({ ok: false, error: 'delivery_unavailable' }, 503)
  }
  if (!env.ACTIVITY_KV) return jsonResponse({ ok: false, error: 'rate_limit_unavailable' }, 503)

  let rate: { allowed: true } | { allowed: false; retryAfter: number }
  try {
    const clientIp = request.headers.get('CF-Connecting-IP') ?? ''
    rate = await contactRateLimit(env.ACTIVITY_KV, clientIp, env.RESEND_API_KEY)
  } catch {
    return jsonResponse({ ok: false, error: 'rate_limit_unavailable' }, 503)
  }
  if (!rate.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(rate.retryAfter) })
  }

  const rawIdempotencyKey = request.headers.get('idempotency-key') ?? ''
  const idempotencyKey = /^[A-Za-z0-9._:-]{1,128}$/.test(rawIdempotencyKey)
    ? rawIdempotencyKey
    : crypto.randomUUID()
  const safeName = escapeContactHtml(contact.name)
  const safeEmail = escapeContactHtml(contact.email)
  const safePhone = escapeContactHtml(contact.phone || 'Not provided')
  const safeMessage = escapeContactHtml(contact.message).replace(/\r\n|\r|\n/g, '<br>')
  const text = [
    'Name: ' + contact.name,
    'Email: ' + contact.email,
    'Phone: ' + (contact.phone || 'Not provided'),
    '',
    contact.message,
  ].join('\n')
  const html = '<h2>Portfolio contact submission</h2>' +
    '<p><strong>Name:</strong> ' + safeName + '</p>' +
    '<p><strong>Email:</strong> ' + safeEmail + '</p>' +
    '<p><strong>Phone:</strong> ' + safePhone + '</p>' +
    '<p><strong>Message:</strong><br>' + safeMessage + '</p>'

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: contact.email,
        subject: 'Portfolio contact from ' + contact.name,
        text,
        html,
      }),
      signal: AbortSignal.timeout(CONTACT_PROVIDER_TIMEOUT_MS),
    })
    if (!response.ok) {
      console.warn('[portfolio-contact] email provider rejected submission', { status: response.status })
      return jsonResponse({ ok: false, error: 'delivery_failed' }, 502)
    }

    const providerResult: unknown = await response.json().catch(() => null)
    if (!isPlainObject(providerResult) || typeof providerResult.id !== 'string' || !providerResult.id) {
      console.warn('[portfolio-contact] email provider returned an unexpected response')
      return jsonResponse({ ok: false, error: 'delivery_failed' }, 502)
    }
    return jsonResponse({ ok: true })
  } catch (error) {
    console.warn('[portfolio-contact] email provider request failed', {
      kind: error instanceof Error && error.name === 'TimeoutError' ? 'timeout' : 'network',
    })
    return jsonResponse({ ok: false, error: 'delivery_failed' }, 502)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405, { Allow: 'POST' })
      }
      return submitContact(request, env)
    }

    if (url.pathname === '/api/github/activity') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405, { Allow: 'GET' })
      }
      return githubActivity(request, env)
    }

    if (url.pathname.startsWith('/api/')) return jsonResponse({ error: 'Not Found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
