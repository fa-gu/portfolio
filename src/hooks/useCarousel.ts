import { useCallback, useEffect, useRef, useState } from 'react'

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(max, 0))

const getVisibleCount = () => {
  if (window.matchMedia('(min-width: 1024px)').matches) return 3
  if (window.matchMedia('(min-width: 640px)').matches) return 2
  return 1
}

export function useCarousel(itemCount: number, reducedMotion: boolean) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [visibleCount, setVisibleCount] = useState(getVisibleCount)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const settleTimer = useRef<number | null>(null)

  const maxIndex = Math.max(0, itemCount - visibleCount)

  const getOffsets = useCallback(() => {
    const slides = Array.from(
      viewportRef.current?.querySelectorAll<HTMLElement>('[data-slide]') ?? [],
    )
    const firstLeft = slides[0]?.offsetLeft ?? 0
    return slides.map((slide) => slide.offsetLeft - firstLeft)
  }, [])

  const setActive = useCallback(
    (next: number) => {
      const value = clamp(next, itemCount - getVisibleCount())
      indexRef.current = value
      setIndex(value)
    },
    [itemCount],
  )

  const scrollToIndex = useCallback(
    (next: number, behavior: ScrollBehavior) => {
      const offsets = getOffsets()
      const value = clamp(next, offsets.length - getVisibleCount())
      viewportRef.current?.scrollTo({ left: offsets[value] ?? 0, behavior })
      setActive(value)
    },
    [getOffsets, setActive],
  )

  // Un único punto de commit después de cualquier scroll (usuario o programa).
  const finishScroll = useCallback(() => {
    if (settleTimer.current !== null) {
      window.clearTimeout(settleTimer.current)
      settleTimer.current = null
    }
    const viewport = viewportRef.current
    if (!viewport) return
    const offsets = getOffsets()
    const step = offsets[1] ?? viewport.clientWidth
    setActive(Math.round(viewport.scrollLeft / step))
  }, [getOffsets, setActive])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const onScroll = () => {
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current)
      settleTimer.current = window.setTimeout(finishScroll, 120)
    }

    viewport.addEventListener('scroll', onScroll, { passive: true })
    viewport.addEventListener('scrollend', finishScroll)

    return () => {
      viewport.removeEventListener('scroll', onScroll)
      viewport.removeEventListener('scrollend', finishScroll)
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current)
    }
  }, [finishScroll])

  useEffect(() => {
    const media = [window.matchMedia('(min-width: 640px)'), window.matchMedia('(min-width: 1024px)')]
    const update = () => {
      const count = getVisibleCount()
      setVisibleCount(count)
      const value = clamp(indexRef.current, itemCount - count)
      setActive(value)
      window.requestAnimationFrame(() => scrollToIndex(value, 'auto'))
    }
    media.forEach((item) => item.addEventListener('change', update))
    return () => media.forEach((item) => item.removeEventListener('change', update))
  }, [itemCount, scrollToIndex, setActive])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    let lastWidth = viewport.clientWidth
    const observer = new ResizeObserver(() => {
      if (viewport.clientWidth === lastWidth) return
      lastWidth = viewport.clientWidth
      scrollToIndex(indexRef.current, 'auto')
    })
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [scrollToIndex])

  const goTo = useCallback(
    (next: number) => scrollToIndex(next, reducedMotion ? 'auto' : 'smooth'),
    [reducedMotion, scrollToIndex],
  )

  // Tras un arrastre el snap nativo no siempre se reasienta: lo forzamos al índice más cercano.
  const snapToCurrent = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const offsets = getOffsets()
    const step = offsets[1] ?? viewport.clientWidth
    goTo(Math.round(viewport.scrollLeft / step))
  }, [getOffsets, goTo])

  return { viewportRef, index, maxIndex, goTo, snapToCurrent }
}
