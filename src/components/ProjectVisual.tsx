import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { Project } from '../data/projects'
import { ProjectArt } from './ProjectArt'

export function ProjectVisual({ project }: { project: Project }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) { element.dataset.in = 'true'; return }
    const observer = new IntersectionObserver(entries => {
      // Reveal animations run while visible; looping pulses pause off-screen.
      if (entries.some(entry => entry.isIntersecting)) element.dataset.in = 'true'
      else element.removeAttribute('data-in')
    }, { threshold: 0.2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const categoryNumber = project.cat === 'sys' ? '01' : project.cat === 'ai' ? '02' : '03'
  const categoryLabel = t('visual_' + project.cat)
  return (
    <div ref={ref} className={`project-visual visual-${project.cat} visual-${project.id}`} role="img"
      aria-label={`${project.name}: ${categoryLabel}`}>
      <span className="visual-label">{categoryNumber} / {categoryLabel}</span>
      <ProjectArt project={project} />
      <small>{project.tags.slice(0, 3).join(' · ')}</small>
    </div>
  )
}
