import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'

export function PhoneCarousel({ slides, className = '' }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  const go = useCallback(
    (dir) => {
      setIndex((i) => (i + dir + slides.length) % slides.length)
    },
    [slides.length],
  )

  useEffect(() => {
    if (paused || slides.length < 2) return
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 4800)
    return () => clearInterval(timerRef.current)
  }, [paused, slides.length])

  const active = slides[index]

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* SOS-style pulse rings (decorative) */}
      <div
        className="animate-sos-ring pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(100%,420px)] w-[min(100%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E63946]/25"
        aria-hidden
      />
      <div
        className="animate-sos-ring pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(90%,380px)] w-[min(90%,380px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2D5BFF]/20 [animation-delay:1.2s]"
        aria-hidden
      />

      <div className="animate-float-phone relative mx-auto max-w-[280px] sm:max-w-[300px]">
        {/* phone frame */}
        <div className="relative rounded-[2.35rem] border-[10px] border-[#1a1f2e] bg-[#1a1f2e] shadow-[0_25px_80px_-12px_rgba(45,91,255,0.35),0_0_0_1px_rgba(255,255,255,0.06)] ring-1 ring-white/10">
          <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" aria-hidden />
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.65rem] bg-black">
            {slides.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                  i === index ? 'z-10 opacity-100' : 'z-0 opacity-0'
                }`}
              />
            ))}
          </div>
        </div>

        {/* caption pill */}
        <div className="pointer-events-none absolute -bottom-3 left-1/2 z-30 w-[90%] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0d1321]/95 px-3 py-2 text-center shadow-lg backdrop-blur-md">
          <p className="font-display text-xs font-semibold text-white">{active.title}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{active.caption}</p>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous screen"
          onClick={() => go(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#2D5BFF]/50 hover:bg-[#2D5BFF]/20"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5" role="tablist" aria-label="App screenshots">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-[#2D5BFF]' : 'w-2 bg-white/25 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next screen"
          onClick={() => go(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#2D5BFF]/50 hover:bg-[#2D5BFF]/20"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export function AppGalleryStrip({ slides, onOpen }) {
  return (
    <div className="w-full">
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:px-0">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => onOpen(i)}
            className="group relative w-[200px] shrink-0 snap-center sm:w-[220px]"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1321] shadow-lg transition duration-300 group-hover:border-[#2D5BFF]/40 group-hover:shadow-[#2D5BFF]/10">
              <div className="relative aspect-[9/16] overflow-hidden">
                <img
                  src={s.src}
                  alt=""
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between gap-2">
                  <span className="text-left font-display text-xs font-semibold text-white">{s.title}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-[#2D5BFF]/80">
                    <ZoomIn className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function ImageLightbox({ slides, index, onClose, onNavigate }) {
  useEffect(() => {
    if (index === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNavigate(-1)
      if (e.key === 'ArrowRight') onNavigate(1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, onClose, onNavigate])

  if (index === null || !slides[index]) return null
  const slide = slides[index]

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Previous"
        onClick={() => onNavigate(-1)}
        className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-4 sm:block"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={() => onNavigate(1)}
        className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-4 sm:block"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      <div className="max-h-[90vh] max-w-lg overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
        <img src={slide.src} alt={slide.title} className="max-h-[85vh] w-full object-contain" />
        <div className="border-t border-white/10 bg-[#0d1321] px-4 py-3 text-center">
          <p className="font-display font-semibold text-white">{slide.title}</p>
          <p className="mt-1 text-sm text-slate-400">{slide.caption}</p>
        </div>
      </div>
    </div>
  )
}
