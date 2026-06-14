import type { ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface RevealProps {
  children: ReactNode
  /** Verzögerung in ms, um Elemente nacheinander einzublenden */
  delay?: number
  className?: string
  /** HTML-Tag, das gerendert werden soll (Standard: div) */
  as?: 'div' | 'li' | 'section' | 'article'
}

/**
 * Wrapper, der seinen Inhalt beim Scrollen sanft einblendet
 * (Fade + leichter Slide-up). Baut auf useScrollReveal auf.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
