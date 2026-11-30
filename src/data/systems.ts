// Fixed, repository-backed system maps for the portfolio explorer. No live data.
// Every system id matches a project id in projects.ts; node counts follow each system's real structure.
export type NodeState = 'verified' | 'partial' | 'planned'
export interface SystemNode { id: string; title: string; state: NodeState; status: string; detail: string }
export type SystemDomain = 'language' | 'agents' | 'platforms'
export interface SystemMap { id: string; domain: SystemDomain; name: string; blurb: string; nodes: SystemNode[] }
export const SYSTEM_DOMAINS: readonly SystemDomain[] = ['language', 'agents', 'platforms']

export const SYSTEMS: SystemMap[] = [
  {
    id: 'omni', domain: 'language', name: 'Omni', blurb: 'Rust compiler and toolchain governed by a normative specification.',
    nodes: [
      { id: 'spec', title: 'Edition 1 specification', state: 'verified', status: 'Normative', detail: 'The normative Edition 1 grammar and linked specifications define the language contract. Behavior is not invented where the specification is silent or inconsistent.' },
      { id: 'registry', title: 'Rule registry', state: 'verified', status: '567 rules · 44 domains', detail: 'The live rules.json inventory contains 567 rules distributed across 44 distinct rule domains.' },
      { id: 'frontend', title: 'Front-end foundations', state: 'partial', status: 'In development', detail: 'The Rust workspace contains lexer and parser foundations plus type and name-analysis work.' },
      { id: 'ownership', title: 'Ownership and MIR foundations', state: 'partial', status: 'Early-stage', detail: 'Ownership-state and MIR foundations sit alongside isolated research prototypes for region and memory behavior. Prototypes are evidence, not production components.' },
      { id: 'gates', title: 'Qualification gates', state: 'partial', status: 'Pipelines passed · scope incomplete', detail: 'The 23 November 2026 README baseline records passing Windows, Linux and macOS CI pipelines, Rust tests, strict Clippy, Cargo Audit and CodeQL. The 26-item implementation inventory still includes 2 Partial, 1 Accepted and 1 Blocked item; these passes do not qualify the full compiler or its production release.' },
      { id: 'selfhost', title: 'Self-hosting', state: 'planned', status: 'Roadmap', detail: 'An Omni-written, independently qualified self-hosting compiler is a later roadmap stage, not a completed capability.' },
    ],
  },
  {
    id: 'nexus', domain: 'agents', name: 'NexusAgent', blurb: 'Local-first agent platform with specialist teams, tools and provider routing.',
    nodes: [
      { id: 'runtime', title: 'NexusAgent runtime', state: 'partial', status: '0.3.0-alpha.5', detail: 'A local-first agent platform with single-agent and multi-agent team execution. This version remains an unreleased prerelease.' },
      { id: 'profiles', title: 'Scoped agent profiles', state: 'verified', status: 'Implemented', detail: 'Agent profiles can be built-in, global, user, project or workspace scoped, with explicit scope precedence.' },
      { id: 'teams', title: 'Specialist teams', state: 'verified', status: 'Implemented', detail: 'Workers are AgentLoop instances. Teams support role-specialized workers, persistent team messaging and dependency-aware execution.' },
      { id: 'blackboard', title: 'Shared team blackboard', state: 'verified', status: 'Implemented', detail: 'Team messages and execution telemetry are persisted, with a shared blackboard used for coordinated work.' },
      { id: 'providers', title: 'Providers and MCP', state: 'partial', status: 'Qualification ongoing', detail: 'Provider and model routing and configured MCP servers are supported; security and real provider-backed qualification remain distinct gates.' },
    ],
  },
  {
    id: 'kilo', domain: 'agents', name: 'Kilo Code fork', blurb: 'Personal fork with experimental staged swarm orchestration.',
    nodes: [
      { id: 'swarm', title: 'Specialist and swarm code', state: 'partial', status: 'Committed in fork', detail: 'The fork contains fork-specific specialist-agent and swarm implementation, with tests and design and qualification records. These contributions belong to this fork, not to upstream Kilo Code.' },
      { id: 'handoffs', title: 'Staged handoffs', state: 'partial', status: 'M2: one focused run', detail: 'A missing handoff fails the stage instead of reporting completion. The M2 durable-state foundation has one passing focused workflow on an earlier commit dated 24 October 2026.' },
      { id: 'm3', title: 'M3 execution and evidence gates', state: 'partial', status: 'Under qualification', detail: 'Current source contains M3 execution and reviewer or evidence-gate code, pending fresh focused CI and a real provider-backed workload.' },
      { id: 'nim', title: 'NVIDIA NIM routing', state: 'planned', status: 'Experimental', detail: 'Provider routing through NVIDIA NIM is a development target, not a qualified capability.' },
    ],
  },
  {
    id: 'helios', domain: 'agents', name: 'Helios', blurb: 'Specification for a deterministic, non-neural symbolic cognitive core.',
    nodes: [
      { id: 'core', title: 'Symbolic trusted core', state: 'planned', status: 'Specified · no runtime', detail: 'Reasoning, memory, planning, policy and action authorization remain deterministic and symbolic.' },
      { id: 'knowledge', title: 'Knowledge and memory', state: 'planned', status: 'Specified · no runtime', detail: 'Explicit knowledge structures and managed memory form the trusted state of the system.' },
      { id: 'reasoning', title: 'Reasoning and planning', state: 'planned', status: 'Specified · no runtime', detail: 'Symbolic reasoning and planning decide what to do; neural output never decides.' },
      { id: 'authority', title: 'Action authorization', state: 'planned', status: 'Specified · no runtime', detail: 'Controlled actions need explicit scope. Authority is never inferred from model output.' },
      { id: 'perception', title: 'Untrusted perception boundary', state: 'planned', status: 'Specified · no runtime', detail: 'Frozen foundation models are isolated perception-only peripherals. Their outputs carry provenance and are untrusted observations, not facts or authority.' },
    ],
  },
  {
    id: 'uep', domain: 'platforms', name: 'UEP', blurb: 'Multi-tenant education and training operations platform.',
    nodes: [
      { id: 'tenancy', title: 'Tenant and identity boundaries', state: 'partial', status: '0.15.0.0-SNAPSHOT', detail: 'Organization membership, branch scope and role-based access are represented across the platform, with PostgreSQL tenant-aware relationships.' },
      { id: 'academics', title: 'Academic structures', state: 'partial', status: 'Implemented in source', detail: 'Academic structures, enrollment and teaching assignments.' },
      { id: 'schedule', title: 'Timetable and attendance', state: 'partial', status: 'Implemented in source', detail: 'Timetable occurrences, attendance and announcements, with a notification outbox.' },
      { id: 'assessment', title: 'Learning and assessment', state: 'partial', status: 'Implemented in source', detail: 'Learning-content uploads, assessments, grading and academic-review services.' },
      { id: 'workspaces', title: 'Role-aware workspaces', state: 'partial', status: 'Real frontend + Spring Boot API', detail: 'The Real React frontend is integrated with the Spring Boot API. The separate Offline Demo remains fixture-backed.' },
      { id: 'acceptance', title: 'Acceptance gate', state: 'planned', status: 'Target-workstation acceptance open', detail: 'The 28 November 2026 README records 7/7 GitHub CI jobs passing, but target-workstation acceptance, external identity/database qualification and production deployment remain separate gates.' },
    ],
  },
  {
    id: 'aether', domain: 'platforms', name: 'AetherOS', blurb: 'Capability-oriented operating-system architecture and RISC-V64 kernel.',
    nodes: [
      { id: 'architecture', title: 'Capability architecture', state: 'partial', status: 'Active specification', detail: 'A capability-oriented operating-system architecture with explicit authority boundaries.' },
      { id: 'host', title: 'Host reference model', state: 'partial', status: 'Prototype and CTS', detail: 'Host-reference validation and conformance suites exercise architecture rules independently of QEMU boot.' },
      { id: 'kernel', title: 'RISC-V64 kernel', state: 'partial', status: 'QEMU boot qualified', detail: 'The 23 November 2026 README records a successful RISC-V64 QEMU boot-marker qualification on the inspected commit.' },
      { id: 'desktop', title: 'Complete platform', state: 'planned', status: 'Not yet qualified', detail: 'A successful kernel boot does not qualify the complete desktop, device ecosystem, physical-board support or the ultimate multi-profile operating-system goal.' },
    ],
  },
]
