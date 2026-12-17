import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  number: number
  children: ReactNode
  aside?: ReactNode
}

export default function SectionHeading({ id, number, children, aside }: SectionHeadingProps) {
  return (
    <header className="mb-7 flex items-end justify-between gap-5 border-b border-ink pb-4 sm:mb-9 sm:pb-5">
      <div className="min-w-0">
        <p aria-hidden="true" className="mb-2 font-mono text-xs font-semibold tracking-[0.18em] text-pill-blue">
          {String(number).padStart(2, '0')} <span className="tracking-normal">//</span>
        </p>
        <h2 id={id} className="font-display text-[clamp(2rem,5.1vw,3.375rem)] leading-[1.06] uppercase">
          {children}
        </h2>
      </div>
      {aside}
    </header>
  )
}
