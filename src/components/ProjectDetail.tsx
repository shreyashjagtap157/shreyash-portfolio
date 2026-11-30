import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { PROJECT_DETAIL_KEYS } from '../data/projectDetails'
import { REPO_BASE, type Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

export function ProjectDetail({ project }: { project: Project }) {
  const { t } = useI18n()
  const detailKey = PROJECT_DETAIL_KEYS[project.id]

  useEffect(() => {
    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    // Align the detail card 16px below the sticky site header. Layout can still shift while the lazy
    // chunk, fonts and images settle, so the alignment is repeated a few times and then released.
    const align = () => {
      const element = document.getElementById('project-detail')
      if (!element) return
      const header = document.querySelector<HTMLElement>('.site-header, .toolbar')
      const gap = element.getBoundingClientRect().top - (header?.getBoundingClientRect().bottom ?? 0) - 16
      if (Math.abs(gap) > 1) window.scrollBy(0, gap)
    }
    root.style.scrollBehavior = 'auto'
    document.getElementById('project-detail')?.scrollIntoView({ block: 'start', behavior: 'auto' })
    const frame = window.requestAnimationFrame(align)
    const timers = [120, 350].map(delay => window.setTimeout(align, delay))
    const release = window.setTimeout(() => { root.style.scrollBehavior = previousScrollBehavior }, 400)
    return () => {
      window.cancelAnimationFrame(frame)
      timers.forEach(window.clearTimeout)
      window.clearTimeout(release)
      root.style.scrollBehavior = previousScrollBehavior
    }
  }, [project.id])
  return (
    <article id="project-detail" className="project-detail-card" tabIndex={-1} aria-labelledby="project-detail-title">
      <div className="project-detail-copy">
        <p className="eyebrow">{t('project_snapshot')}</p>
        <h3 id="project-detail-title" translate="no">{project.name}</h3>
        <p className="desc">{t('p_' + project.id)}</p>
        {detailKey && <p className="project-detail-note">{t(detailKey)}</p>}
        <p className="project-detail-status"><strong>{t('project_status')}:</strong> {t('st_' + project.status)}</p>
        <div className="tags" translate="no">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        <a className="btn" href={REPO_BASE + project.repo} target="_blank" rel="noopener noreferrer">{t('repo')} ↗</a>
      </div>
      <div className="project-detail-mark" aria-hidden="true"><ProjectVisual project={project} /></div>
    </article>
  )
}

