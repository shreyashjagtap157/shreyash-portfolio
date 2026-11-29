import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { PROJECT_DETAIL_KEYS } from '../data/projectDetails'
import { REPO_BASE, type Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

export function ProjectDetail({ project }: { project: Project }) {
  const { t } = useI18n()
  const detailKey = PROJECT_DETAIL_KEYS[project.id]

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const element = document.getElementById('project-detail')
      if (!element) return

      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      element.scrollIntoView({ block: 'start', behavior: 'auto' })

      // Allow the sticky toolbar to settle, then align the detail card below it.
      const toolbar = document.querySelector<HTMLElement>('.toolbar')
      const toolbarBottom = toolbar?.getBoundingClientRect().bottom ?? 0
      const gap = element.getBoundingClientRect().top - toolbarBottom
      window.scrollBy(0, gap - 16)
      root.style.scrollBehavior = previousScrollBehavior
    })

    return () => window.cancelAnimationFrame(frame)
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

