import jobBoardBig from '../assets/images/job-board-big.webp'
import jobBoardSmall from '../assets/images/job-board-small.webp'
import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'job-board',
    name: 'Job Board',
    summary: 'Plataforma de búsqueda y gestión de ofertas laborales.',
    problem:
      'Conectar a empleadores y candidatos en un mismo lugar para publicar ofertas, buscar empleo y gestionar postulaciones.',
    features: [
      'Autenticación de usuarios',
      'Roles diferenciados para empleadores y candidatos',
      'Publicación y gestión de ofertas laborales',
      'Búsqueda, filtros y paginación de ofertas',
      'Gestión de postulaciones',
      'Consulta de candidatos postulados por parte de los empleadores',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'TypeORM', 'PostgreSQL'],
    participation:
      'Proyecto propio desarrollado de manera independiente. Desarrollo del frontend y backend, integración mediante API, implementación de autenticación, gestión de usuarios y funcionalidades principales de la plataforma.',
    thumbnail: jobBoardSmall,
    screenshot: jobBoardBig,
    liveUrl: 'https://job-board-app-39p.pages.dev/offers',
    repoUrl: 'https://github.com/fa-gu/job-board-app',
  },
]
