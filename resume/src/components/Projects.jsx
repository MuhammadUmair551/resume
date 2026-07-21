import { resumeData } from '../data/resumeData'
import ProjectItem from './ProjectItem'

export default function Projects() {
  return (
    <section>
      <h2 className="text-[11px] font-semibold text-ink-950 uppercase tracking-[0.08em] mb-[10px] leading-[1.2]">
        Projects
      </h2>
      <div>
        {resumeData.projects.map((project, index) => (
          <ProjectItem key={index} project={project} />
        ))}
      </div>
    </section>
  )
}