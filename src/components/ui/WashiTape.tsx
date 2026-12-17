import { cn } from '../../utils/cn'
import { pastelBackgrounds, type PastelColor } from './pastelColors'

export type TapePosition = 'top-center' | 'top-left' | 'top-right'

export interface WashiTapeProps {
  color?: PastelColor
  position?: TapePosition
  rotate?: number
  className?: string
}

const positions: Record<TapePosition, string> = {
  'top-center': 'left-1/2 -translate-x-1/2',
  'top-left': 'left-2 sm:left-3',
  'top-right': 'right-2 sm:right-3',
}

export default function WashiTape({
  color = 'yellow',
  position = 'top-center',
  rotate = -6,
  className,
}: WashiTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -top-2.5 z-10 h-6 w-24 max-w-[70%] opacity-[0.86]',
        'bg-[repeating-linear-gradient(102deg,transparent_0px,transparent_3px,rgb(30_30_30/0.09)_4px,transparent_5px)]',
        '[clip-path:polygon(2%_5%,97%_0%,95%_15%,100%_29%,97%_46%,100%_61%,96%_76%,98%_95%,1%_100%,3%_84%,0%_68%,4%_50%,1%_35%,4%_21%)]',
        pastelBackgrounds[color],
        positions[position],
        className,
      )}
      style={{ rotate: `${rotate}deg` }}
    />
  )
}
