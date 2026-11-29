import { useState } from 'react'
import { MotionControl } from './MotionControl'
import { usePrefs } from '../theme/PrefsProvider'
import { Section } from './Section'
import { SKILLS } from '../data/projects'
import { RESUME, EMAIL, LINKEDIN, GITHUB, NAME } from '../data/profile'
import { useI18n } from '../i18n/I18nProvider'

export function CaseStudy() {
  const { t } = useI18n()
  const [selected, setSelected] = useState('omni')
  const cases = [
    { id: 'omni' },
    { id: 'nexus' },
    { id: 'kilo' },
    { id: 'uep' },
    { id: 'mosaic' },
    { id: 'dnc' },
    { id: 'tensor' },
  ] as const
  const active = cases.find(item => item.id === selected) ?? cases[0]
  const casePoints = [1, 2, 3] as const
  return (
    <Section id="case" title={t('c_h')} lead={t('c_l')}>
      <div className="case-study-selector">
        <label htmlFor="case-study-project">{t('case_select_label')}</label>
        <select id="case-study-project" value={selected} onChange={event => setSelected(event.target.value)}>
          {cases.map(item => <option value={item.id} key={item.id}>{t(`case_${item.id}_name`)}</option>)}
        </select>
      </div>
      <div className="case-study-active" aria-live="polite">
        <h3>{t(`case_${active.id}_name`)}</h3>
        <p className="case-study-intro">{t(`case_${active.id}_intro`)}</p>
        <div className="split case-study">
          {casePoints.map(index => <article key={index}>
            <strong>{t(`case_${active.id}_${index}h`)}</strong>
            <p>{t(`case_${active.id}_${index}`)}</p>
          </article>)}
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  const { t } = useI18n()
  return (
    <Section id="skills" title={t('s_h')} lead={t('s_l')}>
      <div className="skills">
        {SKILLS.map(skill => (
          <article className="skill-group" key={skill.key}>
            <h3>{t(skill.key)}</h3>
            <div className="tags" translate="no">{skill.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
      <p className="skills-note">{t('skills_note')}</p>
    </Section>
  )
}

export function Approach() {
  const { t } = useI18n()
  const allItems = [
    ['a_1h', 'a_1'],
    ['a_2h', 'a_2'],
    ['a_3h', 'a_3'],
    ['a_4h', 'a_4'],
    ['a_5h', 'a_5'],
  ] as const
  const { density } = usePrefs()
  const items = density === 'detailed' ? allItems : allItems.slice(0, 3)
  return (
    <Section id="approach" title={t('a_h')} lead={t('a_l')}>
      <div className="approach-grid">
        {items.map(([heading, copy], index) => (
          <article className="approach-card" key={heading}>
            <span className="approach-index">0{index + 1}</span>
            <h3>{t(heading)}</h3>
            <p>{t(copy)}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  const { t } = useI18n()
  return (
    <Section id="exp" title={t('e_h')} lead={t('experience_lead')}>
      <div className="experience-timeline">
        {['e1', 'e2', 'e3'].map((entry, index) => (
          <article className="experience-item" key={entry}>
            <div className="experience-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
            <div className="experience-content">
              <div className="experience-date">{t(`${entry}k`)}</div>
              <h3>{t(`${entry}t`)}</h3>
              <p>{t(`${entry}d`)}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  const { t } = useI18n()
  return (
    <Section id="education" title={t('education_heading')}>
      <div className="education-grid">
        <article className="education-card">
          <span className="education-kicker">{t('e4k')}</span>
          <h3>{t('e4t')}</h3>
          <p>{t('e4d')}</p>
        </article>
        <article className="education-card">
          <span className="education-kicker">{t('e5k')}</span>
          <h3>{t('e5t')}</h3>
          <p>{t('e5d')}</p>
        </article>
      </div>
    </Section>
  )
}

export function Contact() {
  const { t } = useI18n()
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(EMAIL)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }
  return (
    <Section id="contact" title={t('ct_h')} lead={t('ct_l')}>
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="contact-name">{NAME}</p>
          <p className="contact-role">{t('role')}</p>
          <p className="contact-availability">{t('availability')}</p>
          <div className="actions">
            <a className="btn" href={`mailto:${EMAIL}`}>{t('contact_email')}</a>
            <button className="btn ghost" type="button" onClick={() => void copyEmail()}>{t('copy_email')}</button>
            <a className="btn ghost" href={RESUME} target="_blank" rel="noopener noreferrer">{t('ct_dl')}</a>
          </div>
          <p className="copy-email-status" role="status" aria-live="polite">
            {copyState === 'copied' ? t('copied_email') : copyState === 'error' ? t('copy_email_error') : ''}
          </p>
        </div>
        <div className="contact-card">
          <p>{t('contact_intro')}</p>
          <div className="contact-link-group"><a className="contact-external" href={LINKEDIN} target="_blank" rel="noopener noreferrer">{t('contact_linkedin_label')}</a><small>{t('contact_linkedin_description')}</small></div>
          <div className="contact-link-group"><a className="contact-external" href={GITHUB} target="_blank" rel="noopener noreferrer">{t('contact_github_label')}</a><small>{t('contact_github_description')}</small></div>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="container foot portfolio-footer">
      <span>{t('foot')}</span>
      <div className="portfolio-footer-actions">
        <MotionControl />
        <a href="https://github.com/shreyashjagtap157/shreyash-portfolio" target="_blank" rel="noopener noreferrer">{t('source_code')}</a>
        <span>{t('last_updated')}</span>
        <a href="#console">{t('try_console')}</a>
        <span>© {new Date().getFullYear()} {NAME}</span>
      </div>
    </footer>
  )
}
