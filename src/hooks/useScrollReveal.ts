import { useEffect, useRef, useState } from 'react'

/**
 * Leichter Scroll-Reveal-Hook auf Basis des IntersectionObserver.
 * Gibt eine Ref und ein `isVisible`-Flag zurück, sobald das Element
 * in den Viewport scrollt – ganz ohne schwere Animations-Library.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit,
) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Nutzer mit "prefers-reduced-motion" sehen den Inhalt sofort.
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target) // nur einmal animieren
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px', ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return { ref, isVisible }
}
