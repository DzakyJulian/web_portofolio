# AGENTS.md — Dzaky Julian Putranto Portfolio

## Project identity and purpose

- **Owner:** Dzaky Julian Putranto
- **University:** Universitas Pendidikan Indonesia
- **Major:** Software Engineering

Build a professional, memorable, interactive personal portfolio for internship opportunities, recruitment, professional networking, and project showcasing.

Portfolio focus:

- Full-Stack Web Development
- Desktop Application Development
- System Architecture
- Business Process Analysis
- Data and Geospatial Analytics
- Software Engineering
- Leadership and Organization

## Approved technology stack

- React 19, Vite, and TypeScript, managed with npm
- Tailwind CSS v4 using the installed Vite integration
- Motion, imported from `motion/react`
- Lucide React
- `clsx` and `tailwind-merge`
- `canvas-confetti`
- Fontsource
- ESLint

Use the existing installed dependencies. Do not add frameworks, UI libraries, animation libraries, or other dependencies without justification and explicit owner approval. Do not replace Vite with Next.js, use Bootstrap, or use generic component templates.

## Visual design system

**Retro-editorial scrapbook · minimalist playful · light theme**

Use a warm white graph-paper background, retro browser window containers, floating pill navigation, Polaroid photography, pastel sticky notes, washi tape, handwritten annotations, editorial typography, subtle doodles and stickers, solid ink borders, and hard-offset retro shadows. Keep compositions spacious and hierarchy clear. The presentation should be playful but professional.

Avoid excessive decoration, generic SaaS dashboard layouts, excessive gradients, glassmorphism, unnecessary badges, and clutter.

### Color palette

| Token | Hex |
| --- | --- |
| Paper | `#FAF8F5` |
| Ink | `#1E1E1E` |
| Primary Blue | `#1D4ED8` |
| Light Blue | `#EFF6FF` |
| Grid Lines | `#E6E1D6` |
| Pastel Yellow | `#FEF08A` |
| Pastel Mint | `#BBF7D0` |
| Pastel Peach | `#FED7AA` |
| Pastel Sky | `#BAE6FD` |
| Pastel Pink | `#FBCFE8` |
| White | `#FFFFFF` |

### Typography

Self-host all four typefaces through the installed Fontsource packages. Do not rely on a remote font CDN.

| Typeface | Use |
| --- | --- |
| Anton | Display headings, hero name, and major section headings |
| Plus Jakarta Sans | Body text, descriptions, navigation, and general interface |
| JetBrains Mono | Technical labels, technology badges, browser address bars, and metadata |
| Caveat | Handwritten annotations, Polaroid captions, and decorative notes |

## Website architecture

The portfolio is a single page with six primary sections in this exact order:

| Order | Section | Anchor |
| --- | --- | --- |
| 01 | About | `#about` |
| 02 | Expertise | `#expertise` |
| 03 | Skills | `#skills` |
| 04 | Projects | `#projects` |
| 05 | Experience | `#experience` |
| 06 | Contact | `#contact` |

Use a floating white pill navbar centered at the top on desktop and centered at the bottom on mobile. Include an animated active blue pill, a blue underline indicator, automatic scroll-spy, and smooth anchor navigation when reduced motion is not requested. Use keyboard-accessible links with visible focus and communicate the current section programmatically. Ensure the floating navbar does not cover focused controls, section headings, or important content.

## Target project structure

This is the target architecture, not a description of the current scaffold. Create files only when their phase is explicitly requested. Do not create these components during the initialization audit.

```text
src/
  components/
    ui/
      BrowserWindow.tsx
      WashiTape.tsx
      PolaroidCard.tsx
      StampBadge.tsx
      StickyNote.tsx
      FloatingNavbar.tsx
      ProjectModal.tsx
    sections/
      AboutSection.tsx
      ExpertiseSection.tsx
      SkillsSection.tsx
      ProjectsSection.tsx
      ExperienceSection.tsx
      ContactSection.tsx
  data/
    portfolioData.ts
  utils/
    cn.ts
  App.tsx
  index.css
  main.tsx
public/
  images/
    profil.jpg
    organisasi.jpg
    meditech.png
    zawjan.png
    caist.png
    tskuy.png
    sirkula.png
  CV_Dzaky_Julian_Putranto.pdf
```

## Portfolio content

Centralize all portfolio content in `src/data/portfolioData.ts` using strongly typed TypeScript interfaces. Keep content separate from presentation. Use only owner-approved information; omit unavailable details rather than inventing achievements, statistics, testimonials, employment history, credentials, certifications, project results, URLs, or professional experience.

### Featured projects

1. MediTech — Business Management System
2. Zawjan — Islamic Matchmaking Platform
3. CAIST — Flood Monitoring & Prediction System
4. TSKUY Smart Kasir — Point of Sale System
5. SIRKULA — Waste Bank Management System

### Organization

- Ketua Badan Eksekutif HIMARPL UPI (2026–2027)
- Wakil Kepala Departemen KOMINFO HIMARPL UPI (2025–2026)

### Education

- Universitas Pendidikan Indonesia
- SMK Negeri 6 Kota Bekasi

## Interaction and animation

Use Motion for staggered entrances, scroll-triggered reveals, spring-based hover interactions, animated navigation indicators, project filtering, case study modals, Polaroid interactions, and stamp entrance animations.

- Prioritize `transform` and `opacity`.
- Respect `prefers-reduced-motion` in CSS and Motion. Remove nonessential movement, smooth scrolling, and confetti in reduced-motion mode without hiding content or blocking interaction.
- Use `canvas-confetti` sparingly and only after confirmed success, such as an email address copied to the clipboard or a contact message actually sent.
- Avoid excessive parallax, scroll hijacking, unnecessary infinite animations, and distracting effects.
- Case study modals must support keyboard interaction, Escape to close, focus containment while open, and focus restoration on close.

## Responsive design

Implement mobile-first. Test at **375, 390, 430, 768, 1024, 1280, 1440, and 1920 px**.

At each width, check for unintended horizontal overflow, overlapping text, clipped headings, inaccessible buttons, and navigation covering important content. Maintain readable typography, accessible touch targets, and balanced layouts on large screens. Verify keyboard access and visible focus separately from pointer and touch interaction.

## Engineering standards

- Use functional React components, strict TypeScript typing, and no unnecessary `any` types.
- Build reusable components, avoid duplicating business logic, and keep data separate from presentation.
- Use semantic HTML and accessible interactive elements with meaningful labels and visible focus.
- Provide image fallbacks and appropriate alternative text. Never display broken image icons.
- Follow the existing ESLint rules. Avoid unnecessary state and effects.
- Preserve existing working functionality and never introduce fake functionality.
- Never expose private credentials or commit secrets.
- Never perform destructive Git operations. Never push or deploy without explicit instruction.

## Development workflow

Only implement the phase explicitly requested by the user. Do not jump ahead.

| Phase | Scope |
| --- | --- |
| 0 | Environment initialization and dependency installation |
| 1 | Core configuration, design system, typography, Tailwind integration, and centralized portfolio data |
| 2 | Reusable scrapbook UI components and floating navbar |
| 3 | Section-by-section implementation |
| 4 | Integration, responsiveness, accessibility, performance, linting, and production build |
| 5 | GitHub repository and Vercel deployment |

Before implementing a feature:

1. Read `AGENTS.md`.
2. Inspect the relevant source files.
3. Identify reusable components.
4. Check for existing implementations.
5. Implement only the requested scope.
6. Verify the implementation.
7. Report the results.

After each implementation task, run `npm.cmd run lint` and `npm.cmd run build`. Report modified files, verification results, and unresolved issues. Do not claim browser verification unless it was performed.

### Initialization audit boundary

The initialization audit is documentation-only: inspect the scaffold and configuration, run `npm.cmd list --depth=0`, `npm.cmd run lint`, and `npm.cmd run build`, and create only `AGENTS.md`. Do not modify application source, package manifests, or configuration; install dependencies; initialize Git; create portfolio components; or start Phase 1.
