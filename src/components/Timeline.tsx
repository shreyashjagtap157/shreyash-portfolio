import type { CSSProperties } from 'react'
import { useReveal } from '../motion/useReveal'

export interface TimelineEntry {
  id: string
  when: string
  title: string
  org?: string
  body?: string
  current?: boolean
}

/** One reusable, reverse-chronological timeline (newest first) used by experience and education. */
export function Timeline({ entries, label, itemClass }: { entries: TimelineEntry[]; label: string; itemClass: string }) {
  const ref = useReveal<HTMLOListElement>(0.1)
  return (
    <ol className="tl" ref={ref} data-reveal aria-label={label}>
      {entries.map((entry, index) => (
        <li key={entry.id} className={'tl-item ' + itemClass} data-current={entry.current ? 'true' : undefined} style={{ '--i': index } as CSSProperties}>
          <span className="tl-dot" aria-hidden="true" />
          <div className="tl-card">
            <div className="tl-when">{entry.when}</div>
            <h3>{entry.title}</h3>
            {entry.org && <p className="tl-org">{entry.org}</p>}
            {entry.body && <p>{entry.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
