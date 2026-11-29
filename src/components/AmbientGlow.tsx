export function AmbientGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="animate-ambient absolute left-[50%] top-[47%] size-[min(58vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-accent/[0.12] blur-[120px] motion-reduce:animate-none" />
      <div className="animate-ambient-orbit absolute left-[50%] top-[47%] size-[min(50vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-[52%_48%_42%_58%/58%_45%_55%_42%] bg-accent-secondary/[0.09] blur-[120px] motion-reduce:animate-none" />
    </div>
  )
}
