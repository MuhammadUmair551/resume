import { resumeData } from '../data/resumeData'

function SkillGroup({ title, items }) {
  return (
    <div className="mb-[10px] last:mb-0">
      <p className="text-[8.5px] font-semibold text-ink-600 uppercase tracking-[0.06em] mb-[3px] leading-[1.3] m-0">
        {title}
      </p>
      <p className="text-[9px] text-ink-800 leading-[1.5] m-0">
        {items.join(' • ')}
      </p>
    </div>
  )
}

export default function Skills() {
  const { skills } = resumeData

  return (
    <section>
      <h2 className="text-[11px] font-semibold text-ink-950 uppercase tracking-[0.08em] mb-[8px] leading-[1.2]">
        Skills
      </h2>
      <SkillGroup title="Languages" items={skills.languages} />
      <SkillGroup title="Frontend" items={skills.frontend} />
      <SkillGroup title="Libraries & State Management" items={skills.libraries} />
      <SkillGroup title="Tools & Technologies" items={skills.tools} />
      <SkillGroup title="Backend (Learning)" items={skills.learning} />
    </section>
  )
}