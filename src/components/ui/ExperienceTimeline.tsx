import { BriefcaseBusiness, ChevronDown, Megaphone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { AchievementMetric, Experience, ExperienceAchievement } from '../../data/portfolioData'
import { cn } from '../../utils/cn'

const integer = new Intl.NumberFormat('id-ID')
const decimal = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function formatMetric(metric: AchievementMetric) {
  switch (metric.kind) {
    case 'rating':
      return `${decimal.format(metric.value)}/${decimal.format(metric.scaleMax)}`
    case 'rating-range':
      return `${decimal.format(metric.min)}–${decimal.format(metric.max)}/${decimal.format(metric.scaleMax)}`
    case 'count-range':
      return `${integer.format(metric.min)}–${integer.format(metric.max)}`
    case 'count':
      return metric.unit === 'views' && metric.value >= 1_000_000 && metric.value % 1_000_000 === 0
        ? `${integer.format(metric.value / 1_000_000)} Juta`
        : integer.format(metric.value)
  }
}

interface Highlight {
  achievement: ExperienceAchievement['id']
  caption: string
  color: 'bg-sticky-yellow' | 'bg-sticky-sky' | 'bg-sticky-mint'
}

const highlightByRole: Partial<Record<Experience['id'], readonly Highlight[]>> = {
  'himarpl-ketua-badan-eksekutif': [
    { achievement: 'marutalks-2026', caption: 'Kepuasan MaruTalks 2026', color: 'bg-sticky-yellow' },
    { achievement: 'rpl-goes-to-school-2026', caption: 'Responden siswa RPL Goes to School 2026', color: 'bg-sticky-sky' },
  ],
  'himarpl-wakil-kepala-kominfo': [
    { achievement: 'tayangan-instagram', caption: 'Tayangan tertinggi konten Instagram organisasi', color: 'bg-sticky-sky' },
    { achievement: 'kepemimpinan-anggota', caption: 'Anggota tim per kepanitiaan', color: 'bg-sticky-mint' },
  ],
}

function MetricDetails({ metrics }: Pick<ExperienceAchievement, 'metrics'>) {
  if (!metrics?.length) return null

  return (
    <dl className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs leading-relaxed text-ink/80">
      {metrics.map((metric) => (
        <div key={metric.label} className="inline-flex flex-wrap items-baseline gap-x-1">
          <dt>{metric.label}:</dt>
          <dd className="font-mono font-semibold">{formatMetric(metric)}</dd>
        </div>
      ))}
    </dl>
  )
}

function ExperienceCard({ item, emphasized }: { item: Experience; emphasized: boolean }) {
  const [responsibility, ...achievements] = item.achievements
  const Icon = emphasized ? BriefcaseBusiness : Megaphone
  const highlights = (highlightByRole[item.id] ?? []).flatMap((highlight) => {
    const metric = item.achievements.find(({ id }) => id === highlight.achievement)?.metrics?.[0]
    return metric ? [{ ...highlight, metric }] : []
  })

  return (
    <article lang="id" className={cn('retro-shadow min-w-0 border border-ink bg-white', emphasized && 'border-2')}>
      <div className={cn('flex items-center justify-between border-b border-ink px-4 py-2.5 sm:px-5', emphasized ? 'bg-sticky-sky' : 'bg-sticky-mint')}>
        <span className="font-mono text-xs font-semibold tracking-wide">{item.period}</span>
        <Icon aria-hidden="true" className="pointer-events-none size-5 shrink-0" strokeWidth={1.7} />
      </div>
      <div className="px-4 pt-4 pb-5 sm:px-5 sm:pt-5">
        <h4 className="text-lg leading-snug font-extrabold sm:text-xl">{item.position}</h4>
        <p className="mt-1 font-mono text-xs font-semibold tracking-wide text-pill-blue">{item.organization}</p>

        {responsibility && (
          <div className="mt-3 text-sm leading-relaxed">
            <p>{responsibility.description}</p>
            <MetricDetails metrics={responsibility.metrics} />
          </div>
        )}

        {highlights.length > 0 && (
          <dl className="mt-4 grid gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
            {highlights.map(({ achievement, caption, color, metric }) => (
              <div key={achievement} className={cn('retro-shadow-sm flex min-w-0 flex-col-reverse justify-end gap-1 border border-ink px-2.5 py-2.5 sm:px-3', color)}>
                <dt className="text-xs leading-snug font-medium">{caption}</dt>
                <dd className="font-display text-[clamp(1.25rem,4.4vw,1.875rem)] leading-none">{formatMetric(metric)}</dd>
              </div>
            ))}
          </dl>
        )}

        {achievements.length > 0 && (
          <details className="group mt-4 border-t border-dashed border-ink/25">
            <summary className="flex min-h-11 w-fit max-w-full cursor-pointer list-none items-center gap-2 rounded-sm pr-2 text-sm font-bold text-pill-blue hover:underline hover:underline-offset-4 [&::-webkit-details-marker]:hidden">
              <ChevronDown aria-hidden="true" className="pointer-events-none size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
              Rincian capaian
            </summary>
            <ul className="list-disc space-y-3 pt-1 pb-1 pl-5 text-sm leading-relaxed marker:text-pill-blue">
              {achievements.map((achievement) => (
                <li key={achievement.id}>
                  {achievement.description}
                  <MetricDetails metrics={achievement.metrics} />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  )
}

export default function ExperienceTimeline({ items }: { items: readonly Experience[] }) {
  const reduceMotion = useReducedMotion()

  return (
    <ol role="list" className="relative min-w-0 space-y-5 pl-5 before:pointer-events-none before:absolute before:inset-y-4 before:left-1.5 before:w-px before:bg-pill-blue/60 sm:space-y-6 sm:pl-7 sm:before:left-2">
      {items.map((item, index) => (
        <motion.li
          key={item.id}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.28, delay: index * 0.06 }}
          className="relative"
        >
          <span aria-hidden="true" className={cn('pointer-events-none absolute top-3.5 -left-5 size-3.5 rounded-full border-2 border-pill-blue sm:-left-7 sm:size-4', index === 0 ? 'bg-pill-blue' : 'bg-white')} />
          <ExperienceCard item={item} emphasized={index === 0} />
        </motion.li>
      ))}
    </ol>
  )
}
