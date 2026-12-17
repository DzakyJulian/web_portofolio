import { useCallback, useEffect, useRef, useState } from 'react'

const positionTolerance = 2
const boundaryBuffer = 8
const scrollQuietPeriod = 160
const scrollingKeys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])

interface NavigationIntent<Id> {
  id: Id
  lastY: number
  lastMovement: number
  arrived: boolean
}

function readHash<Id extends string>(ids: readonly Id[]) {
  try {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    return ids.find((id) => id === hash)
  } catch {
    return undefined
  }
}

function scrollOffset(element: HTMLElement, property: 'scrollPaddingTop' | 'scrollMarginTop') {
  return Number.parseFloat(getComputedStyle(element)[property]) || 0
}

/** Keeps a native fragment navigation selected until arrival, interruption, or scroll settling. */
export function useActiveSection<Id extends string>(sectionIds: readonly Id[]) {
  const [activeId, setActiveId] = useState<Id | undefined>(() => readHash(sectionIds) ?? sectionIds[0])
  const currentId = useRef(activeId)
  const intent = useRef<NavigationIntent<Id> | null>(null)
  const schedule = useRef<(() => void) | null>(null)

  const commit = useCallback((id: Id | undefined) => {
    if (currentId.current === id) return
    currentId.current = id
    setActiveId(id)
  }, [])

  const navigateTo = useCallback((id: Id) => {
    if (!document.getElementById(id)) return
    intent.current = { id, lastY: window.scrollY, lastMovement: performance.now(), arrived: false }
    commit(id)
    schedule.current?.()
  }, [commit])

  useEffect(() => {
    const root = document.documentElement
    let frame: number | null = null
    let initialHash = readHash(sectionIds)
    let targets = new Map<Id, HTMLElement>()

    function queue() {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    function update(now: number) {
      frame = null
      if (!targets.size) return

      const topClearance = scrollOffset(root, 'scrollPaddingTop')
      if (initialHash) {
        const initialTarget = targets.get(initialHash)
        if (initialTarget) {
          const id = initialHash
          initialHash = undefined
          // A fragment may have been resolved before a lazy-loaded page mounts.
          if (!intent.current && window.scrollY <= positionTolerance) {
            navigateTo(id)
            if (initialTarget.getBoundingClientRect().top > topClearance + positionTolerance) {
              initialTarget.scrollIntoView({ block: 'start', behavior: 'instant' })
            }
          }
        }
      }

      const scrollY = window.scrollY
      const viewportHeight = root.clientHeight
      const maxScroll = Math.max(0, root.scrollHeight - viewportHeight)
      const pending = intent.current
      if (pending) {
        const target = targets.get(pending.id)
        if (target && pending.arrived && Math.abs(scrollY - pending.lastY) <= positionTolerance) return
        if (target && !pending.arrived) {
          const offset = topClearance + scrollOffset(target, 'scrollMarginTop')
          const destination = Math.min(maxScroll, Math.max(0, scrollY + target.getBoundingClientRect().top - offset))
          if (Math.abs(destination - scrollY) <= positionTolerance) {
            pending.arrived = true
            pending.lastY = scrollY
            return
          }
          if (Math.abs(scrollY - pending.lastY) > 0.5) {
            pending.lastY = scrollY
            pending.lastMovement = now
          }
          if (now - pending.lastMovement < scrollQuietPeriod) {
            queue()
            return
          }
        }
        intent.current = null
      }

      // Use section starts instead of intersection ratios, with hysteresis at crossings.
      const ordered = [...targets].map(([id, node]) => ({ id, top: node.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top)
      if (scrollY <= positionTolerance) {
        commit(ordered[0]?.id)
        return
      }
      if (maxScroll - scrollY <= positionTolerance) {
        commit(ordered.at(-1)?.id)
        return
      }

      const line = Math.max(viewportHeight * 0.4, topClearance + boundaryBuffer)
      const activeIndex = ordered.findIndex(({ id }) => id === currentId.current)
      let next = ordered[0]?.id
      ordered.forEach(({ id, top }, index) => {
        const threshold = index === activeIndex ? line + boundaryBuffer : line - boundaryBuffer
        if (top <= threshold) next = id
      })
      commit(next)
    }

    const resize = new ResizeObserver(queue)
    resize.observe(document.body)

    function refreshTargets() {
      const next = new Map<Id, HTMLElement>()
      for (const id of sectionIds) {
        const node = document.getElementById(id)
        if (node) next.set(id, node)
        if (node && node !== targets.get(id)) resize.observe(node)
      }
      for (const [id, node] of targets) {
        if (next.get(id) !== node) resize.unobserve(node)
      }
      targets = next
      queue()
    }

    function onHashChange() {
      initialHash = undefined
      const id = readHash(sectionIds)
      if (id && intent.current?.id !== id) navigateTo(id)
      if (!id) intent.current = null
      queue()
    }

    function interrupt() {
      initialHash = undefined
      if (!intent.current) return
      if (!intent.current.arrived) {
        window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      }
      intent.current = null
      queue()
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !scrollingKeys.has(event.key)) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, button, [contenteditable]:not([contenteditable="false"])')) return
      interrupt()
    }

    // Late mounts and layout changes (including fonts and images) must refresh the geometry.
    const mutations = new MutationObserver(refreshTargets)
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['id'] })
    refreshTargets()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchmove', interrupt, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    schedule.current = queue

    return () => {
      schedule.current = null
      mutations.disconnect()
      resize.disconnect()
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchmove', interrupt)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [commit, navigateTo, sectionIds])

  return { activeId, navigateTo }
}
