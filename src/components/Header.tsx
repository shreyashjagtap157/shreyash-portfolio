import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo'
import { Controls } from './Controls'
import { ReaderView, type ReaderViewId } from './ReaderView'
import { useI18n } from '../i18n/I18nProvider'
import { MotionControl } from './MotionControl'
import { usePrefs } from '../theme/PrefsProvider'
import { NAME } from '../data/profile'

interface HeaderProps {
  readerView: ReaderViewId
  onReaderViewChange: (value: ReaderViewId) => void
}

const NAV_ITEMS: Record<string, string> = {
  about: 'n_about',
  exp: 'n_exp',
  work: 'n_work',
  skills: 'n_skills',
  activity: 'n_activity',
  contact: 'n_contact',
}
const NAV_IDS = Object.keys(NAV_ITEMS)

export function Header({ readerView, onReaderViewChange }: HeaderProps) {
  const { t, mt, lang } = useI18n()
  const { motion } = usePrefs()
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const preferences = useRef<HTMLDivElement>(null)
  const preferencesButton = useRef<HTMLButtonElement>(null)
  const navStrip = useRef<HTMLElement>(null)
  const translatedCopyUrl = 'https://translate.google.com/translate?sl=en&tl=' + lang + '&u=' + encodeURIComponent('https://shreyash-portfolio.ssjagtap2016.workers.dev/')

  // Page progress drives the monogram's trailing mark. We use a data attribute
  // and CSS scroll-driven animation where available, so no inline styles are
  // needed under the strict CSP.
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      document.documentElement.dataset.pageProgress = String(Math.round(progress * 100))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting && NAV_IDS.includes(entry.target.id))
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.15, 0.35, 0.6] })
    NAV_IDS.forEach(id => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  // Sliding strip: center the active option by scrolling only the nav strip
  // horizontally. scrollIntoView() would also scroll the page, which yanks the
  // reader back to the section start while they scroll past it.
  useEffect(() => {
    const strip = navStrip.current
    if (!activeSection || !strip) return
    const activeLink = strip.querySelector<HTMLElement>('a.active')
    if (!activeLink) return
    const stripRect = strip.getBoundingClientRect()
    const linkRect = activeLink.getBoundingClientRect()
    const target = strip.scrollLeft + (linkRect.left + linkRect.width / 2) - (stripRect.left + stripRect.width / 2)
    const reduced = motion === 'reduced' || (motion === 'auto' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    strip.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' })
  }, [activeSection, motion])

  useEffect(() => {
    if (!preferencesOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (!preferences.current?.contains(event.target as Node)) setPreferencesOpen(false)
    }
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreferencesOpen(false)
        preferencesButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeEscape)
    }
  }, [preferencesOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header" id="top">
        <div className="container site-header-inner">
          <a className="site-brand" href="#top" aria-label={NAME + ', home'}>
            <Logo />
            <span className="site-brand-text">
              <span className="site-brand-name" translate="no">{NAME}</span>
              <span className="site-brand-designation">{t('brand_designation')}</span>
            </span>
          </a>
          <nav id="primary-navigation" ref={navStrip} className={'site-nav' + (menuOpen ? ' is-open' : '')} aria-label={t('nav_primary')}>
            {Object.entries(NAV_ITEMS).map(([id, key]) => (
              <a key={id} href={'#' + id} className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'location' : undefined} onClick={closeMenu}>{t(key)}</a>
            ))}
          </nav>
          <div className="site-header-actions">
            <a className="site-contact-link" href="#contact">{t('b2')}</a>
            <div className="preferences" ref={preferences}>
              <button ref={preferencesButton} className="preferences-trigger" type="button"
                aria-haspopup="dialog" aria-expanded={preferencesOpen} aria-controls="preferences-panel"
                onClick={() => setPreferencesOpen(open => !open)}>
                <span aria-hidden="true">⚙</span><span>{t('preferences')}</span>
              </button>
              {preferencesOpen && (
                <section className="preferences-panel" id="preferences-panel" role="dialog" aria-label={t('preferences')}>
                  <div className="preferences-panel-head">
                    <h2>{t('preferences')}</h2>
                    <button className="preferences-close" type="button" onClick={() => setPreferencesOpen(false)} aria-label={t('close')}>×</button>
                  </div>
                  <Controls />
                  <MotionControl />
                  <ReaderView value={readerView} onChange={onReaderViewChange} />
                </section>
              )}
            </div>
            <button className="mobile-menu-toggle" type="button" aria-controls="primary-navigation"
              aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
              <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span><span>{menuOpen ? t('close') : t('menu')}</span>
            </button>
          </div>
        </div>
      </header>
      {mt !== 'idle' && (
        <div className="container mt-status" role="status">
          {mt === 'busy' && t('mt_busy')}
          {mt === 'ok' && t('mt_note')}
          {mt === 'none' && <>{t('mt_none')} <a href={translatedCopyUrl} target="_blank" rel="noopener noreferrer">{t('mt_open')}</a></>}
        </div>
      )}
    </>
  )
}
