import { Boxes, CodeXml, Database, UsersRound, Wrench, type LucideIcon } from 'lucide-react'
import { skillCategories, type SkillCategory } from '../../data/portfolioData'
import { cn } from '../../utils/cn'
import BrowserWindow from '../ui/BrowserWindow'
import type { PastelColor } from '../ui/pastelColors'
import SectionHeading from '../ui/SectionHeading'
import StampBadge from '../ui/StampBadge'
import StickyNote from '../ui/StickyNote'
import type { TapePosition } from '../ui/WashiTape'

interface NoteStyle {
  icon: LucideIcon
  color: PastelColor
  tapeColor: PastelColor
  tapePosition: TapePosition
  tilt?: string
  layout?: string
}

const noteStyles: Partial<Record<SkillCategory['id'], NoteStyle>> = {
  'programming-languages': { icon: CodeXml, color: 'sky', tapeColor: 'yellow', tapePosition: 'top-left', tilt: 'md:rotate-[-0.85deg]', layout: 'sm:col-span-9 sm:mr-3 lg:mr-4' },
  'frameworks-libraries': { icon: Boxes, color: 'mint', tapeColor: 'sky', tapePosition: 'top-right', tilt: 'md:rotate-[0.65deg]', layout: 'sm:col-span-11 sm:ml-3 lg:ml-4' },
  'database-data-processing': { icon: Database, color: 'peach', tapeColor: 'mint', tapePosition: 'top-center', tilt: 'md:rotate-[0.55deg]', layout: 'sm:col-span-11 sm:mr-3 lg:mr-4' },
  'development-tools': { icon: Wrench, color: 'pink', tapeColor: 'peach', tapePosition: 'top-right', tilt: 'md:rotate-[-0.65deg]', layout: 'sm:col-span-9 sm:ml-3 sm:self-start lg:ml-4' },
  'soft-skills': { icon: UsersRound, color: 'yellow', tapeColor: 'pink', tapePosition: 'top-left' },
}

const defaultNote: NoteStyle = { icon: Boxes, color: 'sky', tapeColor: 'yellow', tapePosition: 'top-center' }

export default function SkillsSection() {
  return (
    <BrowserWindow id="skills" slug="skills" aria-labelledby="skills-heading" tabIndex={-1} contentClassName="p-5 sm:p-8 lg:p-11">
      <SectionHeading
        id="skills-heading"
        number={3}
        aside={<StampBadge variant="blue" rotate={3} animated={false} className="mb-1 hidden shrink-0 md:inline-flex">Tools I Use</StampBadge>}
      >
        Tech Stack &amp; Skillset
      </SectionHeading>

      <div className="grid gap-y-7 pt-1 sm:grid-cols-20 lg:gap-y-9">
        {skillCategories.map(({ id, title, skills }) => {
          const { icon: Icon, color, tapeColor, tapePosition, tilt, layout } = noteStyles[id] ?? defaultNote

          return (
            <StickyNote
              key={id}
              color={color}
              tapeColor={tapeColor}
              tapePosition={tapePosition}
              showTape
              rotate={0}
              className={cn('px-4 pb-5 sm:px-5 lg:px-6 lg:pb-6', tilt, layout ?? 'sm:col-span-full')}
            >
              <h3 className="flex items-start gap-2.5 font-hand text-[1.85rem] leading-[1.02] lg:text-[2.125rem]">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" strokeWidth={1.7} />
                <span className="min-w-0">{title}</span>
              </h3>
              <ul role="list" className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="max-w-full rounded-full border border-ink bg-white px-3 py-1.5 font-mono text-xs leading-tight break-words hover:bg-pill-bg motion-safe:transition-[scale,background-color] motion-safe:duration-150 motion-safe:hover:scale-[1.035] lg:text-[0.8125rem]">
                    {skill}
                  </li>
                ))}
              </ul>
            </StickyNote>
          )
        })}
      </div>
    </BrowserWindow>
  )
}
