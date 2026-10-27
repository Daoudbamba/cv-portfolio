import HeroVisual from './HeroVisual'

const ArrowRight = ({ className = '' }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const ArrowDown = ({ className = '' }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v14M6 12l6 6 6-6" />
  </svg>
)

const MailIcon = ({ className = '' }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
  </svg>
)

export default function Hero() {
  return (
    <section id="hero" className="relative pt-28 sm:pt-32 pb-16 px-6 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at 70% 30%, #000 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, #000 20%, transparent 70%)',
          }}
        />
        <div className="absolute -top-40 -left-24 w-[440px] h-[440px] rounded-full bg-accent/[0.13] blur-[120px] animate-float" />
        <div className="absolute top-1/4 -right-16 w-[420px] h-[420px] rounded-full bg-accent2/[0.15] blur-[120px] animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-10 items-center">
        {/* Left column */}
        <div className="flex flex-col">
          <div className="hero-in mb-8" style={{ animationDelay: '0ms' }}>
            <p className="inline-flex items-center gap-2.5 border border-accent/30 bg-accent/[0.06] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              Recherche active — Alternance Data &amp; IA
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              Disponible dès maintenant · ouvert à un stage en rythme alterné
            </p>
          </div>

          <h1 className="font-serif font-semibold leading-[0.95] tracking-tight text-[3.6rem] sm:text-7xl lg:text-[5.2rem] mb-7">
            <span className="hero-line">
              <span style={{ animationDelay: '80ms' }}>Daouda</span>
            </span>
            <span className="hero-line">
              <span
                className="bg-gradient-to-r from-accent via-cyan to-accent2 bg-clip-text text-transparent"
                style={{ animationDelay: '180ms' }}
              >
                Bamba
              </span>
            </span>
          </h1>

          <div className="hero-in mb-6" style={{ animationDelay: '320ms' }}>
            <p className="flex items-center gap-4 font-mono text-base sm:text-xl uppercase tracking-[0.16em] text-paper">
              Data Engineering &amp; IA
              <span className="h-px w-12 bg-accent/70" aria-hidden="true" />
            </p>
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-muted mt-2">
              (Backend &amp; full stack en complément)
            </p>
          </div>

          <p
            className="hero-in font-sans text-base sm:text-lg leading-relaxed text-muted max-w-xl mb-10"
            style={{ animationDelay: '420ms' }}
          >
            Je conçois des applications orientées données, de la collecte et du traitement jusqu'à leur
            exploitation par l'IA : pipelines ETL, API, recherche vectorielle, tableaux de bord. En Master 1
            IA &amp; Big Data à l'ESGI Paris, j'aime transformer un problème concret en un système{' '}
            <span className="text-paper">utile, structuré et maintenable</span>.
          </p>

          {/* CTA */}
          <div className="hero-in flex flex-col sm:flex-row flex-wrap gap-3" style={{ animationDelay: '520ms' }}>
            <a href="#projects" className="btn-primary lg:px-4 lg:text-[13px]">
              Voir mes projets <ArrowRight className="btn-icon" />
            </a>
            <a href="/cv/daouda-bamba-cv.pdf" download="CV_Daouda_Bamba.pdf" className="btn-ghost lg:px-4 lg:text-[13px]">
              <ArrowDown className="btn-icon btn-icon-down" /> Télécharger mon CV
            </a>
            <a href="#contact" className="btn-ghost lg:px-4 lg:text-[13px]">
              <MailIcon /> Me contacter
            </a>
          </div>

          {/* Facts row */}
          <ul
            className="hero-in flex flex-wrap gap-x-6 gap-y-2 mt-10 pt-6 border-t border-white/10 font-mono text-xs text-muted"
            style={{ animationDelay: '620ms' }}
          >
            <li>Paris, France</li>
            <li>
              <a href="mailto:bambaame@gmail.com" className="hover:text-accent transition-colors">
                bambaame@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Daoudbamba"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                github.com/Daoudbamba ↗
              </a>
            </li>
          </ul>
        </div>

        {/* Right column: data-flow composition next to the photo (simple photo card on phones) */}
        <div className="hero-in relative" style={{ animationDelay: '260ms' }}>
          <div className="hidden sm:block">
            <HeroVisual />
          </div>

          <figure className="sm:hidden relative w-full max-w-[300px] mx-auto">
            <div
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/25 via-cyan/10 to-accent2/25 blur-3xl"
              aria-hidden="true"
            />
            <span className="absolute -inset-2 rounded-[1.6rem] border-t-2 border-r-2 border-cyan/50" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/15 bg-surface">
              <img
                src="/photo-daouda.jpg"
                alt="Portrait de Daouda Bamba"
                width="1200"
                height="1600"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden="true" />
            </div>
            <p className="absolute -top-7 right-0 font-hand text-xl text-accent -rotate-6" aria-hidden="true">
              Construire les solutions de demain
            </p>
            <figcaption className="mt-4 text-center font-mono text-[11px] tracking-widest text-muted uppercase">
              Master IA &amp; Big Data — ESGI Paris
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
