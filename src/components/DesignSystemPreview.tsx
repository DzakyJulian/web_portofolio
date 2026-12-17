import { profile } from '../data/portfolioData'
import { cn } from '../utils/cn'
import BrowserWindow from './ui/BrowserWindow'
import PolaroidCard from './ui/PolaroidCard'
import StampBadge from './ui/StampBadge'
import StickyNote from './ui/StickyNote'

const swatches = [
  { name: 'Paper', hex: '#FAF8F5', background: 'bg-paper' },
  { name: 'Ink', hex: '#1E1E1E', background: 'bg-ink' },
  { name: 'Grid Lines', hex: '#E6E1D6', background: 'bg-grid' },
  { name: 'Primary Blue', hex: '#1D4ED8', background: 'bg-pill-blue' },
  { name: 'Light Blue', hex: '#EFF6FF', background: 'bg-pill-bg' },
  { name: 'Pastel Yellow', hex: '#FEF08A', background: 'bg-sticky-yellow' },
  { name: 'Pastel Mint', hex: '#BBF7D0', background: 'bg-sticky-mint' },
  { name: 'Pastel Peach', hex: '#FED7AA', background: 'bg-sticky-peach' },
  { name: 'Pastel Sky', hex: '#BAE6FD', background: 'bg-sticky-sky' },
  { name: 'Pastel Pink', hex: '#FBCFE8', background: 'bg-sticky-pink' },
  { name: 'White', hex: '#FFFFFF', background: 'bg-white' },
] as const

const shadows = [
  { name: 'Small', offset: '2 px × 2 px', className: 'retro-shadow-sm' },
  { name: 'Standard', offset: '4 px × 4 px', className: 'retro-shadow' },
  { name: 'Large', offset: '6 px × 6 px', className: 'retro-shadow-lg' },
] as const

const noteSamples = [
  { title: 'Full-Stack Development', detail: 'Laravel · React · TypeScript', color: 'sky', tapeColor: 'yellow', tapePosition: 'top-left', rotate: -2 },
  { title: 'Desktop Applications', detail: 'Python · PySide6 · SQLite', color: 'mint', tapeColor: 'peach', tapePosition: 'top-center', rotate: 1.5 },
  { title: 'System Architecture', detail: 'System Design · Relational Modeling', color: 'peach', tapeColor: 'sky', tapePosition: 'top-right', rotate: -1 },
  { title: 'Business Analysis', detail: 'Business Workflow · Quotation · POS', color: 'yellow', tapeColor: 'pink', tapePosition: 'top-left', rotate: 1 },
  { title: 'Data Analytics', detail: 'GeoPandas · Scikit-learn · Leaflet', color: 'pink', tapeColor: 'mint', tapePosition: 'top-right', rotate: -1.5 },
] as const

export default function DesignSystemPreview() {
  return (
    <main
      aria-label="Design system preview"
      className="mx-auto w-full max-w-6xl space-y-12 px-5 py-8 sm:px-8 sm:py-12 lg:space-y-14 lg:px-10"
    >
      <header className="retro-shadow border border-ink bg-white">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-ink bg-pill-bg px-4 py-3 font-mono text-xs tracking-wide uppercase sm:px-6">
          <p>Design system preview</p>
          <p className="text-pill-blue">Phase 1.1 · Development only</p>
        </div>

        <div className="grid gap-7 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs tracking-widest text-pill-blue uppercase">
              01 / Typography
            </p>
            <h1 className="font-display text-[clamp(2.125rem,6vw,5rem)] leading-[1.05] text-balance">
              DZAKY JULIAN PUTRANTO
            </h1>
            <p className="mt-4 text-base font-semibold sm:text-xl">
              Software Engineering &amp; Full-Stack Development
            </p>
            <p className="mt-3 font-mono text-sm text-pill-blue">dzaky.julian/portfolio</p>
          </div>
          <p className="retro-shadow-sm max-w-64 border border-ink bg-sticky-yellow px-4 py-3 font-hand text-3xl leading-tight">
            Let&apos;s build something meaningful!
          </p>
        </div>
      </header>

      <section aria-labelledby="preview-palette">
        <h2 id="preview-palette" className="mb-4 flex items-baseline gap-3 font-display text-3xl">
          <span className="font-mono text-sm text-pill-blue">02 /</span>
          Color palette
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {swatches.map(({ name, hex, background }) => (
            <li key={name} className="border border-ink bg-white">
              <div aria-hidden="true" className={cn('h-12 border-b border-ink sm:h-14', background)} />
              <div className="px-3 py-2">
                <p className="text-sm font-semibold">{name}</p>
                <p className="font-mono text-xs">{hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="preview-shadows">
        <h2 id="preview-shadows" className="mb-4 flex items-baseline gap-3 font-display text-3xl">
          <span className="font-mono text-sm text-pill-blue">03 /</span>
          Retro shadows
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {shadows.map(({ name, offset, className }) => (
            <li key={name} className={cn('border border-ink bg-white p-5', className)}>
              <p className="font-semibold">{name}</p>
              <p className="mt-1 font-mono text-xs">{offset}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="preview-scrapbook" className="space-y-12 border-t border-ink pt-8 sm:space-y-14">
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
          <h2 id="preview-scrapbook" className="flex items-baseline gap-3 font-display text-3xl sm:text-4xl">
            <span className="font-mono text-sm text-pill-blue">04 /</span>
            Scrapbook components
          </h2>
          <p className="font-mono text-xs tracking-widest text-pill-blue uppercase">Phase 2.1 · Development only</p>
        </div>

        <BrowserWindow slug="about" aria-labelledby="preview-browser-name" contentClassName="p-6 sm:p-9 lg:p-12">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
            <div className="min-w-0">
              <StampBadge variant="green">{profile.availability}</StampBadge>
              <h3 id="preview-browser-name" className="mt-5 font-display text-[clamp(2.125rem,5.2vw,4.75rem)] leading-[1.05] text-balance">
                {profile.displayName}
              </h3>
              <p className="mt-3 text-base font-semibold text-pill-blue sm:text-lg">{profile.primaryTitle}</p>
              <p lang="id" className="mt-4 max-w-[45ch] text-sm leading-relaxed sm:text-base">{profile.about[0]}</p>
              <p className="mt-5 w-fit max-w-[42ch] border-l-2 border-ink bg-sticky-yellow/70 px-3 py-2 text-sm leading-relaxed font-semibold">
                {profile.tagline}
              </p>
            </div>
            <PolaroidCard
              src={profile.profileImage}
              alt={`Foto profil ${profile.fullName}`}
              caption="UPI • Rekayasa Perangkat Lunak"
              aspectRatio="5 / 6"
              tapeColor="yellow"
              className="mx-auto max-w-64 md:max-w-72"
            />
          </div>
        </BrowserWindow>

        <section aria-labelledby="preview-notes">
          <h3 id="preview-notes" className="mb-6 border-b border-ink/30 pb-2 font-display text-2xl">Sticky notes</h3>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-7 pt-2">
            {noteSamples.map(({ title, detail, ...note }) => (
              <li key={title} className="flex w-full min-w-0 max-w-xs sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
                <StickyNote {...note} interactive showTape className="w-full">
                  <h4 className="font-hand text-[1.75rem] leading-none">{title}</h4>
                  <p className="mt-3 text-xs leading-relaxed font-semibold">{detail}</p>
                </StickyNote>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <section aria-labelledby="preview-stamps">
            <h3 id="preview-stamps" className="mb-6 border-b border-ink/30 pb-2 font-display text-2xl">Stamp badges</h3>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-5 border border-ink bg-white p-5 sm:p-6">
              <li><StampBadge variant="green" rotate={-3}>{profile.availability}</StampBadge></li>
              <li><StampBadge variant="red" rotate={2}>Approved</StampBadge></li>
              <li><StampBadge variant="blue" rotate={-1}>Featured Project</StampBadge></li>
              <li><StampBadge variant="yellow" rotate={2}>Software Engineering</StampBadge></li>
            </ul>
          </section>

          <section aria-labelledby="preview-polaroids">
            <h3 id="preview-polaroids" className="mb-6 border-b border-ink/30 pb-2 font-display text-2xl">Polaroid prints</h3>
            <div className="mx-auto grid max-w-136 gap-x-7 gap-y-9 px-3 pt-2 sm:grid-cols-2">
              <PolaroidCard
                src={profile.organizationImage}
                alt="Foto kegiatan organisasi HIMARPL UPI"
                caption="HIMARPL UPI"
                rotate={-3}
                tapeColor="mint"
                className="mx-auto max-w-64"
              />
              <PolaroidCard
                alt=""
                caption="Lembar berikutnya"
                rotate={3}
                tapeColor="pink"
                className="mx-auto max-w-64"
              />
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
