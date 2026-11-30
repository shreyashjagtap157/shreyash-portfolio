import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { SYSTEMS, SYSTEM_DOMAINS, type SystemDomain } from '../data/systems'

const DOMAIN_LABELS: Record<SystemDomain, string> = { language: 'explorer_language', agents: 'explorer_agents', platforms: 'explorer_platforms' }

export function HeroExplorer() {
  const { t } = useI18n()
  const [systemId, setSystemId] = useState(SYSTEMS[0].id)
  const [selected, setSelected] = useState(SYSTEMS[0].nodes[0].id)
  const system = SYSTEMS.find(item => item.id === systemId) ?? SYSTEMS[0]
  const current = system.nodes.find(node => node.id === selected) ?? system.nodes[0]
  const domainSystems = SYSTEMS.filter(item => item.domain === system.domain)

  const chooseSystem = (id: string) => {
    const next = SYSTEMS.find(item => item.id === id)
    if (!next) return
    setSystemId(id)
    setSelected(next.nodes[0].id)
  }
  const chooseDomain = (domain: SystemDomain) => {
    const first = SYSTEMS.find(item => item.domain === domain)
    if (first) chooseSystem(first.id)
  }
  const roving = (event: KeyboardEvent<HTMLButtonElement>, count: number, index: number, move: (next: number) => void, prefix: string, ids: string[]) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + count) % count
    move(next)
    const target = document.getElementById(prefix + ids[next])
    target?.focus()
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  const onNodeKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const nodes = system.nodes
    const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + nodes.length) % nodes.length
    setSelected(nodes[next].id)
    document.getElementById('explorer-node-' + system.id + '-' + nodes[next].id)?.focus()
  }

  return (
    <section className="hero-explorer" aria-label={t('explorer_title')}>
      <div className="hero-explorer-head"><strong>{t('explorer_title')}</strong><small>{t('explorer_fixed')}</small></div>
      <div className="explorer-tabs" role="tablist" aria-label={t('explorer_domains')}>
        {SYSTEM_DOMAINS.map((domain, index) => (
          <button key={domain} id={'explorer-tab-' + domain} type="button" role="tab"
            aria-selected={system.domain === domain} aria-controls="explorer-panel" tabIndex={system.domain === domain ? 0 : -1}
            className="explorer-tab" onClick={() => chooseDomain(domain)}
            onKeyDown={event => roving(event, SYSTEM_DOMAINS.length, index, next => chooseDomain(SYSTEM_DOMAINS[next]), 'explorer-tab-', [...SYSTEM_DOMAINS])}>
            {t(DOMAIN_LABELS[domain])}
          </button>
        ))}
      </div>
      <div className="explorer-content" id="explorer-panel" role="tabpanel" aria-labelledby={'explorer-tab-' + system.domain}>
        <div>
          {domainSystems.length > 1 && (
            <div className="explorer-systems" role="group" aria-label={t(DOMAIN_LABELS[system.domain])}>
              {domainSystems.map((item, index) => (
                <button key={item.id} id={'explorer-system-' + item.id} type="button" className="explorer-system"
                  aria-pressed={systemId === item.id} translate="no" onClick={() => chooseSystem(item.id)}
                  onKeyDown={event => roving(event, domainSystems.length, index, next => chooseSystem(domainSystems[next].id), 'explorer-system-', domainSystems.map(entry => entry.id))}>
                  {item.name}
                </button>
              ))}
            </div>
          )}
          <p className="explorer-blurb">{system.blurb} <span className="explorer-count" title={String(system.nodes.length)}>{system.nodes.length}</span></p>
          <div className="explorer-nodes" aria-label={t('explorer_nodes')} key={system.id}>
            {system.nodes.map((node, index) => (
              <button type="button" key={node.id} id={'explorer-node-' + system.id + '-' + node.id} className="explorer-node"
                aria-pressed={selected === node.id} data-state={node.state} style={{ '--i': index } as CSSProperties}
                onClick={() => setSelected(node.id)} onKeyDown={event => onNodeKey(event, index)}>
                <span>{node.title}</span><small>{node.status}</small>
              </button>
            ))}
          </div>
        </div>
        <article className="explorer-readout" aria-live="polite" key={system.id + '-' + current.id}>
          <p className="eyebrow">{t('explorer_selected')}</p><h3>{current.title}</h3>
          <p>{current.detail}</p><span className="explorer-status" data-state={current.state}>{current.status}</span>
        </article>
      </div>
    </section>
  )
}
