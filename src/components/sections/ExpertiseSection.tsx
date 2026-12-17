import { CodeXml, GitBranch, Globe, Layers, Monitor, Workflow, type LucideIcon } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { competencies, type Competency } from '../../data/portfolioData'
import { cn } from '../../utils/cn'
import BrowserWindow from '../ui/BrowserWindow'
import { pastelBackgrounds } from '../ui/pastelColors'
import SectionHeading from '../ui/SectionHeading'

const icons: Partial<Record<Competency['id'], LucideIcon>> = {
  'full-stack-web-development': CodeXml,
  'desktop-application-development': Monitor,
  'system-architecture': Layers,
  'business-process-analysis': Workflow,
  'data-geospatial-analytics': Globe,
  'software-engineering': GitBranch,
}

const spring = { type: 'spring', stiffness: 340, damping: 25 } as const
const cardMotion: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { opacity: { duration: 0.25, delay: index * 0.075 }, y: { ...spring, delay: index * 0.075 } },
  }),
}

export default function ExpertiseSection() {
  const reduceMotion = useReducedMotion()

  return (
    <BrowserWindow id="expertise" slug="expertise" aria-labelledby="expertise-heading" tabIndex={-1} contentClassName="p-5 sm:p-8 lg:p-11">
      <SectionHeading id="expertise-heading" number={2}>Core Competencies &amp; Expertise</SectionHeading>

      <ul role="list" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {competencies.map(({ id, title, description, accent }, index) => {
          const Icon = icons[id] ?? CodeXml

          return (
            <motion.li
              key={id}
              custom={index}
              variants={reduceMotion ? undefined : cardMotion}
              initial={reduceMotion ? false : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: index % 2 === 0 ? -0.45 : 0.45 }}
              transition={spring}
              className="retro-shadow min-w-0 border-2 border-ink bg-white motion-safe:transition-shadow motion-safe:duration-150 motion-safe:hover:[box-shadow:var(--shadow-retro-lg)]"
            >
              <div aria-hidden="true" className={cn('flex items-center justify-between border-b border-ink px-4 py-2.5 lg:px-5', pastelBackgrounds[accent])}>
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                <span className="font-mono text-xs font-semibold tracking-wider">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="px-4 pt-4 pb-5 lg:px-5 lg:pb-6">
                <h3 className="text-base leading-snug font-extrabold lg:text-lg">{title}</h3>
                <p lang="id" className="mt-2.5 text-sm leading-relaxed text-ink/90">{description}</p>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </BrowserWindow>
  )
}
