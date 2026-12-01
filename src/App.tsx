import { lazy, Suspense, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Publications } from './components/Publications'
import { Approach, CaseStudy, Contact, Education, Experience, Footer, Skills } from './components/Sections'
import { type ReaderViewId } from './components/ReaderView'
import { useI18n } from './i18n/I18nProvider'

const GitHubActivity = lazy(() => import('./components/GitHubActivity').then(module => ({ default: module.GitHubActivity })))
const EasterEggConsole = lazy(() => import('./components/EasterEggConsole').then(module => ({ default: module.EasterEggConsole })))

const READER_VIEW_KEY = 'reader-view-v1'
const READER_VIEWS: readonly ReaderViewId[] = ['balanced', 'overview', 'engineering', 'research']


export default function App() {
  const { t } = useI18n()
  // Keep server markup and the first hydration render identical; restore preferences afterwards.
  const [readerView, setReaderView] = useState<ReaderViewId>('balanced')
  const [preferenceRestored, setPreferenceRestored] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(READER_VIEW_KEY)
      if (saved && READER_VIEWS.includes(saved as ReaderViewId)) setReaderView(saved as ReaderViewId)
    } catch {
      // The reader remains fully usable when browser storage is unavailable.
    }
    setPreferenceRestored(true)
  }, [])

  useEffect(() => {
    if (!preferenceRestored) return
    try {
      localStorage.setItem(READER_VIEW_KEY, readerView)
    } catch {
      // The selected view still applies for this page session.
    }
  }, [readerView, preferenceRestored])

  const sections = readerView === 'overview'
    ? [
        <Experience key="experience" />,
        <Education key="education" />,
        <Projects key="projects" />,
        <Skills key="skills" />,
        <CaseStudy key="case-study" />,
        <Approach key="approach" />,
        <Suspense key="activity" fallback={null}><GitHubActivity /></Suspense>,
      ]
    : readerView === 'engineering'
      ? [
          <Projects key="projects" />,
          <CaseStudy key="case-study" />,
          <Suspense key="activity" fallback={null}><GitHubActivity /></Suspense>,
          <Skills key="skills" />,
          <Approach key="approach" />,
          <Experience key="experience" />,
          <Education key="education" />,
        ]
      : readerView === 'research'
        ? [
            <Approach key="approach" />,
            <Projects key="projects" />,
            <CaseStudy key="case-study" />,
            <Skills key="skills" />,
            <Experience key="experience" />,
            <Education key="education" />,
            <Suspense key="activity" fallback={null}><GitHubActivity /></Suspense>,
          ]
        : [
            <Experience key="experience" />,
            <Education key="education" />,
            <Projects key="projects" />,
            <CaseStudy key="case-study" />,
            <Skills key="skills" />,
            <Approach key="approach" />,
            <Suspense key="activity" fallback={null}><GitHubActivity /></Suspense>,
          ]

  return (
    <>
      <a className="skip" href="#main">{t('skip')}</a>
      <div className="topline"><div className="container"><span>{t('topline_left')}</span><span>{t('topline_right')}</span></div></div>
      <Header readerView={readerView} onReaderViewChange={setReaderView} />
      <main id="main" className="container" data-reader-view={readerView}>
        <Hero readerView={readerView} />
        {sections}
        <Publications />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}><EasterEggConsole /></Suspense>
    </>
  )
}
