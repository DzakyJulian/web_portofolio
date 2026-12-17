import { GraduationCap, School } from 'lucide-react'
import type { Education } from '../../data/portfolioData'
import { cn } from '../../utils/cn'

const decimal = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function EducationCard({ item, number }: { item: Education; number: string }) {
  const Icon = item.degree ? GraduationCap : School

  return (
    <article lang="id" className="retro-shadow min-w-0 border border-ink bg-white">
      <div aria-hidden="true" className={cn('flex items-center justify-between border-b border-ink px-4 py-2.5 sm:px-5', item.degree ? 'bg-sticky-sky' : 'bg-sticky-mint')}>
        <span className="font-mono text-[0.6875rem] font-semibold tracking-widest uppercase">Academic Record / {number}</span>
        <Icon className="pointer-events-none size-5" strokeWidth={1.7} />
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div>
          <p className="mb-1.5 font-mono text-xs font-semibold text-pill-blue">{item.period}</p>
          <h4 className="text-lg leading-snug font-extrabold sm:text-xl">{item.institution}</h4>
          {item.degree && <p className="mt-1.5 text-sm font-semibold">{item.degree}</p>}
          {item.major && <p className="mt-1.5 text-sm"><span className="font-semibold">Jurusan:</span> {item.major}</p>}
        </div>

        {item.gpa && (
          <dl className="flex w-fit max-w-full flex-wrap items-center gap-x-4 gap-y-2 border border-ink bg-sticky-yellow/75 px-3 py-2.5">
            <div>
              <dt className="mb-1 font-mono text-xs font-semibold">IPK</dt>
              <dd className="font-display text-[1.75rem] leading-none sm:text-[2rem]">
                {decimal.format(item.gpa.value)} <span className="text-ink/70">/ {decimal.format(item.gpa.max)}</span>
              </dd>
            </div>
            <div className="border-l border-ink/40 pl-3 font-mono text-xs">
              <dt>Semester</dt>
              <dd className="mt-0.5 font-semibold">{item.gpa.semester}</dd>
            </div>
          </dl>
        )}

        {item.relevantCoursework.length > 0 && (
          <div className="border-t border-dashed border-ink/25 pt-3">
            <p className="mb-2 text-sm font-bold">Mata kuliah relevan</p>
            <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed marker:text-pill-blue">
              {item.relevantCoursework.map((course) => <li key={course}>{course}</li>)}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}
