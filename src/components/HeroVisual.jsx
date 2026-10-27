import { useEffect, useRef } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView'

// Composition drawn on a 640 × 520 grid: node positions are percentages of it, the SVG uses the same viewBox.
const W = 640
const H = 520

const nodes = [
  { id: 'ingestion', x: 70, y: 70, label: ['Ingestion', 'des données'], tone: 'cyan', icon: 'db' },
  { id: 'transform', x: 185, y: 128, label: ['Transformation', '& traitement'], tone: 'cyan', icon: 'gear' },
  { id: 'storage', x: 280, y: 96, label: ['Stockage', 'PostgreSQL · MongoDB'], tone: 'violet', icon: 'db', labelTop: true },
  { id: 'ai', x: 78, y: 318, label: ['Assistant IA', '(RAG / Agents LLM)'], tone: 'accent', icon: 'brain', big: true },
  { id: 'viz', x: 300, y: 318, label: ['Analyse &', 'Visualisation'], tone: 'violet', icon: 'chart' },
]

const links = [
  'M98 70 C 130 70, 140 128, 157 128',
  'M213 128 C 236 128, 236 96, 252 96',
  'M280 124 C 280 200, 232 200, 222 268',
  'M112 318 L 160 318',
  'M262 318 L 270 318',
]

const icons = {
  db: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 9a2.5 2.5 0 0 0 .5 4.5A2.5 2.5 0 0 0 8 17a2 2 0 0 0 3.5 1.3V5.2A2.4 2.4 0 0 0 9.5 4z" />
      <path d="M14.5 4A2.5 2.5 0 0 1 17 6.5 2.5 2.5 0 0 1 19 9a2.5 2.5 0 0 1-.5 4.5A2.5 2.5 0 0 1 16 17a2 2 0 0 1-3.5 1.3V5.2A2.4 2.4 0 0 1 14.5 4z" />
      <path d="M8 9.5h2M14 12h2M8 13.5h1.5" />
    </>
  ),
  chart: <path d="M4 20h16M7 16v-3M11 16V9M15 16v-5M19 16V6" />,
}

const tones = {
  cyan: { border: 'border-cyan/60', text: 'text-cyan', glow: 'shadow-[0_0_28px_-4px_rgba(56,189,248,0.55)]' },
  accent: { border: 'border-accent/70', text: 'text-accent', glow: 'shadow-[0_0_34px_-2px_rgba(45,212,167,0.6)]' },
  violet: { border: 'border-accent2/60', text: 'text-accent2', glow: 'shadow-[0_0_28px_-4px_rgba(139,124,255,0.55)]' },
}

// The icon (not the whole block) is centred on the node coordinates so the links meet it exactly.
function Node({ node }) {
  const tone = tones[node.tone]
  const size = node.big ? 13 : 9.5
  const position = node.labelTop
    ? { left: `${(node.x / W) * 100}%`, bottom: `${((H - node.y) / H) * 100}%`, marginBottom: `-${size / 2}cqw` }
    : { left: `${(node.x / W) * 100}%`, top: `${(node.y / H) * 100}%`, marginTop: `-${size / 2}cqw` }
  return (
    <div className={`absolute flex items-center -translate-x-1/2 ${node.labelTop ? 'flex-col-reverse' : 'flex-col'}`} style={position}>
      <div
        className={`relative flex items-center justify-center rounded-[22%] border bg-[#08111c]/95 ${tone.border} ${tone.text} ${tone.glow}`}
        style={{ width: `${size}cqw`, height: `${size}cqw` }}
      >
        <svg
          className="w-[55%] h-[55%]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[node.icon]}
        </svg>
      </div>
      <p className="my-[1.6cqw] text-center font-sans text-[max(10px,2cqw)] leading-tight text-paper/90 whitespace-nowrap">
        {node.label[0]}
        <br />
        <span className="text-muted">{node.label[1]}</span>
      </p>
    </div>
  )
}

// Small "dashboard" card in the middle of the flow.
function MiniDashboard() {
  return (
    <div
      className="absolute rounded-[1.8cqw] border border-cyan/50 bg-[#0a1626]/95 p-[1.6cqw] shadow-[0_0_40px_-6px_rgba(56,189,248,0.5)]"
      style={{ left: `${(160 / W) * 100}%`, top: `${(270 / H) * 100}%`, width: `${(102 / W) * 100}%`, height: `${(96 / H) * 100}%` }}
    >
      <div className="flex items-center gap-[1cqw] mb-[1.4cqw]">
        <span className="w-[1.2cqw] h-[1.2cqw] rounded-full bg-cyan/80" />
        <span className="h-[0.8cqw] w-1/2 rounded bg-cyan/50" />
      </div>
      <div className="flex flex-col gap-[1cqw]">
        <span className="h-[0.8cqw] w-[85%] rounded bg-white/25" />
        <span className="h-[0.8cqw] w-[65%] rounded bg-white/15" />
        <span className="h-[0.8cqw] w-[75%] rounded bg-white/20" />
      </div>
      <div className="mt-[1.6cqw] flex items-end gap-[0.8cqw] h-[3.2cqw]">
        {[45, 70, 55, 90, 65].map((h, i) => (
          <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-accent2/70 to-cyan/80" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  )
}

export default function HeroVisual() {
  const [ref, inView] = useInView()
  const svgRef = useRef(null)
  const animate = !prefersReducedMotion()

  // SMIL particles: paused when the hero leaves the screen.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg?.pauseAnimations) return
    if (inView) svg.unpauseAnimations()
    else svg.pauseAnimations()
  }, [inView])

  return (
    <div ref={ref} className="relative w-full max-w-[640px] mx-auto aspect-[640/520] [container-type:inline-size]">
      {/* Glow */}
      <div
        className="absolute right-0 top-[8%] w-[60%] h-[80%] rounded-full bg-gradient-to-tr from-accent/25 via-cyan/15 to-accent2/25 blur-3xl"
        aria-hidden="true"
      />

      {/* Photo */}
      <figure
        className="absolute right-0 top-[14%] w-[45%] aspect-[3/4]"
      >
        <span className="absolute -inset-[3%] rounded-[1.6rem] border-t-2 border-r-2 border-cyan/50" aria-hidden="true" />
        <span className="absolute -inset-[3%] rounded-[1.6rem] border-b-2 border-l-2 border-accent2/40" aria-hidden="true" />
        <div className="relative h-full overflow-hidden rounded-[1.25rem] border border-white/15 bg-surface shadow-[0_30px_80px_-20px_rgba(45,212,167,0.35)]">
          <img
            src="/photo-daouda.jpg"
            alt="Portrait de Daouda Bamba"
            width="1200"
            height="1600"
            fetchpriority="high"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" aria-hidden="true" />
        </div>
        <figcaption className="absolute bottom-[4%] inset-x-0 text-center font-mono text-[max(9px,1.6cqw)] uppercase tracking-widest text-paper/90">
          Master IA &amp; Big Data · ESGI
        </figcaption>
      </figure>

      {/* Handwritten note */}
      <p
        className="absolute right-[3%] top-0 font-hand text-[max(15px,3.4cqw)] leading-[0.95] text-accent -rotate-[6deg]"
        aria-hidden="true"
      >
        Construire les solutions
        <br />
        de demain
        <svg className="block mt-1 w-full h-3" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M2 8 C 30 2, 60 2, 98 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </p>

      {/* Data flow */}
      <div className="absolute inset-0" aria-hidden="true">
        <svg ref={svgRef} className="absolute inset-0 w-full h-full overflow-visible" viewBox={`0 0 ${W} ${H}`}>
          <defs>
            <linearGradient id="flow" x1="0" x2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#8B7CFF" />
            </linearGradient>
          </defs>
          {/* Frame around the flow, like a circuit board */}
          <path
            d="M20 30 L 20 12 Q 20 4 28 4 L 360 4 M 20 230 L 20 470 Q 20 480 30 480 L 350 480"
            fill="none"
            stroke="rgba(56,189,248,0.25)"
            strokeWidth="1"
          />
          {links.map((d, i) => (
            <g key={d}>
                            <path d={d} fill="none" stroke="url(#flow)" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" style={{ filter: 'drop-shadow(0 0 3px rgba(56,189,248,0.7))' }} />
              {animate && (
                <circle r="3" fill="#7DE3FF" style={{ filter: 'drop-shadow(0 0 4px #38BDF8)' }}>
                  <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          ))}
          {/* Floating squares */}
          {[
            [130, 40, 7, '#2DD4A7'],
            [250, 220, 6, '#38BDF8'],
            [40, 200, 5, '#8B7CFF'],
            [345, 430, 9, '#2DD4A7'],
            [120, 440, 6, '#38BDF8'],
          ].map(([x, y, s, c]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={s} height={s} fill={c} opacity="0.55" rx="1" />
          ))}
        </svg>

        {nodes.map((n) => (
          <Node key={n.id} node={n} />
        ))}
        <MiniDashboard />
      </div>
    </div>
  )
}
