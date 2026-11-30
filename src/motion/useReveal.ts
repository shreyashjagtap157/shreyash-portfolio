import { useEffect, useRef } from 'react'

/** Marks an element once it scrolls into view. Content stays visible without JavaScript. */
export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) { element.dataset.in = 'true'; return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { element.dataset.in = 'true'; observer.disconnect() }
    }, { threshold, rootMargin: '0px 0px -8% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])
  return ref
}
