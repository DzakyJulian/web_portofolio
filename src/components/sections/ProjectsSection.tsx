import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { projectCategories, projects, type Project } from '../../data/portfolioData'
import { cn } from '../../utils/cn'
import BrowserWindow from '../ui/BrowserWindow'
import ProjectCard from '../ui/ProjectCard'
import ProjectFilter, { type ProjectFilterOption, type ProjectFilterValue } from '../ui/ProjectFilter'
import ProjectModal from '../ui/ProjectModal'
import SectionHeading from '../ui/SectionHeading'
import StampBadge from '../ui/StampBadge'

const formatNumber = (value: number) => String(value).padStart(2, '0')
const categoryLabels = new Map(projectCategories.map(({ id, label }) => [id, label]))
const featuredProjects = projects.flatMap((project, index) => project.featured ? [{
  project,
  number: `${formatNumber(index + 1)} / ${formatNumber(projects.length)}`,
  categoryLabel: categoryLabels.get(project.category) ?? project.category,
}] : [])

const options: readonly ProjectFilterOption[] = [
  { id: 'all', label: 'All', count: featuredProjects.length },
  ...projectCategories.map(({ id, label }) => ({
    id,
    label,
    count: featuredProjects.filter(({ project }) => project.category === id).length,
  })),
]

interface ProjectSelection {
  project: Project
  categoryLabel: string
  number: string
  opener: HTMLButtonElement
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilterValue>('all')
  const [selection, setSelection] = useState<ProjectSelection | null>(null)
  const reduceMotion = useReducedMotion()
  const visibleProjects = filter === 'all' ? featuredProjects : featuredProjects.filter(({ project }) => project.category === filter)

  return (
    <BrowserWindow id="projects" slug="projects" aria-labelledby="projects-heading" tabIndex={-1} contentClassName="p-5 sm:p-8 lg:p-11">
      <SectionHeading
        id="projects-heading"
        number={4}
        aside={<StampBadge variant="blue" rotate={-3} animated={false} className="mb-1 hidden shrink-0 md:inline-flex">Selected Works</StampBadge>}
      >
        Featured Works &amp; Case Studies
      </SectionHeading>

      <p lang="id" className="-mt-2 mb-4 max-w-[65ch] text-sm leading-relaxed sm:mb-5">
        Pilih kategori untuk menjelajahi proyek, lalu buka studi kasus untuk melihat cakupan aplikasi dan kontribusi saya.
      </p>
      <ProjectFilter options={options} value={filter} resultCount={visibleProjects.length} onChange={setFilter} />

      <ul role="list" aria-label="Featured projects" className="relative grid gap-6 md:grid-cols-2 lg:gap-8">
        <AnimatePresence initial={false} mode="popLayout">
          {visibleProjects.map((entry, index) => (
            <motion.li
              key={entry.project.id}
              layout={reduceMotion ? false : 'position'}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, transition: { duration: 0.13 } }}
              transition={reduceMotion ? { duration: 0 } : { layout: { type: 'spring', stiffness: 380, damping: 36 }, duration: 0.2 }}
              className={cn(
                'min-w-0',
                visibleProjects.length % 2 === 1 && index === visibleProjects.length - 1 &&
                  'md:col-span-2 md:w-[calc((100%-1.5rem)/2)] md:justify-self-center lg:w-[calc((100%-2rem)/2)]',
              )}
            >
              <ProjectCard {...entry} onOpen={(opener) => setSelection({ ...entry, opener })} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {selection && <ProjectModal {...selection} onDismiss={() => setSelection((current) => current === selection ? null : current)} />}
    </BrowserWindow>
  )
}
