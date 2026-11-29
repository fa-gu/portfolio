import { experience } from '../../data/experience'
import { projects } from '../../data/projects'
import type { SectionId } from '../../types'
import { AboutView } from './views/AboutView'
import { ContactView } from './views/ContactView'
import { ExperienceDetailView } from './views/ExperienceDetailView'
import { ExperienceView } from './views/ExperienceView'
import { ProjectDetailView } from './views/ProjectDetailView'
import { ProjectsView } from './views/ProjectsView'

type Props = {
  section: SectionId
  projectId: string | null
  experienceId: string | null
  onSelectProject: (id: string) => void
  onSelectExperience: (id: string) => void
}

export function ModalContent({
  section,
  projectId,
  experienceId,
  onSelectProject,
  onSelectExperience,
}: Props) {
  if (projectId) {
    const project = projects.find((item) => item.id === projectId)
    return project ? (
      <ProjectDetailView project={project} />
    ) : (
      <ProjectsView onSelect={onSelectProject} />
    )
  }

  if (experienceId) {
    const entry = experience.find((item) => item.id === experienceId)
    return entry ? (
      <ExperienceDetailView entry={entry} />
    ) : (
      <ExperienceView onSelect={onSelectExperience} />
    )
  }

  switch (section) {
    case 'about':
      return <AboutView />
    case 'projects':
      return <ProjectsView onSelect={onSelectProject} />
    case 'experience':
      return <ExperienceView onSelect={onSelectExperience} />
    case 'contact':
      return <ContactView />
  }
}
