import { useInView } from '../hooks/useInView'

// Purely illustrative animation of the RAG flow: document → chunks → vectors → retrieval.
const dots = [
  [18, 22], [42, 14], [64, 30], [30, 48], [56, 56], [78, 44], [22, 74], [48, 82], [72, 72], [86, 18],
]
const hits = [3, 4]
const phases = ['Découper', 'Vectoriser', 'Retrouver', 'Répondre']

export default function RagIllustration() {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`rag-scene relative h-full min-h-[300px] lg:min-h-[460px] overflow-hidden bg-[#0A1018] flex flex-col ${
        inView ? '' : 'is-offscreen'
      }`}
      role="img"
      aria-label="Schéma animé : un document est découpé en fragments, transformés en vecteurs ; une question retrouve les fragments les plus proches pour produire une réponse qui cite ses sources."
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />

      <ol className="relative flex flex-wrap gap-x-4 gap-y-1 px-5 sm:px-8 pt-5 sm:pt-7 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-dim" aria-hidden="true">
        {phases.map((p, i) => (
          <li key={p}>
            <span className="text-accent">{i + 1}</span> {p}
          </li>
        ))}
      </ol>

      <div
        className="relative flex-1 grid grid-cols-[0.8fr_1fr_1.15fr] gap-4 sm:gap-7 items-center px-5 sm:px-8 lg:px-10 py-6"
        aria-hidden="true"
      >
        {/* 1. Document */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative w-14 h-[72px] sm:w-20 sm:h-[100px] border border-white/25 bg-white/[0.04] p-2.5 sm:p-3.5 flex flex-col gap-1.5 sm:gap-2">
            <span className="absolute top-0 right-0 w-3.5 h-3.5 sm:w-5 sm:h-5 border-l border-b border-white/25 bg-[#0A1018]" />
            {[80, 60, 72, 50, 66, 74].map((w, i) => (
              <span key={i} className="h-[3px] bg-white/30" style={{ width: `${w}%` }} />
            ))}
          </div>
          <span className="font-mono text-[10px] text-muted">document.pdf</span>
        </div>

        {/* 2. Chunks */}
        <div className="flex flex-col gap-2 sm:gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`rag-chunk flex items-center gap-2 border px-2 py-1.5 sm:py-2 ${
                i === 1 || i === 2 ? 'border-accent/50 bg-accent/[0.08]' : 'border-accent/25 bg-accent/[0.04]'
              }`}
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <span className="font-mono text-[9px] sm:text-[10px] text-accent">#{i + 1}</span>
              <span className="h-[3px] flex-1 bg-accent/40" />
            </div>
          ))}
          <span className="font-mono text-[10px] text-muted text-center mt-1">fragments</span>
        </div>

        {/* 3. Vector space + retrieval */}
        <div className="flex flex-col gap-2.5">
          <div className="relative aspect-square w-full max-w-[220px] mx-auto border border-accent2/30 bg-accent2/[0.04]">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {hits.map((h) => (
                <line
                  key={h}
                  className="rag-hit"
                  x1="50"
                  y1="100"
                  x2={dots[h][0]}
                  y2={dots[h][1]}
                  stroke="#2DD4A7"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
              ))}
              {dots.map(([x, y], i) => (
                <circle
                  key={i}
                  className="rag-dot"
                  style={{ animationDelay: `${0.12 * i}s`, transformBox: 'fill-box', transformOrigin: 'center' }}
                  cx={x}
                  cy={y}
                  r={hits.includes(i) ? 3.4 : 2.3}
                  fill={hits.includes(i) ? '#2DD4A7' : '#8B7CFF'}
                />
              ))}
            </svg>
            <span className="absolute top-1.5 left-2 font-mono text-[9px] sm:text-[10px] text-accent2">pgvector</span>
          </div>
          <div className="rag-query mx-auto flex items-center justify-center gap-1.5 border border-white/15 bg-ink/80 px-2.5 py-1.5">
            <span className="font-mono text-[9px] sm:text-[10px] text-paper">question → réponse</span>
            <span className="font-mono text-[9px] sm:text-[10px] text-accent">[#2][#3]</span>
          </div>
        </div>
      </div>

      <p className="relative px-5 sm:px-8 pb-4 font-mono text-[10px] text-muted">
        Illustration du fonctionnement, pas une démo en direct
      </p>
    </div>
  )
}
