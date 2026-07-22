import { resumeData } from '../data/resumeData'

export default function Education() {
  const { education } = resumeData

  return (
    <section className="mb-[16px]">
      <h2 className="text-[11px] font-semibold text-ink-950 uppercase tracking-[0.08em] mb-[8px] leading-[1.2]">
        Education
      </h2>
      <div className="border-l-[2px] border-ink-300 pl-[10px]">
        <p className="text-[9.5px] font-semibold text-ink-950 leading-[1.4] m-0">
          {education.degree}
        </p>
        <p className="text-[9px] text-ink-700 leading-[1.4] mt-[2px] m-0">
          {education.institution}
        </p>
        <p className="text-[8.5px] text-ink-500 leading-[1.4] mt-[2px] m-0">
          {education.period} | {education.location}
        </p>
      </div>
    </section>
  )
}
