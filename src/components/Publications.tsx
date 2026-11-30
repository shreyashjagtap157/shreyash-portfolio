import { useI18n } from '../i18n/I18nProvider'
import { PUBLICATIONS, validatePublication, type Publication } from '../data/publications'
import { Section } from './Section'
import { publicationLabels } from '../i18n/publicationLabels'

function PublicationCard({ item }: { item: Publication }) {
  const { lang } = useI18n()
  const labels = publicationLabels(lang)
  const href = item.doi ? 'https://doi.org/' + item.doi : item.url
  return (
    <article className="publication-card" data-status={item.status}>
      <header>
        <span className="badge-status">{labels.status[item.status]}</span>
        {item.date && <time>{item.date}</time>}
      </header>
      <h3>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}</h3>
      <p className="publication-authors">{item.authors.join(', ')}</p>
      {item.venue && <p className="publication-venue">{item.venue}</p>}
      {item.abstract && <p>{item.abstract}</p>}
      {item.contribution && <p>{item.contribution}</p>}
      {item.limitations && <p className="publication-limits">{item.limitations}</p>}
      {item.artifacts && item.artifacts.length > 0 && (
        <p className="publication-artifacts">{item.artifacts.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</p>
      )}
    </article>
  )
}

/** Reserved section: renders nothing until real, valid publication records are added to data/publications.ts. */
export function Publications() {
  const { lang } = useI18n()
  const labels = publicationLabels(lang)
  const items = PUBLICATIONS.filter(item => validatePublication(item).length === 0)
  if (items.length === 0) return null
  return (
    <Section id="research" title={labels.heading} lead={labels.lead}>
      <div className="publication-list">{items.map(item => <PublicationCard key={item.id} item={item} />)}</div>
    </Section>
  )
}
