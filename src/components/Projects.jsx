import { useEffect } from 'react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import RagIllustration from './RagIllustration'
import { projects } from '../data/projects'
import { trackSpotlight } from '../hooks/useInView'

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

function ProjectLinks({ project, large = false }) {
  const size = large ? 'min-h-[44px] px-5' : 'min-h-[40px] px-4'
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-primary ${size} text-xs`}
          aria-label={`Voir le projet ${project.name} (nouvel onglet)`}
        >
          Voir le projet <span className="btn-icon" aria-hidden="true">↗</span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-ghost ${size} text-xs`}
          aria-label={`Voir le code de ${project.name} sur GitHub (nouvel onglet)`}
        >
          <GitHubIcon /> Voir le code <span className="btn-icon" aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

function Status({ status }) {
  const ongoing = status === 'en-cours'
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest ${
        ongoing ? 'text-accent' : 'text-dim'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${ongoing ? 'bg-accent' : 'bg-dim'}`} aria-hidden="true" />
      {ongoing ? 'En cours' : 'Terminé'}
    </span>
  )
}

function TechBadges({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tech.map((t) => (
        <li key={t} className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  )
}

function DashboardPreview({ project }) {
  return (
    <div className="relative h-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#F7F2E8]">
      <img
        src={project.image}
        alt={project.imageAlt}
        width="1200"
        height="1483"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top transition-[object-position] duration-[2400ms] ease-in-out group-hover:object-bottom"
      />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden="true" />
      <p className="absolute bottom-2 left-3 font-mono text-[10px] text-paper/90">
        Capture réelle du tableau de bord
      </p>
    </div>
  )
}

function FeaturedProject({ project, reverse }) {
  return (
    <article
      id={`project-${project.id}`}
      onPointerMove={trackSpotlight}
      className="card spotlight group overflow-hidden grid lg:grid-cols-2 hover:border-accent/40 hover:shadow-glow"
    >
      <div className={`relative border-b lg:border-b-0 border-white/10 ${reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'}`}>
        {project.id === 'rag-assistant' ? <RagIllustration /> : <DashboardPreview project={project} />}
      </div>

      <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col">
        <div className="flex items-center justify-between gap-4 mb-4">
          <p className="eyebrow">{project.category}</p>
          <Status status={project.status} />
        </div>
        <h3 className="font-serif text-3xl font-semibold text-paper mb-6">{project.name}</h3>

        <dl className="grid gap-4 mb-6 font-sans text-[15px] leading-relaxed">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-dim mb-1">Problème</dt>
            <dd className="text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-dim mb-1">Solution</dt>
            <dd className="text-muted">{project.solution}</dd>
          </div>
        </dl>

        <ul className="flex flex-col gap-2 mb-7 font-sans text-sm text-paper/90">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="text-accent shrink-0" aria-hidden="true">→</span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-6">
          <TechBadges tech={project.tech} />
          <ProjectLinks project={project} large />
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }) {
  return (
    <article
      id={`project-${project.id}`}
      onPointerMove={trackSpotlight}
      className="card spotlight group flex flex-col h-full overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
    >
      {project.image && (
        <div className="relative h-44 overflow-hidden border-b border-white/10 bg-white/[0.03]">
          <img
            src={project.image}
            alt={`Aperçu du projet ${project.name}`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            onError={(e) => {
              e.currentTarget.parentElement.style.display = 'none'
            }}
          />
        </div>
      )}

      <div className="relative flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-serif text-xl font-semibold text-paper">{project.name}</h3>
          <Status status={project.status} />
        </div>
        <p className="font-sans text-[15px] text-muted leading-relaxed mb-5 flex-1">{project.description}</p>
        <div className="flex flex-col gap-5">
          <TechBadges tech={project.tech} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  useEffect(() => {
    let timeout
    function handleHighlight(e) {
      const ids = e.detail?.ids || []
      const els = ids.map((id) => document.getElementById(`project-${id}`)).filter(Boolean)
      if (els.length === 0) return

      els[0].scrollIntoView({ behavior: 'smooth', block: 'center' })
      els.forEach((el) => el.classList.add('project-highlight'))
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        els.forEach((el) => el.classList.remove('project-highlight'))
      }, 1700)
    }

    window.addEventListener('portfolio:highlight-projects', handleHighlight)
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('portfolio:highlight-projects', handleHighlight)
    }
  }, [])

  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 px-6 border-t border-white/5" aria-labelledby="projects-title">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionTitle number="03 — Projets" id="projects-title">
            Ce que j'ai construit
          </SectionTitle>
          <a
            href="https://github.com/Daoudbamba"
            target="_blank"
            rel="noopener noreferrer"
            className="-mt-8 mb-12 sm:mt-0 sm:mb-14 font-mono text-xs text-muted hover:text-accent transition-colors border-b border-white/20 hover:border-accent pb-0.5"
          >
            Tous mes dépôts sur GitHub ↗
          </a>
        </div>

        <div className="flex flex-col gap-8">
          {featured.map((project, i) => (
            <Reveal key={project.id}>
              <FeaturedProject project={project} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mt-20 mb-8 flex items-center gap-3">
          <span className="w-4 h-px bg-accent" aria-hidden="true" />
          Autres projets — IA, data et développement web
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 80} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
