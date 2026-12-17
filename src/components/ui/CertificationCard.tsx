import { ArrowUpRight, BookOpen, ClipboardList, FileBadge, Trophy } from 'lucide-react'
import type { Certification, HttpsUrl } from '../../data/portfolioData'
import { cn } from '../../utils/cn'

const styles = {
  test: { label: 'Test', icon: ClipboardList, color: 'bg-pill-bg' },
  award: { label: 'Organizational Award', icon: Trophy, color: 'bg-sticky-yellow' },
  certification: { label: 'Certification', icon: FileBadge, color: 'bg-sticky-sky' },
  program: { label: 'Program', icon: BookOpen, color: 'bg-sticky-mint' },
} satisfies Record<Certification['type'], { label: string; icon: typeof FileBadge; color: string }>

function validCredentialUrl(value: HttpsUrl | null) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}

export default function CertificationCard({ item }: { item: Certification }) {
  const { label, icon: Icon, color } = styles[item.type]
  const href = validCredentialUrl(item.credentialUrl)

  return (
    <article className="flex h-full min-w-0 gap-3 border border-ink bg-white p-3.5 sm:gap-3.5 sm:p-4">
      <div aria-hidden="true" className={cn('pointer-events-none grid size-9 shrink-0 place-items-center border border-ink sm:size-10', color)}>
        <Icon className="size-4.5" strokeWidth={1.7} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="mb-1 flex flex-wrap gap-x-2 gap-y-0.5 font-mono text-[0.625rem] font-semibold tracking-wide text-pill-blue uppercase sm:text-[0.6875rem]">
          <span>{label}</span>
          {item.year !== null && <span><span aria-hidden="true">/ </span>{item.year}</span>}
        </p>
        <h4 className="text-sm leading-snug font-extrabold sm:text-[0.9375rem]">{item.title}</h4>
        {(item.issuer || item.score !== null) && (
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs leading-relaxed text-ink/85">
            {item.issuer && <p>{item.issuer}</p>}
            {item.score !== null && <p lang="id" className="bg-paper px-1.5 font-mono font-semibold">Skor {item.score}</p>}
          </div>
        )}
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-pill-blue underline underline-offset-4">
            View Credential <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  )
}
