import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from './Header'

export default function ProjectItem({ project }) {
  const { name, subtitle, tech, bullets, liveDemo, github } = project

  const displayName = subtitle ? `${name} — ${subtitle}` : name

  return (
    <article className="mb-[12px] last:mb-0">
      <div className="flex justify-between items-baseline mb-[3px]">
        <h3 className="text-[10.5px] font-semibold text-ink-950 leading-[1.3] m-0">
          {displayName}
        </h3>
      </div>

      <p className="text-[8.5px] text-ink-500 italic leading-[1.4] m-0 mb-[4px]">
        {tech}
      </p>

      <ul className="m-0 pl-[14px] text-[9px] text-ink-800 leading-[1.5] list-disc">
        {bullets.map((bullet, i) => (
          <li key={i} className="mb-[2px] last:mb-0">
            {bullet}
          </li>
        ))}
      </ul>

      <div className="mt-[3px] text-[8.5px] text-ink-700 leading-[1.5] flex flex-wrap gap-x-[12px]">
        <a
          href={liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[3px] hover:text-accent transition-colors no-underline text-ink-700"
        >
          <ExternalLink size={9} strokeWidth={1.5} />
          <span className="text-ink-500">Live:</span>
          <span>{liveDemo.replace('https://', '')}</span>
        </a>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[3px] hover:text-accent transition-colors no-underline text-ink-700"
        >
          <GitHubIcon size={9} />
          <span className="text-ink-500">GitHub:</span>
          <span>{github.replace('https://', '')}</span>
        </a>
      </div>
    </article>
  )
}