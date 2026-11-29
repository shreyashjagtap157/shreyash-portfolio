import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

export type ThemeId = 'void' | 'orbital' | 'blueprint' | 'aurora'
export type Density = 'compact' | 'comfortable' | 'detailed'
export type MotionPreference = 'auto' | 'reduced' | 'full'
export const THEMES: { id: ThemeId; name: string }[] = [
  { id: 'void', name: 'Void' }, { id: 'orbital', name: 'Orbital' }, { id: 'blueprint', name: 'Blueprint' }, { id: 'aurora', name: 'Aurora' },
]
export const DENSITIES: Density[] = ['compact', 'comfortable', 'detailed']
const COLORS: Record<ThemeId, string> = { void: '#070b10', orbital: '#05030f', blueprint: '#f1f5fb', aurora: '#0a0d14' }

interface Ctx { theme: ThemeId; density: Density; motion: MotionPreference; setTheme: (t: ThemeId, o?: { x: number; y: number }) => void; setDensity: (d: Density) => void; setMotion: (motion: MotionPreference) => void }
const C = createContext<Ctx | null>(null)
export const usePrefs = (): Ctx => { const v = useContext(C); if (!v) throw new Error('PrefsProvider missing'); return v }

const read = <T extends string>(key: string, ok: readonly T[], fallback: T): T => {
  try { const v = localStorage.getItem(key) as T | null; if (v && ok.includes(v)) return v } catch { /* ignore */ }
  return fallback
}
const write = (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* ignore */ } }

const readDensity = (): Density => {
  try {
    const saved = localStorage.getItem('density')
    if (saved === 'spacious') return 'detailed'
    if (saved && DENSITIES.includes(saved as Density)) return saved as Density
  } catch { /* ignore */ }
  return 'comfortable'
}
const readMotion = (): MotionPreference => read('motion', ['auto', 'reduced', 'full'] as const, 'auto')

function paint(theme: ThemeId, density: Density, motion: MotionPreference) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.dataset.density = density
  root.dataset.motion = motion
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', COLORS[theme])
}

export function initPrefs() {
  paint(read('theme', THEMES.map(theme => theme.id), 'void'), readDensity(), readMotion())
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  // Server and first client render share stable defaults so prerender hydration is deterministic.
  const [theme, setThemeState] = useState<ThemeId>('void')
  const [density, setDensityState] = useState<Density>('comfortable')
  const [motion, setMotionState] = useState<MotionPreference>('auto')

  useEffect(() => {
    const savedTheme = read('theme', THEMES.map(item => item.id), 'void')
    const savedDensity = readDensity()
    const savedMotion = readMotion()
    setThemeState(savedTheme)
    setDensityState(savedDensity)
    setMotionState(savedMotion)
    paint(savedTheme, savedDensity, savedMotion)
    write('density', savedDensity)
  }, [])

  const setTheme = useCallback((nextTheme: ThemeId, origin?: { x: number; y: number }) => {
    if (!THEMES.some(item => item.id === nextTheme) || nextTheme === theme) return
    const commit = () => {
      flushSync(() => setThemeState(nextTheme))
      paint(nextTheme, density, motion)
      write('theme', nextTheme)
    }
    const documentWithTransitions = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> }
    }
    if (!documentWithTransitions.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commit()
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight
    const x = Math.max(0, Math.min(width, origin?.x ?? width / 2))
    const y = Math.max(0, Math.min(height, origin?.y ?? height / 2))
    const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
    const circle = (radius: number, cx = x, cy = y) => `circle(${radius}px at ${cx}px ${cy}px)`
    const transitions: Record<ThemeId, [string, string, number]> = {
      void: ['inset(0 0 100% 0)', 'inset(0 0 0 0)', 700],
      orbital: [circle(0), circle(reach), 800],
      blueprint: ['inset(0 100% 0 0)', 'inset(0 0 0 0)', 650],
      aurora: [circle(0, width / 2, height), circle(Math.hypot(width, height), width / 2, height), 850],
    }
    const [from, to, duration] = transitions[nextTheme]
    try {
      const transition = documentWithTransitions.startViewTransition(commit)
      void transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [from, to] },
          { duration, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        )
      }).catch(() => undefined)
    } catch {
      commit()
    }
  }, [theme, density, motion])

  const setDensity = useCallback((nextDensity: Density) => {
    if (!DENSITIES.includes(nextDensity)) return
    setDensityState(nextDensity)
    paint(theme, nextDensity, motion)
    write('density', nextDensity)
  }, [theme, motion])

  const setMotion = useCallback((nextMotion: MotionPreference) => {
    if (!['auto', 'reduced', 'full'].includes(nextMotion)) return
    setMotionState(nextMotion)
    paint(theme, density, nextMotion)
    write('motion', nextMotion)
  }, [theme, density])

  const value = useMemo(() => ({ theme, density, motion, setTheme, setDensity, setMotion }), [theme, density, motion, setTheme, setDensity, setMotion])
  return <C.Provider value={value}>{children}</C.Provider>
}
