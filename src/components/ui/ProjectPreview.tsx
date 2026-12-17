import { Building2, CloudRain, HeartHandshake, Image, Receipt, Recycle, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../../data/portfolioData'
import { cn } from '../../utils/cn'
import { pastelBackgrounds } from './pastelColors'
import WashiTape from './WashiTape'

const imageFiles = new Set(Object.keys(import.meta.glob('/public/images/*.{png,jpg,jpeg,webp,avif,svg}')))
const projectIcons: Partial<Record<Project['id'], LucideIcon>> = {
  meditech: Building2,
  zawjan: HeartHandshake,
  caist: CloudRain,
  tskuy: Receipt,
  sirkula: Recycle,
}

interface ProjectPreviewProps {
  project: Project
  number: string
  eager?: boolean
  taped?: boolean
}

export default function ProjectPreview({ project, number, eager = false, taped = false }: ProjectPreviewProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading')
  const sourceExists = imageFiles.has(`/public${project.image}`)
  const loaded = sourceExists && status === 'loaded'
  const Icon = projectIcons[project.id] ?? Image

  return (
    <figure className="relative min-w-0">
      {taped && <WashiTape color={project.accentColor === 'sky' ? 'yellow' : 'sky'} className="w-16 sm:w-20" rotate={-5} />}
      <div className={cn('relative isolate aspect-video overflow-hidden border border-ink', pastelBackgrounds[project.accentColor])}>
        {!loaded && (
          <div className="absolute inset-0 grid content-center gap-2 px-4 py-3 sm:px-5 lg:px-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-ink)_0.65px,transparent_0.65px)] [background-size:13px_13px] opacity-[0.16]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-ink/20" />
            <div className="relative flex min-w-0 items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-1 font-mono text-[0.625rem] font-semibold tracking-widest text-ink/80 uppercase">Project preview</p>
                <p aria-hidden="true" className="font-display text-[clamp(1.45rem,6vw,2.5rem)] leading-[1.02] wrap-break-word md:text-[clamp(1.6rem,3.7vw,3.125rem)]">{project.title}</p>
              </div>
              <Icon aria-hidden="true" className="size-7 shrink-0 text-ink/75 sm:size-9 lg:size-11" strokeWidth={1.4} />
            </div>
            <p lang="id" className="relative font-mono text-[0.625rem] leading-tight sm:text-xs">
              {sourceExists && status === 'loading' ? 'Memuat tangkapan layar' : 'Tangkapan layar belum tersedia'}
            </p>
          </div>
        )}
        {sourceExists && status !== 'failed' && (
          <img
            src={project.image}
            alt={project.imageAlt}
            aria-hidden={!loaded || undefined}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('failed')}
            className={cn(
              'absolute inset-0 size-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/project:scale-[1.025]',
              !loaded && 'invisible',
            )}
          />
        )}
        <span aria-hidden="true" className="absolute top-1.5 right-1.5 border border-ink bg-paper px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold sm:top-2 sm:right-2 sm:text-xs">
          {number}
        </span>
      </div>
    </figure>
  )
}
