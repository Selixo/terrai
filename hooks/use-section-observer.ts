'use client'

import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently active based on scroll position.
 * A section becomes active when its top edge is the closest one
 * that has passed the viewport threshold (default: 30% from top).
 *
 * Also listens to hashchange so clicking anchor links updates state instantly.
 */
export const useSectionObserver = (ids: readonly string[], threshold = 0.3) => {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onHashChange = () => setActiveId(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHashChange)

    let rafId: number

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const thresholdPx = window.innerHeight * threshold

        let activeCandidate = ''
        let closestDist = Infinity

        ids.forEach(id => {
          const el = document.getElementById(id)
          if (!el) return
          const top = el.getBoundingClientRect().top
          if (top <= thresholdPx) {
            const dist = thresholdPx - top
            if (dist < closestDist) {
              closestDist = dist
              activeCandidate = id
            }
          }
        })

        if (activeCandidate) setActiveId(activeCandidate)
      })
    }

    const hasSections = ids.some(id => document.getElementById(id) !== null)
    if (!hasSections) return

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [ids, threshold])

  return activeId
}
