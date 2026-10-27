import { useReveal } from '../hooks/useReveal'

// Vertical timeline whose line "draws" itself when it enters the viewport.
export function Timeline({ children }) {
  const [ref, visible] = useReveal()
  return (
    <ol ref={ref} className="relative pl-8 sm:pl-12">
      <span className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
      <span
        className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-cyan to-accent2 origin-top transition-transform duration-[1400ms] ease-out"
        style={{ transform: `scaleY(${visible ? 1 : 0})` }}
        aria-hidden="true"
      />
      {children}
    </ol>
  )
}

export function TimelineItem({ period, current, title, org, children, index = 0 }) {
  const [ref, visible] = useReveal()
  return (
    <li
      ref={ref}
      className={`relative pb-12 last:pb-0 transition-[opacity,transform] duration-700 ease-out ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'
      }`}
      style={{ transitionDelay: visible ? `${index * 90}ms` : '0ms' }}
    >
      <span
        className={`absolute -left-8 sm:-left-12 top-1.5 flex h-[15px] w-[15px] sm:h-[23px] sm:w-[23px] items-center justify-center rounded-full border bg-ink ${
          current ? 'border-accent' : 'border-white/30'
        }`}
        aria-hidden="true"
      >
        <span className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full ${current ? 'bg-accent node-pulse' : 'bg-white/50'}`} />
      </span>

      <p className="font-mono text-xs text-accent mb-2">
        {period}
        {current && <span className="ml-3 text-paper/80">— en cours</span>}
      </p>
      <h3 className="font-serif text-2xl font-semibold text-paper leading-snug">{title}</h3>
      <p className="font-mono text-xs text-muted mt-1.5 mb-5">{org}</p>
      {children}
    </li>
  )
}
