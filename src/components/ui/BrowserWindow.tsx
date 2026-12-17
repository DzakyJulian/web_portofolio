import { Ellipsis, LockKeyhole, PanelTop } from 'lucide-react'
import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface BrowserWindowProps extends ComponentPropsWithoutRef<'section'> {
  slug: string
  title?: string
  children: ReactNode
  contentClassName?: string
}

export default function BrowserWindow({
  slug,
  title,
  children,
  className,
  contentClassName,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...sectionProps
}: BrowserWindowProps) {
  const titleId = useId()
  const labelledBy = ariaLabelledBy ?? (title && !ariaLabel ? titleId : undefined)

  return (
    <section
      {...sectionProps}
      aria-label={ariaLabel}
      aria-labelledby={labelledBy}
      className={cn('retro-shadow-lg min-w-0 rounded-[12px] border-2 border-ink bg-white', className)}
    >
      <div
        aria-hidden="true"
        className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 rounded-t-[10px] border-b border-ink bg-paper px-3 py-2.5 sm:grid-cols-[4rem_minmax(0,1fr)_4rem] sm:px-4"
      >
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full border border-ink/45 bg-[#FF5F56]" />
          <span className="size-2.5 rounded-full border border-ink/45 bg-[#FFBD2E]" />
          <span className="size-2.5 rounded-full border border-ink/45 bg-[#27C93F]" />
        </div>
        <div className="mx-auto flex w-full min-w-0 max-w-sm items-center gap-2 rounded-md border border-ink/20 bg-white px-2.5 py-1 font-mono text-[0.6875rem] leading-5 sm:text-xs">
          <LockKeyhole className="size-3 shrink-0 text-pill-blue" />
          <span className="truncate">dzaky.julian/{slug}</span>
        </div>
        <div className="hidden items-center justify-end gap-2.5 text-ink/65 sm:flex">
          <PanelTop className="size-4" />
          <Ellipsis className="size-4" />
        </div>
      </div>
      <div className={cn('min-w-0 p-5 sm:p-8 lg:p-10', contentClassName)}>
        {title ? <h2 id={titleId} className="mb-5 font-display text-3xl">{title}</h2> : null}
        {children}
      </div>
    </section>
  )
}
