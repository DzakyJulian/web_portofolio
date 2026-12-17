import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export type StampVariant = 'green' | 'red' | 'blue' | 'yellow'

export interface StampBadgeProps {
  children: ReactNode
  variant?: StampVariant
  rotate?: number
  className?: string
  animated?: boolean
}

const variants: Record<StampVariant, string> = {
  green: 'bg-sticky-mint/55 text-green-950',
  red: 'bg-sticky-pink/55 text-red-950',
  blue: 'bg-pill-bg text-pill-blue',
  yellow: 'bg-sticky-yellow/65 text-ink',
}

export default function StampBadge({
  children,
  variant = 'blue',
  rotate = -3,
  className,
  animated = true,
}: StampBadgeProps) {
  const reduceMotion = useReducedMotion()
  const shouldAnimate = animated && !reduceMotion

  return (
    <motion.span
      className={cn(
        'relative inline-flex max-w-full items-center justify-center border-[3px] border-double border-current px-3 py-1.5 text-center font-mono text-xs leading-snug font-bold tracking-widest uppercase',
        variants[variant],
        className,
      )}
      style={{ rotate }}
      initial={shouldAnimate ? { scale: 1.25, opacity: 0, rotate: rotate - 4 } : false}
      whileInView={shouldAnimate ? { scale: 1, opacity: 1, rotate } : undefined}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(currentColor_0.5px,transparent_0.5px)] [background-size:4px_3px]"
      />
      <span className="relative min-w-0">{children}</span>
    </motion.span>
  )
}
