import { motion, useReducedMotion } from 'motion/react'
import { certifications, education, experiences, profile } from '../../data/portfolioData'
import BrowserWindow from '../ui/BrowserWindow'
import CertificationCard from '../ui/CertificationCard'
import EducationCard from '../ui/EducationCard'
import ExperienceTimeline from '../ui/ExperienceTimeline'
import PolaroidCard from '../ui/PolaroidCard'
import SectionHeading from '../ui/SectionHeading'
import StampBadge from '../ui/StampBadge'

const publicImages = Object.keys(import.meta.glob('/public/images/*.{jpg,jpeg,png,webp,avif,svg}'))
const organizationImage = publicImages.includes(`/public${profile.organizationImage}`) ? profile.organizationImage : undefined
const organization = experiences[0]?.organization

function ChapterHeading({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <h3 id={id} className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mb-6">
      <span aria-hidden="true" className="font-mono text-xs font-semibold tracking-wider text-pill-blue">{number} //</span>
      <span className="font-display text-[clamp(1.5rem,4vw,2.25rem)] leading-tight uppercase">{title}</span>
    </h3>
  )
}

export default function ExperienceSection() {
  const reduceMotion = useReducedMotion()

  function reveal(index: number) {
    return {
      initial: reduceMotion ? false as const : { opacity: 0, y: 9 },
      whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.12 },
      transition: { duration: 0.24, delay: (index % 2) * 0.065 },
    }
  }

  return (
    <BrowserWindow id="experience" slug="experience" aria-labelledby="experience-heading" tabIndex={-1} contentClassName="p-5 sm:p-8 lg:p-11">
      <SectionHeading
        id="experience-heading"
        number={5}
        aside={<StampBadge variant="blue" rotate={-3} animated={false} className="mb-1 hidden shrink-0 md:inline-flex">My Journey</StampBadge>}
      >
        Experience &amp; Leadership
      </SectionHeading>

      <section aria-labelledby="organizational-heading">
        <ChapterHeading id="organizational-heading" number="05.1" title="Organizational Experience" />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-7 xl:gap-9">
          <ExperienceTimeline items={experiences} />
          {organization && (
            <div className="mx-auto w-full max-w-[18rem] px-3 pt-3 lg:sticky lg:top-[calc(var(--nav-clearance)+1rem)] lg:max-w-[19rem] lg:pt-4">
              <PolaroidCard
                src={organizationImage}
                alt={`Dokumentasi kegiatan organisasi ${organization}`}
                caption={organization}
                aspectRatio="4 / 3"
                rotate={-3}
                tapeColor="peach"
              />
              <div aria-hidden="true" className="pointer-events-none mt-4 flex items-end justify-center gap-1.5 font-hand text-2xl leading-tight text-pill-blue">
                <svg viewBox="0 0 37 26" className="h-6 w-8 shrink-0" fill="none" focusable="false">
                  <path d="M35 23C21 25 11 20 9 5M4 12l4-8 8 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Leadership &amp; Teamwork
              </div>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="education-heading" className="mt-10 border-t border-ink pt-6 sm:mt-12 sm:pt-8">
        <ChapterHeading id="education-heading" number="05.2" title="Education" />
        <ul role="list" className="grid items-start gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-6">
          {education.map((item, index) => (
            <motion.li
              key={item.id}
              {...reveal(index)}
              className="min-w-0 motion-safe:transition-[translate] motion-safe:duration-150 motion-safe:hover:-translate-y-1"
            >
              <EducationCard item={item} number={String(index + 1).padStart(2, '0')} />
            </motion.li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="certifications-heading" className="mt-10 border-t border-ink pt-6 sm:mt-12 sm:pt-8">
        <ChapterHeading id="certifications-heading" number="05.3" title="Certifications &amp; Achievements" />
        <ul role="list" className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {certifications.map((item, index) => (
            <motion.li
              key={item.id}
              {...reveal(index)}
              className="retro-shadow-sm min-w-0 motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:[box-shadow:var(--shadow-retro)]"
            >
              <CertificationCard item={item} />
            </motion.li>
          ))}
        </ul>
      </section>
    </BrowserWindow>
  )
}
