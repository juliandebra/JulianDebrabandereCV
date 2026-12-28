import { useCallback, useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

export function useActiveSection(sectionRefs) {
  const [active, setActive] = useState('profile')

  useEffect(() => {
    const entriesMap = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-section')
          if (id) entriesMap.set(id, entry.intersectionRatio)
        })

        let bestId = null
        let bestRatio = 0
        entriesMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        })
        if (bestId) setActive(bestId)
      },
      {
        threshold: [0, 0.2, 0.4, 0.6],
        rootMargin: '-18% 0px -45% 0px',
      }
    )

    sectionRefs.forEach((r) => {
      if (r.current) observer.observe(r.current)
    })

    return () => observer.disconnect()
  }, [sectionRefs])

  return active
}

export function useMagnetic(strength = 0.22) {
  const ref = useRef(null)
  const rafRef = useRef(null)

  const onMouseMove = useCallback(
    (e) => {
      if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
        return
      }
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
      })
    },
    [strength]
  )

  const onMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const el = ref.current
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0)'
    }
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}

export function useInteractiveFrame(maxTilt = 3.5) {
  const ref = useRef(null)
  const rafRef = useRef(null)

  const onMouseMove = useCallback(
    (e) => {
      if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
        return
      }
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (0.5 - py) * maxTilt * 2
      const ry = (px - 0.5) * maxTilt * 2

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
        el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
      })
    },
    [maxTilt]
  )

  const onMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
