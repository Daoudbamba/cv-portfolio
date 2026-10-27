import { useRef } from 'react'
import Reveal from './Reveal'
import TechIcon from './TechIcon'
import { techRows } from '../data/tech'
import { useInView } from '../hooks/useInView'

// Each half of the track must be wider than any screen, so short rows are repeated inside it.
const MIN_ITEMS_PER_GROUP = 18

function fillGroup(items) {
  const filled = []
  while (filled.length < MIN_ITEMS_PER_GROUP) {
    items.forEach((item, i) => filled.push({ ...item, copy: filled.length >= items.length, key: `${filled.length}-${i}` }))
  }
  return filled
}

function TechCard({ item }) {
  return (
    <div
      className="marquee-item group flex items-center gap-3 shrink-0 border border-white/10 bg-surface/70 px-4 py-3
        transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out
        hover:-translate-y-1 hover:border-accent/50 hover:bg-surface hover:shadow-glow"
      data-copy={item.copy ? 'true' : undefined}
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        <TechIcon item={item} />
      </span>
      <span className="font-sans text-sm font-medium text-paper whitespace-nowrap">{item.name}</span>
    </div>
  )
}

function MarqueeRow({ row }) {
  const [ref, inView] = useInView('200px 0px')
  const trackRef = useRef(null)
  const frame = useRef(0)

  // Smoothly slows the CSS animation down on hover instead of stopping it abruptly.
  const easeRate = (target) => {
    const animation = trackRef.current?.getAnimations?.()[0]
    if (!animation) return
    cancelAnimationFrame(frame.current)
    const from = animation.playbackRate
    const start = performance.now()
    const step = (now) => {
      const p = Math.min(1, (now - start) / 450)
      animation.playbackRate = from + (target - from) * (1 - (1 - p) ** 3)
      if (p < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  const group = fillGroup(row.items)

  return (
    <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-center gap-3 md:gap-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted flex items-center gap-3">
        <span className="w-4 h-px bg-accent" aria-hidden="true" />
        {row.title}
      </p>

      <div
        ref={ref}
        className={`marquee overflow-hidden py-2 ${inView ? '' : 'is-offscreen'}`}
        aria-hidden="true"
        onPointerEnter={() => easeRate(0.15)}
        onPointerLeave={() => easeRate(1)}
      >
        <div
          ref={trackRef}
          className="marquee-track"
          data-direction={row.direction}
          style={{ '--duration': `${row.duration}s` }}
        >
          <div className="marquee-group">
            {group.map((item) => (
              <TechCard key={item.key} item={item} />
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {group.map((item) => (
              <TechCard key={`b-${item.key}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Screen readers get each technology once, without the visual duplicates */}
      <ul className="sr-only">
        {row.items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default function TechMarquee() {
  return (
    <section id="stack" className="pt-4 pb-16 px-6" aria-labelledby="stack-title">
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 mb-8">
          <h2 id="stack-title" className="eyebrow flex items-center gap-3 text-paper/90">
            Mes technologies
            <span className="w-10 h-px bg-accent/60" aria-hidden="true" />
          </h2>
          <p className="font-sans text-sm text-muted">
            Toutes ont servi dans au moins un de mes projets ou stages, détaillés plus bas.
          </p>
        </div>

        <Reveal className="flex flex-col gap-5">
          {techRows.map((row) => (
            <MarqueeRow key={row.title} row={row} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
