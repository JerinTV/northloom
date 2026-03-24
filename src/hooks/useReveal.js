import { useEffect } from 'react'

export function useReveal(key = '') {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) return

    const elements = Array.from(document.querySelectorAll('[data-reveal]')).filter(
      (el) => !el.classList.contains('is-revealed'),
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    )

    for (const el of elements) observer.observe(el)

    const fallback = window.setTimeout(() => {
      for (const el of elements) {
        if (el.classList.contains('is-revealed')) continue
        const rect = el.getBoundingClientRect()
        const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
        if (inView) el.classList.add('is-revealed')
      }
    }, 350)

    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [key])
}
