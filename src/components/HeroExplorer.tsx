import { useState, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n/I18nProvider'

type Domain = 'language' | 'agents' | 'platforms'
type Node = { id:string; title:string; state:'verified'|'partial'|'planned'; status:string; detail:string }

const DATA: Record<Domain, Node[]> = {
  language: [
    { id:'spec',title:'Edition 1 specification',state:'verified',status:'Normative',detail:'The normative Edition 1 grammar and specification registry govern implementation behavior; ambiguity is not filled with invented syntax.' },
    { id:'registry',title:'Rule registry',state:'verified',status:'567 rules · 44 domains',detail:'The live rules.json inventory contains 567 rules distributed across 44 distinct rule domains.' },
    { id:'compiler',title:'Rust compiler foundations',state:'partial',status:'Early-stage',detail:'The Rust compiler/toolchain is active. The latest repository inventory is 22 Verified, 2 Partial, 1 Accepted and 1 Blocked across 26 tracked items.' },
    { id:'selfhost',title:'Self-hosting',state:'planned',status:'Roadmap',detail:'An Omni-written, independently qualified self-hosting compiler is a later roadmap stage, not a completed capability.' },
  ],
  agents: [
    { id:'runtime',title:'NexusAgent runtime',state:'partial',status:'0.3.0-alpha.5',detail:'A local-first agent platform with single-agent and multi-agent team execution. This version remains an unreleased prerelease.' },
    { id:'teams',title:'Specialist teams',state:'verified',status:'Implemented',detail:'Workers are AgentLoop instances. Teams support role-specialized workers, persistent team messaging and dependency-aware execution.' },
    { id:'blackboard',title:'Shared team blackboard',state:'verified',status:'Implemented',detail:'Team messages and execution telemetry are persisted, with a shared blackboard used for coordinated work.' },
    { id:'providers',title:'Providers and MCP',state:'partial',status:'Qualification ongoing',detail:'Provider/model routing and configured MCP servers are supported; security and real provider-backed qualification remain distinct gates.' },
  ],
  platforms: [
    { id:'uep',title:'Universal Education Platform',state:'partial',status:'0.15.0.0-SNAPSHOT',detail:'Java/Spring Boot and React platform with tenant-scoped identity, academic workflows and optional local Keycloak OIDC. Production qualification is not passed.' },
    { id:'aether',title:'AetherOS RISC-V64 kernel',state:'partial',status:'QEMU boot milestone',detail:'A Rust bare-metal kernel has a documented bounded QEMU boot-marker qualification run. This does not qualify the complete desktop platform or physical hardware.' },
    { id:'backend',title:'Backend API delivery',state:'verified',status:'70+ endpoints',detail:'The Chordz Technologies internship record documents delivery of more than 70 REST API endpoints across projects, including 30+ for OldAgeHome.' },
    { id:'delivery',title:'Release qualification',state:'partial',status:'Evidence-led',detail:'Project status distinguishes implementation, tests, CI, canary evidence and production qualification instead of treating them as interchangeable.' },
  ],
}
const DOMAIN_LABELS: Record<Domain,string> = { language:'explorer_language', agents:'explorer_agents', platforms:'explorer_platforms' }

export function HeroExplorer() {
  const { t } = useI18n()
  const [domain,setDomain] = useState<Domain>('language')
  const [selected,setSelected] = useState('spec')
  const nodes=DATA[domain]
  const current=nodes.find(node=>node.id===selected)??nodes[0]
  const chooseDomain=(next:Domain)=>{setDomain(next);setSelected(DATA[next][0].id)}
  const onTabKey=(event:KeyboardEvent<HTMLButtonElement>)=>{
    if(event.key!=='ArrowRight'&&event.key!=='ArrowLeft'&&event.key!=='Home'&&event.key!=='End')return
    event.preventDefault()
    const order:Domain[]=['language','agents','platforms']
    const index=order.indexOf(domain)
    const next=event.key==='Home'?0:event.key==='End'?order.length-1:(index+(event.key==='ArrowRight'?1:-1)+order.length)%order.length
    const target=order[next]
    chooseDomain(target)
    document.getElementById('explorer-tab-'+target)?.focus()
  }
  return (
    <section className="hero-explorer" aria-label={t('explorer_title')}>
      <div className="hero-explorer-head"><strong>{t('explorer_title')}</strong><small>{t('explorer_fixed')}</small></div>
      <div className="explorer-tabs" role="tablist" aria-label={t('explorer_domains')}>
        {(['language','agents','platforms'] as Domain[]).map(item=>(
          <button key={item} id={'explorer-tab-'+item} type="button" role="tab"
            aria-selected={domain===item} aria-controls="explorer-panel" tabIndex={domain===item?0:-1}
            className="explorer-tab" onClick={()=>chooseDomain(item)} onKeyDown={onTabKey}>
            {t(DOMAIN_LABELS[item])}
          </button>
        ))}
      </div>
      <div className="explorer-content" id="explorer-panel" role="tabpanel" aria-labelledby={'explorer-tab-'+domain}>
        <div className="explorer-nodes" aria-label={t('explorer_nodes')}>
          {nodes.map(node=>(
            <button type="button" key={node.id} className="explorer-node" aria-pressed={selected===node.id}
              data-state={node.state} onClick={()=>setSelected(node.id)}>
              <span>{node.title}</span><small>{node.status}</small>
            </button>
          ))}
        </div>
        <article className="explorer-readout" aria-live="polite">
          <p className="eyebrow">{t('explorer_selected')}</p><h3>{current.title}</h3>
          <p>{current.detail}</p><span className="explorer-status">{current.status}</span>
        </article>
      </div>
    </section>
  )
}
