import { useCallback, useReducer } from 'react'
import { AmbientGlow } from './components/AmbientGlow'
import { Carousel } from './components/Carousel/Carousel'
import { Header } from './components/Header'
import { ModalContent } from './components/Modal/ModalContent'
import { ModalShell } from './components/Modal/ModalShell'
import { experience } from './data/experience'
import { projects } from './data/projects'
import type { SectionId } from './types'

type ModalState =
  | { open: false }
  | { open: true; section: SectionId; projectId: string | null; experienceId: string | null }

type Action =
  | { type: 'OPEN'; section: SectionId }
  | { type: 'SELECT_PROJECT'; id: string }
  | { type: 'SELECT_EXPERIENCE'; id: string }
  | { type: 'BACK' }
  | { type: 'SWITCH_SECTION'; section: SectionId }
  | { type: 'CLOSE' }

function modalReducer(state: ModalState, action: Action): ModalState {
  switch (action.type) {
    case 'OPEN':
      return { open: true, section: action.section, projectId: null, experienceId: null }
    case 'SELECT_PROJECT':
      return state.open ? { ...state, projectId: action.id, experienceId: null } : state
    case 'SELECT_EXPERIENCE':
      return state.open ? { ...state, experienceId: action.id, projectId: null } : state
    case 'BACK':
      return state.open ? { ...state, projectId: null, experienceId: null } : state
    case 'SWITCH_SECTION':
      return { open: true, section: action.section, projectId: null, experienceId: null }
    case 'CLOSE':
      return { open: false }
  }
}

export default function App() {
  const [modal, dispatch] = useReducer(modalReducer, { open: false })
  const close = useCallback(() => dispatch({ type: 'CLOSE' }), [])

  const detailName = modal.open
    ? modal.projectId
      ? (projects.find((item) => item.id === modal.projectId)?.name ?? null)
      : modal.experienceId
        ? (experience.find((item) => item.id === modal.experienceId)?.name ?? null)
        : null
    : null

  return (
    <>
      <div className="relative isolate flex min-h-dvh flex-col justify-center">
        <AmbientGlow />
        <Header />
        <div className="[&>main]:min-h-0">
          <Carousel onOpen={(section) => dispatch({ type: 'OPEN', section })} />
        </div>
      </div>
      {modal.open && (
        <ModalShell
          backLabel={modal.experienceId ? 'Volver a Experiencia' : 'Volver a Proyectos'}
          detailName={detailName}
          onBack={() => dispatch({ type: 'BACK' })}
          onClose={close}
          onSwitchSection={(section) => dispatch({ type: 'SWITCH_SECTION', section })}
          section={modal.section}
        >
          <ModalContent
            experienceId={modal.experienceId}
            onSelectExperience={(id) => dispatch({ type: 'SELECT_EXPERIENCE', id })}
            onSelectProject={(id) => dispatch({ type: 'SELECT_PROJECT', id })}
            projectId={modal.projectId}
            section={modal.section}
          />
        </ModalShell>
      )}
    </>
  )
}
