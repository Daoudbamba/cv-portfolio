const stats = [
  { value: '2', label: 'Stages' },
  { value: '20+', label: 'Projets' },
  { value: '2 ans', label: 'Formation' },
  { value: '1s / 3s', label: 'Rythme' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[420px] h-[420px] rounded-full bg-accent/20 blur-[110px] animate-float" />
        <div className="absolute top-1/3 -right-10 w-[380px] h-[380px] rounded-full bg-accent2/20 blur-[110px] animate-float-slow" />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-16 items-end">
        {/* Left column */}
        <div className="flex flex-col">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>Disponible — Alternance 24 mois, sept. 2026</span>
          </div>

          <h1 className="font-serif font-semibold leading-[0.95] tracking-tight text-6xl sm:text-7xl lg:text-8xl mb-6">
            Daouda
            <br />
            <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
              Bamba
            </span>
          </h1>

          <p className="font-mono text-sm uppercase tracking-[0.15em] text-muted mb-2">
            Développeur Full-Stack — Data &amp; IA
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-dim mb-6">
            Master 1 IA &amp; Big Data — ESGI Paris
          </p>

          <p className="font-serif text-lg leading-relaxed text-muted max-w-lg mb-10">
            Expérience concrète avec des architectures backend complexes (Rust/Axum,
            double base de données, WebSocket, RBAC, JWT) et une appétence forte pour
            l'analyse de données. Passionné par le machine learning, les LLMs et les
            systèmes data-driven.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-baseline gap-10 pt-6 border-t border-white/10 mb-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-2xl font-semibold text-paper">{stat.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-dim mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-8">
            <a
              href="mailto:bambaame@gmail.com"
              className="inline-flex items-center gap-2 bg-accent text-ink font-mono text-sm font-semibold px-7 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              Me contacter <span>↗</span>
            </a>
            <a
              href="/cv/daouda-bamba-cv.pdf"
              download
              className="font-mono text-sm text-paper border-b border-white/30 hover:border-accent hover:text-accent transition-colors pb-0.5"
            >
              Télécharger CV ↓
            </a>
            <a
              href="https://github.com/Daoudbamba"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-paper border-b border-white/30 hover:border-accent hover:text-accent transition-colors pb-0.5"
            >
              GitHub ↗
            </a>
          </div>

          {/* Contact info row */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-12 font-mono text-xs text-dim">
            <span>Paris, France</span>
            <span>+33 7 69 60 76 44</span>
            <a href="mailto:bambaame@gmail.com" className="hover:text-accent transition-colors">
              bambaame@gmail.com
            </a>
          </div>
        </div>

        {/* Right column: photo */}
        <div className="flex flex-col items-center lg:items-end">
          <div className="relative w-full max-w-[340px] mb-10 lg:mb-6">
            <div className="relative aspect-[4/5] bg-white/[0.03] overflow-hidden">
              <img
                src="/photo-daouda.jpg"
                alt="Daouda Bamba"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextElementSibling.style.display = 'flex'
                }}
              />
              <div
                className="absolute inset-0 hidden items-center justify-center px-6 text-center bg-surface"
                style={{ display: 'none' }}
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-dim">
                  Place ta photo dans public/photo-daouda.jpg
                </span>
              </div>

              {/* Corner marks */}
              <div className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-accent" />
              <div className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-accent" />
              <div className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-accent" />
              <div className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-accent" />
            </div>

            {/* Floating identity card — instant "who is this" */}
            <div className="absolute -bottom-8 -left-6 sm:-left-10 bg-surface/95 backdrop-blur border border-white/10 px-5 py-4 shadow-glow max-w-[230px]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                Daouda Bamba
              </p>
              <p className="font-serif text-sm text-paper leading-snug">
                Dév. Full-Stack — Data &amp; IA
              </p>
            </div>
          </div>
          <p className="font-mono text-[11px] tracking-widest text-dim mt-6 lg:mt-2">
            Paris, France — ESGI
          </p>
        </div>
      </div>

      {/* Page marker */}
      <div className="max-w-6xl mx-auto flex items-center justify-between mt-20 pt-6 border-t border-white/10 font-mono text-[11px] uppercase tracking-widest text-dim">
        <span>01 — Introduction</span>
        <span>Scroll ↓</span>
      </div>
    </section>
  )
}
