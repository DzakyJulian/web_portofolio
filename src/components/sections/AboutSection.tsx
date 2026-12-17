import { ArrowDownRight, BriefcaseBusiness, Download, GitBranch, GraduationCap, Mail, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { navigationItems, profile, type SectionId } from '../../data/portfolioData'
import { cn } from '../../utils/cn'
import BrowserWindow from '../ui/BrowserWindow'
import PolaroidCard from '../ui/PolaroidCard'
import StampBadge from '../ui/StampBadge'

// Vite resolves the keys at build time; public files are served by URL, not imported.
const publicAssets = Object.keys(import.meta.glob(['/public/*.pdf', '/public/images/*.{jpg,jpeg,png,webp,svg}']))
const hasPortrait = publicAssets.includes(`/public${profile.profileImage}`)
const hasCv = publicAssets.includes(`/public${profile.cv}`)

const nameParts = profile.displayName.split(' ')
const surname = nameParts.at(-1)
const givenNames = nameParts.slice(0, -1).join(' ')
const decimal = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const metadata = [
  { icon: GraduationCap, text: profile.university },
  { icon: MapPin, text: profile.location },
  { icon: null, text: `IPK ${decimal.format(profile.gpa.value)}/${decimal.format(profile.gpa.max)}` },
]

const actions = [
  { id: 'projects', label: 'Explore Projects', icon: ArrowDownRight, primary: true },
  { id: 'contact', label: 'Get in Touch', icon: Mail, primary: false },
] as const

const socialIcons = { github: GitBranch, linkedin: BriefcaseBusiness }
const easeOut = [0.22, 1, 0.36, 1] as const

interface AboutSectionProps {
  sectionIds: readonly SectionId[]
}

export default function AboutSection({ sectionIds }: AboutSectionProps) {
  const reduceMotion = useReducedMotion()
  const visibleActions = actions.flatMap((action) => {
    const target = navigationItems.find(({ id }) => id === action.id && sectionIds.includes(id))
    return target ? [{ ...action, href: target.href }] : []
  })

  function reveal(delay = 0) {
    return {
      initial: reduceMotion ? false as const : { opacity: 0, y: 9 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reduceMotion ? 0 : 0.36, delay: reduceMotion ? 0 : delay, ease: easeOut },
    }
  }

  return (
    <motion.div {...reveal()}>
      <BrowserWindow id="about" slug="about" aria-labelledby="about-name" tabIndex={-1} contentClassName="p-0 sm:p-0 lg:p-0">
        <div className="grid items-center gap-10 px-5 pt-7 pb-9 sm:px-8 sm:pt-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-7 lg:gap-10 lg:px-11 lg:pb-10">
          <div className="min-w-0">
            <StampBadge variant="green" rotate={-3}>{profile.availability}</StampBadge>

            <motion.div {...reveal(0.04)} className="mt-4">
              <p className="mb-1 font-hand text-[2rem] leading-none text-pill-blue lg:text-[2.5rem]">Hey, I&apos;m</p>
              <h1 id="about-name" className="font-display text-[clamp(2.65rem,11.5vw,4.6rem)] leading-[0.98] tracking-tight md:text-[clamp(3rem,6.4vw,5.75rem)]">
                <span className="block">{givenNames}</span>{' '}
                <span className="relative inline-block pb-[0.14em]">
                  {surname}
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[0.17em] w-full text-pill-blue"
                    viewBox="0 0 340 17"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <motion.path
                      d="M4 12C79 3 221-1 335 7M23 15C122 9 237 7 309 11"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      initial={reduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.12, ease: easeOut }}
                    />
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.div {...reveal(0.09)} className="mt-3">
              <div className="text-[1.05rem] leading-snug font-extrabold md:text-lg lg:text-[1.25rem]">
                <p>{profile.primaryTitle}</p>
                <p className="text-pill-blue">{profile.secondaryTitle}</p>
              </div>
              <p lang="id" className="mt-3 max-w-[53ch] text-sm leading-relaxed text-ink/90 lg:text-[0.9375rem]">{profile.about[1]}</p>
              <p className="mt-3 max-w-[43ch] text-sm leading-relaxed font-semibold text-balance lg:text-[0.9375rem]">
                <mark className="box-decoration-clone bg-transparent bg-[linear-gradient(177deg,transparent_14%,var(--color-sticky-yellow)_16%,var(--color-sticky-yellow)_88%,transparent_91%)] px-1 text-ink">
                  {profile.tagline}
                </mark>
              </p>
            </motion.div>

            <motion.div {...reveal(0.14)} className="mt-5">
              {visibleActions.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-4">
                  {visibleActions.map(({ id, href, label, icon: Icon, primary }) => (
                    <a
                      key={id}
                      href={href}
                      className={cn(
                        'retro-shadow inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-ink px-3 text-sm font-bold sm:px-3.5',
                        'motion-safe:transition-[translate,box-shadow,background-color] motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5 active:[box-shadow:var(--shadow-retro-sm)]',
                        primary ? 'bg-pill-blue text-white hover:bg-pill-blue/90' : 'bg-white text-ink hover:bg-pill-bg',
                      )}
                    >
                      {label}
                      <Icon aria-hidden="true" className="size-4 shrink-0" />
                    </a>
                  ))}
                </div>
              )}
              <ul aria-label="Profile links" className={cn('flex flex-wrap gap-x-4', visibleActions.length > 0 && 'mt-3')}>
                {profile.socialLinks.map(({ id, href, label }) => {
                  if (id === 'whatsapp') return null
                  const Icon = socialIcons[id]
                  return (
                    <li key={id}>
                      <a href={href} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-ink hover:text-pill-blue hover:underline hover:underline-offset-4">
                        <Icon aria-hidden="true" className="size-4 text-pill-blue" />
                        {label}
                      </a>
                    </li>
                  )
                })}
                {hasCv && (
                  <li>
                    <a href={profile.cv} download className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-ink hover:text-pill-blue hover:underline hover:underline-offset-4">
                      <Download aria-hidden="true" className="size-4 text-pill-blue" />
                      Download CV
                    </a>
                  </li>
                )}
              </ul>
            </motion.div>
          </div>

          <motion.div
            {...reveal(0.12)}
            initial={reduceMotion ? false : { opacity: 0, y: 10, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            className="relative mx-auto w-full max-w-66 px-3 md:max-w-76 lg:max-w-86 lg:px-2"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none absolute -top-10 right-0 hidden size-9 rotate-12 text-pill-blue lg:block"
              viewBox="0 0 40 40"
              fill="none"
            >
              <path d="M17 3c1 10 3 14 12 16-9 2-11 6-12 15-2-9-4-13-13-15 9-2 11-6 13-16Z" fill="var(--color-sticky-yellow)" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M34 5v9m-4-4 8-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <PolaroidCard
              src={hasPortrait ? profile.profileImage : undefined}
              alt={`Foto profil ${profile.fullName}`}
              caption={profile.studyProgram}
              aspectRatio="4 / 5"
              rotate={4}
              tapeColor="yellow"
            />
            <div aria-hidden="true" className="pointer-events-none mt-6 hidden items-center justify-end gap-2 pr-1 font-hand text-2xl text-pill-blue md:flex lg:text-[1.75rem]">
              <span>Yep, that&apos;s me!</span>
              <svg focusable="false" className="h-8 w-10" viewBox="0 0 44 36" fill="none">
                <path d="M3 32c21-1 31-12 31-27m-8 7 8-8 6 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.div>
        </div>

        <ul lang="id" aria-label="Informasi profil" className="flex flex-wrap gap-x-6 gap-y-2 rounded-b-[10px] border-t border-ink/20 bg-paper px-5 py-3.5 font-mono text-xs sm:px-8 lg:px-11">
          {metadata.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              {Icon && <Icon aria-hidden="true" className="size-4 shrink-0 text-pill-blue" />}
              {text}
            </li>
          ))}
        </ul>
      </BrowserWindow>
    </motion.div>
  )
}
