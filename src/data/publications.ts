// Reserved structure for research papers. Add entries only when real details exist:
// never invent titles, venues, dates, DOIs, acceptance or co-authorship.
export type PublicationStatus = 'draft' | 'review' | 'preprint' | 'accepted' | 'published'
export const PUBLICATION_STATUSES: readonly PublicationStatus[] = ['draft', 'review', 'preprint', 'accepted', 'published']

export interface PublicationLink { label: string; url: string }
export interface Publication {
  id: string
  title: string
  authors: string[]             // complete author list, in published order
  status: PublicationStatus
  abstract?: string
  contribution?: string         // the user's own contribution
  date?: string                 // ISO date or year
  venue?: string                // journal, conference or preprint server
  doi?: string
  url?: string
  artifacts?: PublicationLink[] // code, data or repository links
  limitations?: string
}

export const PUBLICATIONS: Publication[] = []

const isHttps = (value: string) => { try { return new URL(value).protocol === 'https:' } catch { return false } }

/** Returns human-readable problems; an empty array means the entry is publishable on the portfolio. */
export function validatePublication(entry: Publication): string[] {
  const problems: string[] = []
  if (!entry.id.trim()) problems.push('id is required')
  if (!entry.title.trim()) problems.push('title is required')
  if (entry.authors.length === 0 || entry.authors.some(author => !author.trim())) problems.push('a complete author list is required')
  if (!PUBLICATION_STATUSES.includes(entry.status)) problems.push('status is not recognised')
  if (entry.status === 'accepted' && !entry.venue) problems.push('an accepted paper must name its venue')
  if (entry.status === 'published' && (!entry.venue || !entry.date || !(entry.doi || entry.url))) problems.push('a published paper needs venue, date and a DOI or URL')
  if (entry.status === 'preprint' && !entry.url) problems.push('a preprint needs its URL')
  if (entry.url && !isHttps(entry.url)) problems.push('url must be https')
  for (const link of entry.artifacts ?? []) if (!isHttps(link.url)) problems.push('artifact ' + link.label + ' must be https')
  return problems
}
