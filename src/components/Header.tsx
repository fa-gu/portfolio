export function Header() {
  return (
    <header className="flex h-[72px] flex-col items-center justify-center gap-1.5 sm:h-[104px] sm:gap-2 lg:items-start">
      <p className="enter-subtitle text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
        PORTFOLIO PERSONAL
      </p>
      <h1 className="enter-title whitespace-nowrap text-[clamp(26px,7vw,56px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
        Desarrollo <span className="text-accent">Frontend</span>
      </h1>
    </header>
  )
}
