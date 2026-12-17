import { ArrowUpRight, GitBranch, LockKeyhole } from 'lucide-react'
import { motion, useIsPresent, useReducedMotion } from 'motion/react'
import type { Project } from '../../data/portfolioData'
import ProjectPreview from './ProjectPreview'
import TechnologyTags from './TechnologyTag'

interface ProjectLinksProps {
  project: Project
  withHeading?: boolean
}

const linkClass = 'inline-flex min-h-11 items-center gap-1.5 rounded-sm px-1 text-sm font-semibold text-pill-blue hover:underline hover:underline-offset-4'

export function ProjectLinks({ project, withHeading = false }: ProjectLinksProps) {
  const repository = project.repositoryVisibility === 'public' ? project.repositoryUrl : null
  if (!repository && !project.liveUrl) return null

  return (
    <div>
      {withHeading && <h3 className="mb-1 text-lg font-extrabold">External Links</h3>}
      <div className="flex flex-wrap gap-x-3">
        {repository && (
          <a href={repository} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GitBranch className="size-4" aria-hidden="true" /> GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <ArrowUpRight className="size-4" aria-hidden="true" /> Live Demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  )
}

export function PrivateRepositoryBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 border border-ink/30 bg-paper px-2 py-1 font-mono text-[0.6875rem] leading-tight">
      <LockKeyhole className="size-3.5 shrink-0" aria-hidden="true" />
      Private Repository
    </span>
  )
}

interface ProjectCardProps {
  project: Project
  categoryLabel: string
  number: string
  onOpen: (opener: HTMLButtonElement) => void
}

export default function ProjectCard({ project, categoryLabel, number, onOpen }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const present = useIsPresent()

  return (
    <motion.article
      inert={!present}
      whileHover={reduceMotion || !present ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 340, damping: 27 }}
      className="retro-shadow group/project flex h-full min-w-0 flex-col border-2 border-ink bg-white p-3 pt-4 motion-safe:transition-shadow motion-safe:duration-150 motion-safe:hover:[box-shadow:var(--shadow-retro-lg)] sm:p-4 sm:pt-5"
    >
      <ProjectPreview project={project} number={number} taped />
      <div className="flex grow flex-col px-0.5 pt-4 sm:px-1">
        <p className="font-mono text-[0.6875rem] font-semibold tracking-wider text-pill-blue uppercase">{categoryLabel}</p>
        <h3 className="mt-1 font-display text-[clamp(1.8rem,4vw,2.25rem)] leading-tight">{project.title}</h3>
        <p className="mt-1 text-sm leading-snug font-bold text-ink/85">{project.subtitle}</p>
        <p lang="id" className="mt-3 mb-4 text-sm leading-relaxed">{project.description}</p>
        <TechnologyTags technologies={project.technologies} />
        <div className="mt-auto pt-5">
          <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/20 pt-3">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View Case Study: ${project.title}`}
              onClick={(event) => onOpen(event.currentTarget)}
              className="retro-shadow-sm group/action inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-ink bg-pill-blue px-3 text-sm font-bold text-white hover:bg-pill-blue/90 active:shadow-none"
            >
              View Case Study
              <ArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover/action:translate-x-0.5 motion-safe:group-hover/action:-translate-y-0.5" />
            </button>
            {project.repositoryVisibility === 'private' && <PrivateRepositoryBadge />}
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  )
}
