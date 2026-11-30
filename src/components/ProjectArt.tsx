import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'

// Bespoke, repository-grounded artwork per project. Every diagram must stay fully
// readable without JavaScript or motion; animation is transform/opacity only,
// gated on the in-view marker and the shared motion tokens. No live data is
// implied: each diagram mirrors the maturity evidence recorded in the handoff.
const stagger = (index: number): CSSProperties => ({ '--i': index } as CSSProperties)

function OmniArt() {
  // Compiler pipeline; the last stage stays dashed because codegen targets are not yet qualified.
  const stages = ['src', 'lex', 'parse', 'IR', 'codegen']
  return (
    <svg className="project-art" data-art="omni" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      {stages.map((label, index) => (
        <g key={label}>
          <rect className={index === stages.length - 1 ? 'art-box partial' : 'art-box'} x={8 + index * 54} y={58} width={46} height={28} rx={3} />
          <text x={31 + index * 54} y={76}>{label}</text>
          {index < stages.length - 1 && (
            <line className="art-line art-draw" style={stagger(index)} pathLength={100} x1={54 + index * 54} y1={72} x2={62 + index * 54} y2={72} />
          )}
        </g>
      ))}
      <circle className="art-flow-dot" cx={8} cy={72} r={2.5} />
      <text className="art-caption" x={140} y={146}>dashed stages are not yet qualified</text>
    </svg>
  )
}

function NexusArt() {
  // Coordinator, specialist workers and the shared team blackboard.
  const workers = [10, 106, 202]
  return (
    <svg className="project-art" data-art="nexus" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      <rect className="art-box primary" x={104} y={6} width={72} height={24} rx={3} />
      <text x={140} y={21}>coordinator</text>
      {workers.map((x, index) => (
        <g key={x}>
          <line className="art-line art-draw" style={stagger(index)} pathLength={100} x1={140} y1={30} x2={x + 34} y2={60} />
          <rect className="art-box" x={x} y={60} width={68} height={24} rx={3} />
          <text x={x + 34} y={75}>worker {index + 1}</text>
          <line className="art-line dashed" x1={x + 34} y1={84} x2={x + 34} y2={116} />
        </g>
      ))}
      <rect className="art-box art-pulse" style={stagger(0)} x={10} y={116} width={260} height={26} rx={3} />
      <text x={140} y={132}>shared blackboard</text>
    </svg>
  )
}

function KiloArt() {
  // Staged handoffs with a review gate; a failed handoff loops back, per the fork's M2/M3 design.
  const stages = ['coord', 'handoff', 'review']
  return (
    <svg className="project-art" data-art="kilo" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      {stages.map((label, index) => (
        <rect key={label} className={index === 2 ? 'art-box partial' : 'art-box'} x={10 + index * 94} y={56} width={72} height={26} rx={3} />
      ))}
      {stages.map((label, index) => (
        <text key={label} x={46 + index * 94} y={72}>{label}</text>
      ))}
      <line className="art-line art-draw" style={stagger(0)} pathLength={100} x1={82} y1={69} x2={102} y2={69} />
      <line className="art-line art-draw" style={stagger(1)} pathLength={100} x1={176} y1={69} x2={198} y2={69} />
      <circle className="art-core art-pulse" cx={187} cy={69} r={4} />
      <text className="art-caption" x={187} y={54}>gate</text>
      <path className="art-line dashed" pathLength={100} d="M187 76 C 187 118, 46 118, 46 85" />
      <text className="art-caption" x={140} y={138}>a failed handoff re-enters the stage</text>
    </svg>
  )
}

function HeliosArt() {
  // Trusted symbolic core inside an explicit boundary; foundation models stay untrusted perception.
  return (
    <svg className="project-art" data-art="helios" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      <rect className="art-boundary" x={96} y={12} width={174} height={122} rx={10} />
      <text className="art-caption" x={183} y={28}>trusted boundary</text>
      <circle className="art-box primary" cx={183} cy={82} r={28} />
      <text x={183} y={85}>symbolic core</text>
      <rect className="art-box" x={8} y={64} width={60} height={34} rx={3} />
      <text x={38} y={77}>LLM</text>
      <text x={38} y={89}>peripherals</text>
      <line className="art-line dashed faint" x1={68} y1={81} x2={96} y2={81} />
      <circle className="art-core" cx={96} cy={81} r={3.5} />
      <text className="art-caption" x={52} y={122}>untrusted, perception only</text>
    </svg>
  )
}

function UEPArt() {
  // Tenant x role permission matrix; cells breathe only while in view.
  const rows = [0, 1, 2]
  const cols = [0, 1, 2, 3]
  return (
    <svg className="project-art" data-art="uep" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      {cols.map(col => <text key={col} className="art-caption" x={80 + col * 48} y={20}>role {col + 1}</text>)}
      {rows.map(row => (
        <g key={row}>
          <text className="art-caption" x={30} y={48 + row * 34}>tenant {row + 1}</text>
          {cols.map(col => (
            <rect key={col} className="art-cell art-pulse" style={stagger(row * cols.length + col)}
              x={58 + col * 48} y={30 + row * 34} width={42} height={24} rx={3} />
          ))}
        </g>
      ))}
      <text className="art-caption" x={140} y={146}>tenant × role permission boundaries</text>
    </svg>
  )
}

function AetherArt() {
  // Capability stack up from hardware; the boot marker reflects the QEMU kernel milestone only.
  const layers = ['host reference', 'capabilities', 'RISC-V64 kernel', 'hardware']
  return (
    <svg className="project-art" data-art="aether" viewBox="0 0 280 158" aria-hidden="true" focusable="false">
      {layers.map((label, index) => (
        <g key={label}>
          <rect className={label === 'RISC-V64 kernel' ? 'art-box primary' : 'art-box'} x={70} y={10 + index * 32} width={140} height={24} rx={3} />
          <text x={140} y={25 + index * 32}>{label}</text>
          {index < layers.length - 1 && (
            <line className="art-line art-draw" style={stagger(index)} pathLength={100} x1={140} y1={34 + index * 32} x2={140} y2={42 + index * 32} />
          )}
        </g>
      ))}
      <circle className="art-core art-pulse" cx={216} cy={86} r={4} />
      <text className="art-caption" x={140} y={150}>QEMU boot marker on the inspected commit</text>
    </svg>
  )
}

function FallbackArt({ project }: { project: Project }) {
  // Restrained generic map for projects without a bespoke diagram yet.
  const nodes: number[][] =
    project.id === 'tensor' ? [[55, 95], [105, 55], [175, 55], [225, 95], [175, 135], [105, 135]] :
    project.id === 'iot' || project.id === 'acts' ? [[55, 45], [140, 35], [225, 45], [75, 145], [205, 145]] :
    [[45, 55], [140, 35], [235, 55], [75, 145], [205, 145]]
  const edges: number[][] = project.id === 'tensor'
    ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [2, 5]]
    : nodes.slice(1).map((_, index) => [0, index + 1])
  return (
    <svg className="project-diagram" data-art={project.id} viewBox="0 0 280 190" aria-hidden="true" focusable="false">
      <g className="diagram-lines">
        {edges.map(([from, to], index) => <line key={index} x1={nodes[from][0]} y1={nodes[from][1]} x2={nodes[to][0]} y2={nodes[to][1]} />)}
      </g>
      {nodes.map(([x, y], index) => (
        <g key={index} className={index === 0 ? 'diagram-node primary' : 'diagram-node'}>
          <circle cx={x} cy={y} r={index === 0 ? 17 : 11} />
          <circle cx={x} cy={y} r={3} className="diagram-core" />
        </g>
      ))}
    </svg>
  )
}

export function ProjectArt({ project }: { project: Project }) {
  switch (project.id) {
    case 'omni': return <OmniArt />
    case 'nexus': return <NexusArt />
    case 'kilo': return <KiloArt />
    case 'helios': return <HeliosArt />
    case 'uep': return <UEPArt />
    case 'aether': return <AetherArt />
    default: return <FallbackArt project={project} />
  }
}
