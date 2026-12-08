// Education and course records. Entries with visible:false stay unpublished until confirmed.
export interface EducationRecord {
  id: string
  /** i18n prefix (uses prefix + t/d suffixes for title and dates/detail). */
  i18n?: string
  title?: string
  when?: string
  visible: boolean
  pending?: string
}
export const EDUCATION: EducationRecord[] = [
  { id: 'hsc', i18n: 'e0', visible: true },
  { id: 'pict', i18n: 'e4', visible: true },
  {
    id: 'cdac-pgdac', title: 'CDAC PG-DAC', when: '2024', visible: false,
    pending: 'Publish after the exact institution or centre and qualification wording are confirmed against the résumé.',
  },
]
export interface Certification { id: string; title: string }
export const CERTIFICATIONS: Certification[] = [
  { id: 'claude-101', title: 'Claude 101' },
  { id: 'claude-api', title: 'Building with the Claude API' },
  { id: 'claude-code', title: 'Claude Code in Action' },
  { id: 'mcp', title: 'Introduction to MCP' },
]
export const visibleEducation = () => EDUCATION.filter(record => record.visible)
