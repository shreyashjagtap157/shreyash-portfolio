import type { ReactNode } from 'react'
import { useReveal } from '../motion/useReveal'
export function Section({ id, title, lead, children, center }: { id: string; title: string; lead?: string; children?: ReactNode; center?: boolean }) {
  const ref = useReveal<HTMLElement>(0.12)
  return (
    <section id={id} className={'section' + (center ? ' center' : '')} ref={ref} data-reveal>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
  )
}
