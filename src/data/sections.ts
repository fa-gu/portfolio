import grafitiAbout from '../assets/images/grafiti-1.webp'
import grafitiProjects from '../assets/images/grafiti-2.webp'
import grafitiExperience from '../assets/images/grafiti-3.webp'
import grafitiContact from '../assets/images/grafiti-4.webp'
import type { SectionMeta } from '../types'

export const sections: SectionMeta[] = [
  {
    id: 'about',
    title: 'Sobre mí',
    description: 'Perfil profesional, trayectoria y tecnologías principales.',
    image: grafitiAbout,
    icon: 'user',
  },
  {
    id: 'projects',
    title: 'Proyectos',
    description: 'Job Board: plataforma de búsqueda y gestión de ofertas laborales.',
    image: grafitiProjects,
    icon: 'grid',
  },
  {
    id: 'experience',
    title: 'Experiencia',
    description: 'Trabajo en equipos de desarrollo y proyectos propios.',
    image: grafitiExperience,
    icon: 'briefcase',
  },
  {
    id: 'contact',
    title: 'Contacto',
    description: 'Canales para escribirme y conversar sobre nuevas oportunidades.',
    image: grafitiContact,
    icon: 'mail',
  },
]
