import { useState, type CSSProperties, type FormEvent } from 'react'
import { MotionControl } from './MotionControl'
import { Section } from './Section'
import { SKILLS } from '../data/projects'
import { RESUME, EMAIL, LINKEDIN, GITHUB, NAME } from '../data/profile'
import { useI18n } from '../i18n/I18nProvider'
import { Timeline, type TimelineEntry } from './Timeline'
import { CERTIFICATIONS, visibleEducation } from '../data/credentials'

const EXPERIENCE_IDS = ['e1', 'e2', 'e3'] as const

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

const METHODOLOGY_STAGES = [
  { id: 'specify', title: 'a_1h', description: 'a_1', output: 'a_1o', acceptance: 'a_1c', limitation: 'a_1l', evidence: 'https://github.com/shreyashjagtap157/Omni---New/blob/main/spec/grammar/omni-edition1.ebnf' },
  { id: 'build', title: 'a_2h', description: 'a_2', output: 'a_2o', acceptance: 'a_2c', limitation: 'a_2l', evidence: 'https://github.com/shreyashjagtap157/nexus-agent' },
  { id: 'verify', title: 'a_3h', description: 'a_3', output: 'a_3o', acceptance: 'a_3c', limitation: 'a_3l', evidence: 'https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46387908282' },
  { id: 'report', title: 'a_4h', description: 'a_4', output: 'a_4o', acceptance: 'a_4c', limitation: 'a_4l', evidence: 'https://github.com/shreyashjagtap157/shreyash-portfolio/blob/main/docs/HANDOFF_NEXT_AGENT.md' },
] as const

export function Approach() {
  const { t } = useI18n()
  return (
    <Section id="approach" title={t('a_h')} lead={t('a_l')}>
      <ol className="approach-grid" aria-label={t('a_l')}>
        {METHODOLOGY_STAGES.map((stage, index) => (
          <li className="approach-card" key={stage.id}>
            <span className="approach-index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{t(stage.title)}</h3>
            <p className="approach-output">
              <span className="approach-field-label">{t('a_output')}</span>
              {t(stage.output)}
            </p>
            <p className="approach-detail">{t(stage.description)}</p>
            <div className="approach-record">
              <div><h4>{t('a_acceptance')}</h4><p>{t(stage.acceptance)}</p></div>
              <div><h4>{t('a_limit')}</h4><p>{t(stage.limitation)}</p></div>
            </div>
            <a className="approach-evidence" href={stage.evidence} target="_blank" rel="noopener noreferrer"
              aria-label={t('a_evidence') + ': ' + t(stage.title)}>
              {t('a_evidence')} ↗
            </a>
          </li>
        ))}
      </ol>
      <aside className="approach-feedback" aria-labelledby="approach-feedback-title">
        <span className="approach-feedback-mark" aria-hidden="true">↶</span>
        <div><h3 id="approach-feedback-title">{t('a_5h')}</h3><p>{t('a_5')}</p></div>
      </aside>
    </Section>
  )
}

export function Experience() {
  const { t } = useI18n()
  const entries: TimelineEntry[] = EXPERIENCE_IDS.map((entry, index) => ({
    id: entry, when: t(entry + 'k'), title: t(entry + 't'), body: t(entry + 'd'), current: index === 0,
  }))
  return (
    <Section id="exp" title={t('e_h')} lead={t('experience_lead')}>
      <Timeline entries={entries} label={t('e_h')} itemClass="experience-item" />
    </Section>
  )
}

export function Education() {
  const { t } = useI18n()
  const entries: TimelineEntry[] = visibleEducation().map(record => ({
    id: record.id,
    when: record.i18n ? t(record.i18n + 'd') : record.when ?? '',
    title: record.i18n ? t(record.i18n + 't') : record.title ?? '',
  }))
  return (
    <Section id="education" title={t('education_heading')}>
      <div className="edu-layout">
        <div>
          <h3 className="edu-heading">{t('e4k')}</h3>
          <Timeline entries={entries} label={t('e4k')} itemClass="education-item" />
        </div>
        <div>
          <h3 className="edu-heading">{t('e5k')}</h3>
          <ul className="cert-list">
            {CERTIFICATIONS.map((cert, index) => (
              <li key={cert.id} className="cert-item" style={{ '--i': index } as CSSProperties}>
                <span className="cert-check" aria-hidden="true">✓</span>
                <span className="cert-title" translate="no">{cert.title}</span>
                <small>{t('e5t')}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export function Contact() {
  const { t } = useI18n()
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionKey, setSubmissionKey] = useState('')
  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(EMAIL)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }
  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (formState === 'sending') return
    const form = event.currentTarget
    const values = new FormData(form)
    const idempotencyKey = submissionKey || crypto.randomUUID()
    if (!submissionKey) setSubmissionKey(idempotencyKey)
    setFormState('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          name: String(values.get('name') ?? ''),
          email: String(values.get('email') ?? ''),
          phone: String(values.get('phone') ?? ''),
          message: String(values.get('message') ?? ''),
          website: String(values.get('website') ?? ''),
        }),
      })
      const result = await response.json().catch(() => null) as { ok?: boolean } | null
      if (!response.ok || result?.ok !== true) throw new Error('Contact delivery failed')
      form.reset()
      setSubmissionKey('')
      setFormState('success')
    } catch {
      setFormState('error')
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
          <form id="contact-form" className="contact-form" onSubmit={submitContact} onChange={() => { if (formState === 'error') { setSubmissionKey(''); setFormState('idle') } }} aria-busy={formState === 'sending'}>
            <h3>{t('contact_form_title')}</h3>
            <label htmlFor="contact-name">{t('contact_form_name')}</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required disabled={formState === 'sending'} />
            <label htmlFor="contact-email">{t('contact_form_email')}</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={formState === 'sending'} />
            <label htmlFor="contact-phone">{t('contact_form_phone')}</label>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} disabled={formState === 'sending'} />
            <label htmlFor="contact-message">{t('contact_form_message')}</label>
            <textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={5000} required disabled={formState === 'sending'} />
            <label className="contact-honeypot" aria-hidden="true">
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <p id="contact-privacy-note" className="contact-privacy-note">{t('contact_form_privacy')}</p>
            <button className="btn contact-submit-button" type="submit" disabled={formState === 'sending'}>
              {formState === 'sending' ? t('contact_form_sending') : t('contact_form_send')}
            </button>
            <p className="contact-form-status" data-state={formState} role="status" aria-live="polite">
              {formState === 'success' ? t('contact_form_success') : formState === 'error' ? t('contact_form_error') : formState === 'sending' ? t('contact_form_sending') : ''}
            </p>
          </form>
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
