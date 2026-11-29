import hazloAgilLogo from '../assets/images/hazloagil-logo.webp'
import kiumSmall from '../assets/images/kium-small.webp'
import type { ExperienceEntry } from '../types'

export const experience: ExperienceEntry[] = [
  {
    id: 'hazlo-agil',
    name: 'Hazlo Ágil',
    role: 'Desarrollo de software (Frontend y Backend)',
    summary: 'Desarrollo de software (Frontend y Backend).',
    thumbnail: hazloAgilLogo,
    context: 'Hazlo Ágil · Jornada completa',
    period: 'Julio de 2022 – Agosto de 2025',
    duration: '3 años y 2 meses',
    location: 'Chile · En remoto',
    intro: [],
    responsibilities: [
      'Desarrollé funcionalidades para una plataforma de gestión documental utilizada por una empresa global, incluyendo autenticación, gestión de roles, seguimiento de estados, notificaciones e integración con servicios externos para la generación y descarga de documentos PDF.',
      'Participé en la evolución de una aplicación utilizada por cadenas farmacéuticas, mejorando componentes frontend para optimizar la experiencia de usuario y facilitar el mantenimiento del código.',
      'Desarrollé una aplicación con Next.js para una universidad, orientada a la publicación de avisos, eventos y comunicaciones internas, con acceso segmentado según el tipo de usuario.',
      'Implementé integraciones con n8n y servicios de AWS en una aplicación interna, automatizando flujos y conectando diferentes herramientas y servicios.',
    ],
    closingNote: null,
    technicalParticipation:
      'Colaboración en la evaluación de tareas, discusión de alternativas de implementación y propuestas de soluciones técnicas.',
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
  },
  {
    id: 'kium',
    name: 'Kium',
    role: 'Desarrollador de producto',
    summary: 'Desarrollo independiente - Kium.',
    thumbnail: kiumSmall,
    context: 'Kium · Desarrollo independiente',
    period: 'Enero de 2026 – Septiembre de 2026',
    duration: '9 meses',
    location: null,
    intro: [
      'Producto propio, desarrollado de manera independiente.',
      'Diseño y desarrollo de una plataforma de gestión de negocio y ventas orientada a emprendedores, con aplicación móvil Android y plataforma web.',
    ],
    responsibilities: [
      'Desarrollo de la plataforma web para la gestión de productos, stock, ventas y estadísticas.',
      'Implementación de servicios Backend y API GraphQL para la gestión e integración de información.',
      'Desarrollo de una aplicación Android complementaria y funcionalidades de sincronización entre plataformas.',
    ],
    closingNote:
      'El producto fue concebido con una orientación comercial, con el objetivo de ofrecer una solución SaaS para pequeños negocios.',
    technicalParticipation: null,
    stack: ['React', 'Node.js', 'NestJS', 'GraphQL', 'Kotlin', 'Jetpack Compose'],
  },
]
