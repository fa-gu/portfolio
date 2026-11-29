export const PENDING_LABEL = 'Pendiente de completar'

export type SectionId = 'about' | 'projects' | 'experience' | 'contact'

export type IconName =
  | 'user'
  | 'map-pin'
  | 'code-2'
  | 'grid'
  | 'briefcase'
  | 'mail'
  | 'phone'
  | 'linkedin'
  | 'github'
  | 'copy'
  | 'check'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'chevron-left'
  | 'chevron-right'
  | 'close'
  | 'download'
  | 'external-link'

export interface SectionMeta {
  id: SectionId
  title: string
  description: string
  image: string
  icon: IconName
}

export interface Project {
  id: string
  name: string
  summary: string
  problem: string
  features: string[]
  stack: string[]
  participation: string
  thumbnail: string
  screenshot: string
  liveUrl: string
  repoUrl: string
}

export interface ExperienceEntry {
  id: string
  name: string
  role: string
  summary: string
  thumbnail: string
  context: string
  period: string
  duration: string
  location: string | null
  intro: string[]
  responsibilities: string[]
  closingNote: string | null
  technicalParticipation: string | null
  stack: string[]
}

export interface Profile {
  name: string | null
  headline: string
  location: string
  photo: string | null
  about: string | null
  stack: string[]
}

export interface ContactItem {
  kind: 'email' | 'linkedin' | 'phone' | 'github'
  label: string
  value: string
  href: string
  icon: IconName
}
