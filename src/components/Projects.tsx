import { lazy, Suspense, useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { PROJECTS, REPO_BASE, type Category, type Project } from '../data/projects'
import { Section } from './Section'
import { ProjectVisual } from './ProjectVisual'

const ProjectDetail = lazy(() => import('./ProjectDetail').then(module => ({ default: module.ProjectDetail })))
const FEATURED_PROJECT_IDS = new Set(['omni', 'nexus', 'kilo', 'helios', 'uep'])

const CATEGORY_GROUPS: { value: Category; label: string; detail: string }[] = [
  { value: 'sys', label: 'f_sys', detail: 'f_sys_detail' },
  { value: 'ai', label: 'f_ai', detail: 'f_ai_detail' },
  { value: 'plat', label: 'f_plat', detail: 'f_plat_detail' },
]

export function Projects() {
  const { t } = useI18n()
  const [filter, setFilter] = useState<'all' | Category>('all')
  const [detailId, setDetailId] = useState<string | null>(null)

  useEffect(() => {
    const readHash = () => {
      const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/)
      setDetailId(match?.[1] ?? null)
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])

  useEffect(() => {
    if (!detailId || !PROJECTS.some(project => project.id === detailId)) return

    const frame = window.requestAnimationFrame(() => {
      const detail = document.getElementById('project-detail')
      if (!detail) return

      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      detail.scrollIntoView({ block: 'start', behavior: 'auto' })

      // The initial scroll makes the sticky toolbar settle at its pinned height.
      // Measure that actual height, then correct the target position below it.
      const toolbar = document.querySelector<HTMLElement>('.toolbar')
      const toolbarBottom = toolbar?.getBoundingClientRect().bottom ?? 0
      const gap = detail.getBoundingClientRect().top - toolbarBottom
      window.scrollBy(0, gap - 16)
      root.style.scrollBehavior = previousScrollBehavior
    })

    return () => window.cancelAnimationFrame(frame)
  }, [detailId])

  const selectedProject = PROJECTS.find(project => project.id === detailId)
  if (selectedProject) {
    return (
      <Section id="work" title={t('w_h')} lead={t('w_l')}>
        <a href="#work" className="btn ghost back-link">{t('b_all')}</a>
        <Suspense fallback={<p role="status">Loading project detail…</p>}><ProjectDetail project={selectedProject} /></Suspense>
      </Section>
    )
  }

  const shown = PROJECTS.filter(project => filter === 'all' || project.cat === filter)
  const featured = shown.filter(project => FEATURED_PROJECT_IDS.has(project.id))
  const more = shown.filter(project => !FEATURED_PROJECT_IDS.has(project.id))

  return (
    <Section id="work" title={t('w_h')} lead={t('w_l')}>
      <div className="category-groups" role="group" aria-label={t('filter')}>
        {CATEGORY_GROUPS.map((group, index) => {
          const count = PROJECTS.filter(project => project.cat === group.value).length
          return (
            <button
              className="category-group"
              key={group.value}
              type="button"
              aria-pressed={filter === group.value}
              onClick={() => setFilter(filter === group.value ? 'all' : group.value)}
            >
              <span className="category-number">0{index + 1}</span>
              <strong>{t(group.label)}</strong>
              <small>{t(group.detail)}</small>
              <em>{count} · {t('projects_count')}</em>
            </button>
          )
        })}
      </div>
      <div className="selected-work-toolbar">
        <span>{filter === 'all' ? t('w_all') : t(CATEGORY_GROUPS.find(group => group.value === filter)?.label ?? 'w_all')}</span>
        <button type="button" className="all-work-button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          {t('f_all')} · {PROJECTS.length}
        </button>
      </div>
      <div className="grid featured-projects">
        {featured.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      {more.length > 0 && (
        <details className="more-projects">
          <summary>{t('more_projects')} <span>({more.length})</span></summary>
          <div className="grid">
            {more.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </details>
      )}
    </Section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n()
  return (
    <article className="card project-card">
      <ProjectVisual project={project} />
      <header>
        <h3><a className="project-title" href={`#project/${project.id}`} translate="no">{project.name}</a></h3>
        <span className="tag s">{t('st_' + project.status)}</span>
      </header>
      <p className="desc">{t('p_' + project.id)}</p>
      {FEATURED_PROJECT_IDS.has(project.id) && (
        <div className="project-proof">
          <p><strong>{t('problem_label')}:</strong> {t('proof_' + project.id + '_problem')}</p>
          <p><strong>{t('result_label')}:</strong> {t('proof_' + project.id + '_result')}</p>
        </div>
      )}
      <p className="tags" translate="no">
        {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
      </p>
      <div className="project-card-links">
        <a className="repo" href={REPO_BASE + project.repo} target="_blank" rel="noopener noreferrer">{t('repo')} ↗</a>
      </div>
    </article>
  )
}

