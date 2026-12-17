import { Image as ImageIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useState, type CSSProperties } from 'react'
import { cn } from '../../utils/cn'
import WashiTape from './WashiTape'
import type { PastelColor } from './pastelColors'

export interface PolaroidCardProps {
  src?: string
  alt: string
  caption?: string
  rotate?: number
  tapeColor?: PastelColor
  showTape?: boolean
  className?: string
  imageClassName?: string
  aspectRatio?: CSSProperties['aspectRatio']
}

type PrintImageProps = Pick<PolaroidCardProps, 'src' | 'alt' | 'imageClassName' | 'aspectRatio'>

function PrintImage({ src, alt, imageClassName, aspectRatio }: PrintImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading')
  const showImage = Boolean(src) && status === 'loaded'
  const placeholderLabel = status === 'failed' || !src ? 'Gambar belum tersedia' : 'Memuat gambar'

  return (
    <div className="relative isolate overflow-hidden border border-ink/55 bg-pill-bg" style={{ aspectRatio }}>
      {!showImage && (
        <div
          role={alt ? 'img' : undefined}
          aria-label={alt ? `${alt} — ${placeholderLabel}` : undefined}
          aria-hidden={alt ? undefined : true}
          className="absolute inset-0 grid place-items-center bg-graph-paper text-center"
        >
          <div className="absolute inset-[9%] border border-dashed border-pill-blue/35 bg-sticky-sky/20" />
          <div className="relative flex max-w-full flex-col items-center gap-2 p-2">
            <span className="retro-shadow-sm grid size-12 rotate-[-7deg] place-items-center border border-ink bg-pill-bg text-pill-blue sm:size-14">
              <ImageIcon aria-hidden="true" className="size-6" strokeWidth={1.5} />
            </span>
            <span aria-hidden="true" lang="id" className="bg-paper px-1 font-mono text-[0.625rem] tracking-wide text-ink uppercase">
              {placeholderLabel}
            </span>
          </div>
        </div>
      )}
      {src && status !== 'failed' && (
        <img
          src={src}
          alt={alt}
          aria-hidden={showImage ? undefined : true}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('failed')}
          className={cn(
            'absolute inset-0 size-full object-cover',
            imageClassName,
            !showImage && 'invisible',
          )}
        />
      )}
    </div>
  )
}

export default function PolaroidCard({
  src,
  alt,
  caption,
  rotate = -2,
  tapeColor = 'yellow',
  showTape = true,
  className,
  imageClassName,
  aspectRatio = '1 / 1',
}: PolaroidCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.figure
      className={cn(
        'retro-shadow relative min-w-0 w-full border border-ink bg-white p-2.5 pb-6 sm:p-3 sm:pb-7',
        'motion-safe:transition-[box-shadow] motion-safe:duration-150 motion-safe:hover:[box-shadow:var(--shadow-retro-lg)]',
        className,
      )}
      style={{ rotate }}
      whileHover={reduceMotion ? undefined : { rotate: 0, y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {showTape && <WashiTape color={tapeColor} />}
      {/* A different source gets a fresh load state after a previous image fails. */}
      <PrintImage key={src} src={src} alt={alt} imageClassName={imageClassName} aspectRatio={aspectRatio} />
      {caption && <figcaption className="mt-3 px-1 text-center font-hand text-2xl leading-tight sm:text-[1.75rem]">{caption}</figcaption>}
    </motion.figure>
  )
}
