import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../../data/portfolioData'
import { PrivateRepositoryBadge, ProjectLinks } from './ProjectCard'
import ProjectPreview from './ProjectPreview'
import StickyNote from './StickyNote'
import TechnologyTags from './TechnologyTag'

const dialogMotion = {
  opening: { opacity: 0, scale: 0.97, y: 10 },
  open: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.22 } },
  closing: { opacity: 0, transition: { duration: 0.18 } },
}

interface ProjectModalProps {
  project: Project
  categoryLabel: string
  number: string
  opener: HTMLButtonElement
  onDismiss: () => void
}

export default function ProjectModal({ project, categoryLabel, number, opener, onDismiss }: ProjectModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const startedOnBackdrop = useRef(false)
  const [closing, setClosing] = useState(false)
  const reduceMotion = useReducedMotion()
  const { overview, problem, solution, personalContribution, highlights, technologies } = project.caseStudy

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const position = { left: window.scrollX, top: window.scrollY }

    dialog.showModal()
    dialog.scrollTop = 0
    closeButton.current?.focus({ preventScroll: true })

    return () => {
      dialog.close()
      if (opener.isConnected) opener.focus({ preventScroll: true })
      window.scrollTo({ ...position, behavior: 'instant' })
    }
  }, [opener])

  function requestClose() {
    if (closing) return
    if (reduceMotion) onDismiss()
    else setClosing(true)
  }

  function cameFromBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return false
    const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect()
    return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom
  }

  function keepTabInDialog(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (!first || !last) return
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const narrative = [
    { title: 'Project Overview', text: overview },
    { title: 'Problem Statement', text: problem },
    { title: 'Solution', text: solution },
  ]

  return createPortal(
    <motion.dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      data-closing={closing || undefined}
      variants={reduceMotion ? undefined : dialogMotion}
      initial={reduceMotion ? false : 'opening'}
      animate={reduceMotion ? undefined : closing ? 'closing' : 'open'}
      onAnimationComplete={(definition) => {
        if (definition === 'closing') onDismiss()
      }}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onPointerDown={(event) => { startedOnBackdrop.current = cameFromBackdrop(event) }}
      onClick={(event) => {
        if (startedOnBackdrop.current && cameFromBackdrop(event)) requestClose()
        startedOnBackdrop.current = false
      }}
      onKeyDown={keepTabInDialog}
      className="case-study-dialog retro-shadow-lg fixed inset-0 m-auto max-h-[min(89dvh,calc(100dvh-max(0.75rem,env(safe-area-inset-top,0px))-max(0.75rem,env(safe-area-inset-bottom,0px))))] w-[calc(100%-2*max(0.75rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px)))] max-w-[54rem] overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl border-2 border-ink bg-white text-ink"
    >
      <header className="sticky top-0 z-20 flex flex-wrap items-start justify-between gap-2 border-b border-ink bg-paper px-4 py-3 sm:flex-nowrap sm:gap-4 sm:px-7 sm:py-4">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[0.6875rem] font-semibold leading-snug tracking-wide text-pill-blue uppercase">{number} · {categoryLabel}</p>
          <h2 id={titleId} className="mt-1 font-display text-[clamp(1.65rem,5vw,2.5rem)] leading-tight">{project.title}</h2>
        </div>
        <button
          ref={closeButton}
          type="button"
          aria-label="Close case study"
          onClick={requestClose}
          className="retro-shadow-sm inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm border border-ink bg-white text-ink hover:bg-pill-bg"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>

      <div className="space-y-6 px-4 py-5 sm:space-y-7 sm:px-7 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold sm:text-base">{project.subtitle}</p>
          {project.repositoryVisibility === 'private' && <PrivateRepositoryBadge />}
        </div>
        <div className="mx-auto w-full max-w-[43rem]">
          <ProjectPreview key={project.image} project={project} number={number} eager />
        </div>

        <div className="space-y-5 border-t border-ink/25 pt-5">
          {narrative.map(({ title, text }) => text && (
            <section key={title}>
              <h3 className="mb-1 text-lg font-extrabold">{title}</h3>
              <p lang="id" className="max-w-[72ch] text-sm leading-relaxed sm:text-base">{text}</p>
            </section>
          ))}
        </div>

        {personalContribution && (
          <StickyNote color="yellow" tapeColor="mint" tapePosition="top-right" showTape rotate={0} className="mt-8 px-4 sm:px-5">
            <h3 className="mb-1.5 text-lg font-extrabold">My Contribution</h3>
            <p lang="id" className="max-w-[69ch] text-sm leading-relaxed sm:text-base">{personalContribution}</p>
          </StickyNote>
        )}

        {highlights.length > 0 && (
          <section>
            <h3 className="mb-2 text-lg font-extrabold">Key Features</h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed sm:grid sm:grid-cols-2 sm:gap-x-6">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </section>
        )}

        {technologies.length > 0 && (
          <section>
            <h3 className="mb-2.5 text-lg font-extrabold">Technology Stack</h3>
            <TechnologyTags technologies={technologies} />
          </section>
        )}
        <ProjectLinks project={project} withHeading />
      </div>
    </motion.dialog>,
    document.body,
  )
}
