import { resumeData } from '../data/resumeData'

export default function Profile() {
  return (
    <section className="mb-[16px]">
      <h2 className="text-[11px] font-semibold text-ink-950 uppercase tracking-[0.08em] mb-[8px] leading-[1.2]">
        Profile
      </h2>
      <p className="text-[9.5px] text-ink-800 leading-[1.55] m-0">
        {resumeData.profile}
      </p>
    </section>
  )
}