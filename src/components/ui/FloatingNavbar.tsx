import { BriefcaseBusiness, CodeXml, FolderKanban, Layers, Mail, UserRound, type LucideIcon } from 'lucide-react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, type MouseEvent } from 'react'
import { navigationItems, type IconId, type SectionId } from '../../data/portfolioData'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../utils/cn'

const allSectionIds = navigationItems.map(({ id }) => id)
const icons: Partial<Record<IconId, LucideIcon>> = {
  UserRound,
  Layers,
  CodeXml,
  FolderKanban,
  BriefcaseBusiness,
  Mail,
}
const spring = { type: 'spring', stiffness: 380, damping: 30 } as const

interface FloatingNavbarProps {
  sectionIds?: readonly SectionId[]
}

export default function FloatingNavbar({ sectionIds = allSectionIds }: FloatingNavbarProps) {
  const groupId = useId()
  const navbar = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { activeId, navigateTo } = useActiveSection(sectionIds)
  const singleSection = sectionIds.length === 1

  useEffect(() => {
    let frame: number | undefined

    function keepFocusVisible(event: FocusEvent) {
      if (frame !== undefined) cancelAnimationFrame(frame)
      const target = event.target
      if (!(target instanceof HTMLElement) || target.tabIndex < 0 || navbar.current?.contains(target) || target.closest('dialog:modal')) return

      frame = requestAnimationFrame(() => {
        const bar = navbar.current?.getBoundingClientRect()
        if (!bar || document.activeElement !== target || !target.matches(':focus-visible')) return
        const focus = target.getBoundingClientRect()
        const gap = 8
        if (focus.right <= bar.left - gap || focus.left >= bar.right + gap || focus.bottom <= bar.top - gap || focus.top >= bar.bottom + gap) return
        const nearTop = bar.top < window.innerHeight / 2
        const top = nearTop ? focus.top - bar.bottom - gap : focus.bottom - bar.top + gap
        window.scrollBy({ top, behavior: 'instant' })
      })
    }

    document.addEventListener('focusin', keepFocusVisible)
    return () => {
      document.removeEventListener('focusin', keepFocusVisible)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [])

  function select(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Leave scrolling, fragment focus and browser history to the native link.
    navigateTo(id)
  }

  return (
    <nav
      ref={navbar}
      aria-label="Main navigation"
      data-floating-navbar
      className="fixed inset-x-0 bottom-[calc(0.875rem+env(safe-area-inset-bottom,0px))] z-50 mx-auto w-max max-w-[calc(100%-2*max(0.75rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px)))] rounded-full border border-ink/15 bg-white/95 p-1.5 shadow-[0_6px_20px_-8px_rgb(30_30_30/0.28)] sm:top-[calc(1.25rem+env(safe-area-inset-top,0px))] sm:bottom-auto"
    >
      <LayoutGroup id={groupId}>
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {navigationItems.filter(({ id }) => sectionIds.includes(id)).map(({ id, href, label, icon }) => {
            const active = activeId === id
            const Icon = icons[icon]

            return (
              <li key={id} className="min-w-0">
                <a
                  href={href}
                  aria-label={label}
                  aria-current={active ? 'location' : undefined}
                  onClick={(event) => select(event, id)}
                  className={cn(
                    'relative isolate flex h-11 max-w-full items-center justify-center rounded-full font-sans text-sm leading-none font-semibold whitespace-nowrap focus-visible:z-10 focus-visible:outline-offset-1',
                    singleSection ? 'gap-1.5 px-3.5 sm:px-4' : 'w-11 min-[390px]:w-14 sm:w-auto sm:px-3 lg:px-4',
                    active ? 'text-pill-blue' : 'text-ink hover:bg-paper hover:text-pill-blue',
                  )}
                >
                  {active && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        layoutId={reduceMotion ? undefined : 'activeNavPill'}
                        initial={false}
                        transition={spring}
                        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-pill-bg"
                      />
                      <motion.span
                        aria-hidden="true"
                        layoutId={reduceMotion ? undefined : 'activeNavUnderline'}
                        initial={false}
                        transition={spring}
                        className="pointer-events-none absolute inset-x-0 bottom-1 mx-auto h-[3px] w-[22px] rounded-full bg-pill-blue"
                      />
                    </>
                  )}
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      focusable="false"
                      className={cn('size-5 shrink-0 sm:hidden', singleSection ? '-translate-y-0.5' : active && 'min-[390px]:max-sm:-translate-y-[6px]')}
                      strokeWidth={1.75}
                    />
                  )}
                  <span className={cn(
                    'relative sm:-translate-y-0.5 sm:inline',
                    singleSection ? '-translate-y-0.5' : 'hidden',
                    !singleSection && active && 'min-[390px]:max-sm:absolute min-[390px]:max-sm:bottom-[9px] min-[390px]:max-sm:inline min-[390px]:max-sm:text-[0.625rem]',
                  )}>
                    {label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </LayoutGroup>
    </nav>
  )
}
