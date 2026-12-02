import abstractBg from '../../assets/images/abstract-bg.png'
import type { SectionId } from '../../types'
import { Header } from '../Header'
import { SectionList } from './SectionList'

type Props = {
  onOpen: (section: SectionId) => void
}

export function Hero({ onOpen }: Props) {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-[1200px] flex-col justify-center px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden lg:hidden"
      >
        <img
          alt=""
          className="absolute top-0 left-1/2 h-[min(820px,90vh)] w-[100vw] max-w-none -translate-x-1/2 object-cover object-[54%_55%] opacity-[0.28] [-webkit-mask-image:radial-gradient(ellipse_62%_60%_at_54%_64%,black_18%,transparent_85%)] [mask-image:radial-gradient(ellipse_62%_60%_at_54%_64%,black_18%,transparent_85%)] sm:top-[60px] sm:h-[min(900px,90vh)] sm:object-[56%_55%] sm:opacity-[0.27] sm:[-webkit-mask-image:radial-gradient(ellipse_68%_62%_at_56%_72%,black_18%,transparent_86%)] sm:[mask-image:radial-gradient(ellipse_68%_62%_at_56%_72%,black_18%,transparent_86%)]"
          decoding="async"
          height={1402}
          src={abstractBg}
          width={1122}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[640px] flex-col gap-8 lg:mx-0 lg:max-w-none">
        <Header />
        <SectionList onOpen={onOpen} />
      </div>

      <div aria-hidden="true" className="relative z-10 hidden items-center justify-center lg:flex">
        <img
          alt=""
          className="pointer-events-none h-auto max-h-[min(72vh,640px)] w-full max-w-[520px] select-none object-contain opacity-[0.85]"
          decoding="async"
          height={1402}
          src={abstractBg}
          width={1122}
        />
      </div>
    </main>
  )
}
