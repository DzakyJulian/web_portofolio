import { navigationItems } from '../data/portfolioData'
import { cn } from '../utils/cn'
import BrowserWindow from './ui/BrowserWindow'
import FloatingNavbar from './ui/FloatingNavbar'
import StickyNote from './ui/StickyNote'
import type { PastelColor } from './ui/pastelColors'

const testHeights = ['min-h-[85vh]', 'min-h-[75vh]', 'min-h-[110vh]', 'min-h-[140vh]', 'min-h-[90vh]', 'min-h-[55vh]']
const noteColors: readonly PastelColor[] = ['yellow', 'mint', 'sky', 'peach', 'pink']

export default function NavigationPreview() {
  return (
    <>
      <FloatingNavbar />
      <main className="mx-auto max-w-5xl px-5 pt-6 pb-[var(--nav-clearance)] sm:px-8 sm:pt-[var(--nav-clearance)] sm:pb-8">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-ink pb-4">
          <div>
            <p className="mb-2 font-mono text-xs tracking-widest text-pill-blue uppercase">Phase 2.2 · Development only</p>
            <h1 className="font-display text-4xl sm:text-5xl">Navigation lab</h1>
          </div>
          <p className="max-w-[34ch] text-sm leading-relaxed">Use the floating links or scroll through the six test sections. Each window has a different height.</p>
        </header>

        <div className="space-y-9 sm:space-y-12">
          {navigationItems.map(({ id, label }, index) => (
            <BrowserWindow
              key={id}
              id={id}
              slug={id}
              aria-labelledby={`lab-${id}`}
              tabIndex={-1}
              className={cn(testHeights[index], 'flex flex-col')}
              contentClassName="flex flex-1 flex-col justify-between gap-10"
            >
              <div className="flex flex-wrap items-start justify-between gap-6 border-b border-ink/15 pb-6 sm:pb-8">
                <div>
                  <p className="mb-3 font-mono text-xs tracking-widest text-pill-blue uppercase">Test section</p>
                  <h2 id={`lab-${id}`} className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-none">{label}</h2>
                </div>
                <StickyNote color={noteColors[index % noteColors.length]} rotate={index % 2 === 0 ? -2 : 2}>
                  <p className="font-hand text-2xl leading-tight">
                    {index === navigationItems.length - 1 ? 'You reached the last window' : 'Scroll to the next window'}
                  </p>
                </StickyNote>
              </div>
              <p className="border-t border-dashed border-grid pt-3 font-mono text-xs text-ink/75">End of {label}</p>
            </BrowserWindow>
          ))}
        </div>

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-4 text-sm">
          <p>End of navigation test</p>
          <a href="?preview=design" className="rounded-sm font-semibold text-pill-blue underline underline-offset-4">Open design system preview</a>
        </footer>
      </main>
    </>
  )
}
