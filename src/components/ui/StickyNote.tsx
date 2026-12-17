import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'
import WashiTape, { type TapePosition } from './WashiTape'
import { pastelBackgrounds, type PastelColor } from './pastelColors'

export interface StickyNoteProps {
  children: ReactNode
  color?: PastelColor
  rotate?: number
  showTape?: boolean
  tapeColor?: PastelColor
  tapePosition?: TapePosition
  className?: string
  /** Enables a decorative hover lift without adding button semantics. */
  interactive?: boolean
}

export default function StickyNote({
  children,
  color = 'yellow',
  rotate = -1,
  showTape = false,
  tapeColor = 'sky',
  tapePosition = 'top-center',
  className,
  interactive = false,
}: StickyNoteProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={cn(
        'retro-shadow-sm relative min-w-0 border border-ink px-5 pt-5 pb-6',
        'bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_23px,rgb(30_30_30/0.07)_24px)]',
        pastelBackgrounds[color],
        showTape && 'pt-9',
        className,
      )}
      style={{ rotate }}
      whileHover={interactive && !reduceMotion ? { y: -3, rotate: rotate * 0.35 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {showTape && <WashiTape color={tapeColor} position={tapePosition} rotate={tapePosition === 'top-right' ? 5 : -6} />}
      {children}
    </motion.div>
  )
}
