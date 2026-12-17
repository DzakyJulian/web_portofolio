interface TechnologyTagsProps {
  technologies: readonly string[]
}

export default function TechnologyTags({ technologies }: TechnologyTagsProps) {
  if (technologies.length === 0) return null

  return (
    <ul role="list" aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {technologies.map((technology) => (
        <li key={technology} className="max-w-full rounded-full border border-ink/65 bg-white px-2.5 py-1 font-mono text-xs leading-tight">
          {technology}
        </li>
      ))}
    </ul>
  )
}
