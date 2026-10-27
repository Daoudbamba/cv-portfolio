import { useEffect, useRef, useState } from 'react'

// Unlike useReveal, this keeps tracking visibility so looping animations can pause off screen.
export function useInView(rootMargin = '100px 0px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, inView]
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// Moves the radial highlight of `.spotlight` cards under the pointer (mouse / pen only).
export function trackSpotlight(e) {
  if (e.pointerType === 'touch') return
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}
