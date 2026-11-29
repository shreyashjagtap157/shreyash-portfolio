import { useI18n } from '../i18n/I18nProvider'
import type { ReaderViewId } from './ReaderView'
import { HeroExplorer } from './HeroExplorer'

const STATS = [
  { value: '70+', key: 'stat_1', source: 'Chordz Technologies' },
  { value: '14', key: 'stat_2', source: 'Selected portfolio inventory' },
  { value: '567 / 44', key: 'stat_3', source: 'Omni Edition 1 registry' },
]

export function Hero({ readerView = 'balanced' }: { readerView?: ReaderViewId }) {
  const { t } = useI18n()
  const introduction = readerView === 'balanced' ? t('sub') : t('reader_hero_' + readerView)
  return (
    <section className="hero" id="about" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-eyebrow">{t('hero_eyebrow')}</p>
        <h1 id="hero-title">{t('h1')}</h1>
        <p className="sub" aria-live="polite">{introduction}</p>
        <div className="hero-domain-chips" aria-label={t('hero_domains')}>
          <span>{t('chip_backend')}</span><span>{t('chip_languages')}</span><span>{t('chip_agents')}</span>
        </div>
        <p className="actions">
          <a className="btn" href="#work">{t('b1')}</a>
          <a className="btn ghost" href="Shreyash_Satish_Jagtap_Resume.pdf" target="_blank" rel="noopener noreferrer">{t('resume')}</a>
        </p>
        <div className="hero-stats" aria-label={t('hero_evidence')}>
          {STATS.map(item => <article className="hero-stat" key={item.key}>
            <strong>{item.value}</strong><span>{t(item.key)}</span><small>{item.source}</small>
          </article>)}
        </div>
      </div>
      <div className="hero-side"><HeroExplorer /><p className="hero-method-note">{t('hero_method_note')}</p></div>
    </section>
  )
}
