import { resumeData } from '../data/resumeData'
import { Mail, Phone, MapPin, Globe } from 'lucide-react'

function LinkedInIcon({ size = 11 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GitHubIcon({ size = 9 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-2.5m14 2.5v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7a5.44 5.44 0 0 0-1.5-3.75 5 5 0 0 0-.09-3.77s-1.18-.35-3.91 1.48a13.4 13.4 0 0 0-7 0C6.18 2.5 5 2.85 5 2.85a5 5 0 0 0-.09 3.77A5.44 5.44 0 0 0 3.5 9.25c0 5.46 3.3 6.65 6.44 7a3.37 3.37 0 0 0-.94 2.58V19" />
    </svg>
  )
}

export { LinkedInIcon, GitHubIcon }

export default function Header() {
  const { name, title, contact } = resumeData

  return (
    <header className="border-b border-ink-300 pb-[14px]">
      <div className="flex justify-between items-baseline">
        <div>
          <h1 className="text-[28px] font-bold text-ink-950 tracking-[-0.02em] leading-[1.1] m-0">
            {name}
          </h1>
          <p className="text-[13px] text-ink-700 font-medium mt-[4px] m-0 leading-[1.3]">
            {title}
          </p>
        </div>

        <address className="not-italic text-right text-[9.5px] text-ink-700 leading-[1.7] flex flex-col items-end gap-[2px]">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-[5px] hover:text-accent transition-colors no-underline text-ink-700"
          >
            <Mail size={11} strokeWidth={1.5} className="shrink-0" />
            <span>{contact.email}</span>
          </a>
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-[5px] hover:text-accent transition-colors no-underline text-ink-700"
          >
            <Phone size={11} strokeWidth={1.5} className="shrink-0" />
            <span>{contact.phone}</span>
          </a>
          <span className="flex items-center gap-[5px]">
            <MapPin size={11} strokeWidth={1.5} className="shrink-0" />
            <span>{contact.location}</span>
          </span>
          <a
            href={`https://${contact.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[5px] hover:text-accent transition-colors no-underline text-ink-700"
          >
            <LinkedInIcon size={11} />
            <span>{contact.linkedin}</span>
          </a>
          <a
            href={`https://${contact.portfolio}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[5px] hover:text-accent transition-colors no-underline text-ink-700"
          >
            <Globe size={11} strokeWidth={1.5} className="shrink-0" />
            <span>{contact.portfolio}</span>
          </a>
          <a
            href={`https://${contact.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[5px] hover:text-accent transition-colors no-underline text-ink-700"
          >
            <GitHubIcon size={11} strokeWidth={1.5} className="shrink-0"/>
            <span>{contact.github}</span>
          </a>
        </address>
      </div>
    </header>
  )
}