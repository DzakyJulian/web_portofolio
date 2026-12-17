import type { ProjectCategoryId } from '../../data/portfolioData'
import { cn } from '../../utils/cn'

export type ProjectFilterValue = 'all' | ProjectCategoryId

export interface ProjectFilterOption {
  id: ProjectFilterValue
  label: string
  count: number
}

interface ProjectFilterProps {
  options: readonly ProjectFilterOption[]
  value: ProjectFilterValue
  resultCount: number
  onChange: (value: ProjectFilterValue) => void
}

export default function ProjectFilter({ options, value, resultCount, onChange }: ProjectFilterProps) {
  return (
    <div className="mb-6 sm:mb-7">
      <div role="group" aria-label="Filter projects by category" className="grid grid-cols-2 gap-x-2.5 gap-y-2 sm:flex sm:flex-wrap">
        {options.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={cn(
              'inline-flex min-h-11 max-w-full cursor-pointer items-center justify-between gap-1.5 rounded-sm border border-ink px-2.5 py-1.5 text-left text-[0.8125rem] leading-snug font-bold sm:px-3 sm:text-sm',
              value === id ? 'retro-shadow-sm bg-pill-blue text-white' : 'bg-white text-ink hover:bg-pill-bg',
            )}
          >
            {label} <span className="shrink-0 font-mono text-[0.6875rem]">({count})</span>
          </button>
        ))}
      </div>
      <p lang="id" aria-live="polite" aria-atomic="true" className="mt-3 font-mono text-xs text-ink/80">{resultCount} proyek ditampilkan</p>
    </div>
  )
}
