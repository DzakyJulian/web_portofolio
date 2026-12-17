import { lazy, Suspense } from 'react'
import AboutSection from './components/sections/AboutSection'
import ExperienceSection from './components/sections/ExperienceSection'
import ExpertiseSection from './components/sections/ExpertiseSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import FloatingNavbar from './components/ui/FloatingNavbar'
import { navigationItems, type SectionId } from './data/portfolioData'

const DesignSystemPreview = import.meta.env.DEV ? lazy(() => import('./components/DesignSystemPreview')) : null
const NavigationPreview = import.meta.env.DEV ? lazy(() => import('./components/NavigationPreview')) : null
const testSections: readonly SectionId[] = import.meta.env.DEV ? ['contact'] : []
const homeSections: readonly SectionId[] = ['about', 'expertise', 'skills', 'projects', 'experience', ...testSections]

function App() {
  if (import.meta.env.DEV) {
    const preview = new URLSearchParams(window.location.search).get('preview')
    const Preview = preview === 'design' ? DesignSystemPreview : preview === 'navbar' ? NavigationPreview : null
    if (Preview) return <Suspense fallback={null}><Preview /></Suspense>
  }

  return (
    <>
      <FloatingNavbar sectionIds={homeSections} />
      <main className="mx-auto max-w-6xl space-y-10 px-4 pt-6 pb-[var(--nav-clearance)] sm:px-6 sm:pt-[var(--nav-clearance)] sm:pb-9 lg:space-y-16 lg:px-8">
        <AboutSection sectionIds={homeSections} />
        <ExpertiseSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />

        {import.meta.env.DEV && navigationItems.filter(({ id }) => testSections.includes(id)).map(({ id, label }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`test-${id}`} className="min-h-[55vh] border border-dashed border-ink/40 bg-paper p-6 sm:p-8">
            <p className="mb-2 font-mono text-xs tracking-wide text-pill-blue uppercase">Development anchor</p>
            <h2 id={`test-${id}`} className="font-display text-3xl">{label}</h2>
          </section>
        ))}
      </main>
    </>
  )
}

export default App
