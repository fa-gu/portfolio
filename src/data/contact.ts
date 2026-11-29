import type { ContactItem } from '../types'

export const contact: ContactItem[] = [
  {
    kind: 'email',
    label: 'Correo electrónico',
    value: 'facundonahuelg26@gmail.com',
    href: 'mailto:facundonahuelg26@gmail.com',
    icon: 'mail',
  },
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/fa-gu',
    href: 'https://www.linkedin.com/in/fa-gu',
    icon: 'linkedin',
  },
  {
    kind: 'github',
    label: 'GitHub',
    value: 'https://github.com/fa-gu',
    href: 'https://github.com/fa-gu',
    icon: 'github',
  },
  {
    kind: 'phone',
    label: 'Teléfono',
    value: '+54 9 3408 685349',
    href: 'tel:+5493408685349',
    icon: 'phone',
  },
]
