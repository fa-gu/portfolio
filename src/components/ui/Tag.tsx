export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-line bg-surface px-2 py-1 text-xs text-muted">
      {children}
    </span>
  )
}
