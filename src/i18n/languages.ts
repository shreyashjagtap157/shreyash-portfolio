import en from './locales/en.json'

export type Dict = Record<string, string>
export const EN = en as Dict
export const BUILTIN_CODES = ['en', 'hi', 'mr', 'de', 'fr'] as const
export type BuiltinCode = typeof BUILTIN_CODES[number]
export function isBuiltin(code: string): code is BuiltinCode {
  return (BUILTIN_CODES as readonly string[]).includes(code)
}

// Non-English dictionaries are separate Vite chunks and are loaded only when selected.
export async function loadBuiltin(code: string): Promise<Dict> {
  switch (code) {
    case 'en': return EN
    case 'de': return (await import('./locales/de.json')).default as Dict
    case 'fr': return (await import('./locales/fr.json')).default as Dict
    case 'hi': return (await import('./locales/hi.json')).default as Dict
    case 'mr': return (await import('./locales/mr.json')).default as Dict
    default: return EN
  }
}

// Languages offered in the picker. Built-in ones are hand-translated; the rest use on-device browser translation.
const EXTRA = ['ar','bn','bg','ca','cs','da','el','es','et','fa','fi','gu','he','hr','hu','id','it','ja','kn','ko','lt','lv','ml','ms','nl','no','pa','pl','pt','ro','ru','sk','sl','sr','sv','sw','ta','te','th','tr','uk','ur','vi','zh']
export const ALL_CODES = [...BUILTIN_CODES, ...EXTRA]
export const RTL = new Set(['ar', 'he', 'fa', 'ur'])

export function nativeName(code: string): string {
  try { return new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code } catch { return code }
}
export function baseCode(tag: string): string { return tag.toLowerCase().split('-')[0] }
