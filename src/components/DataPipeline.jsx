import { useEffect, useState } from 'react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { useInView, prefersReducedMotion } from '../hooks/useInView'

const icon = {
  sources: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 15.5h5" />
    </>
  ),
  ingestion: <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />,
  transformation: (
    <>
      <path d="M4 6h16l-6 7v5l-4 2v-7z" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  ai: <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7zM19 16l.6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6z" />,
  results: <path d="M4 20h16M7 16v-4M11.5 16V8M16 16v-6M19.5 6l-4 3-3-2-4.5 3" />,
}

// Each step is grounded in what my projects actually do (see the project cards below).
const steps = [
  {
    id: 'sources',
    title: 'Sources',
    short: 'Fichiers, documents, API',
    detail:
      "Les données de départ : le classeur Excel des taux de chômage publié par l'INSEE, des documents PDF ou texte à interroger, des réponses d'API externes.",
    tech: ['Excel / CSV', 'PDF', 'API REST'],
    projects: ['Observatoire du chômage', 'Assistant RAG'],
  },
  {
    id: 'ingestion',
    title: 'Ingestion',
    short: 'Collecte et chargement',
    detail:
      "Télécharger la dernière publication, extraire le texte des documents envoyés, puis faire entrer le flux dans l'application via une API.",
    tech: ['Python', 'FastAPI', 'pypdf'],
    projects: ['Observatoire du chômage', 'Assistant RAG'],
  },
  {
    id: 'transformation',
    title: 'Transformation',
    short: 'Nettoyage et structure',
    detail:
      "Nettoyer et typer les séries (région, département, trimestre, taux), découper les textes en fragments puis calculer leurs embeddings.",
    tech: ['pandas', 'NumPy', 'Embeddings'],
    projects: ['Observatoire du chômage', 'Assistant RAG'],
  },
  {
    id: 'storage',
    title: 'Stockage',
    short: 'Bases relationnelles et vectorielles',
    detail:
      'Insérer les données dans PostgreSQL (upsert idempotent des séries), stocker les vecteurs avec pgvector, ou des documents dans MongoDB selon le besoin.',
    tech: ['PostgreSQL', 'pgvector', 'MongoDB'],
    projects: ['Observatoire du chômage', 'Assistant RAG', 'EpiTalk'],
  },
  {
    id: 'ai',
    title: 'Recherche & IA',
    short: 'Contexte, modèles, LLM',
    detail:
      'Recherche vectorielle des fragments les plus proches de la question, puis génération de la réponse par un LLM à partir de ce contexte. Côté machine learning : entraînement et évaluation de modèles de classification.',
    tech: ['Recherche vectorielle', 'LLM', 'scikit-learn'],
    projects: ['Assistant RAG', "Prédiction d'attrition", 'Agent de candidature'],
  },
  {
    id: 'results',
    title: 'Résultats',
    short: 'Réponse ou visualisation',
    detail:
      'Restituer le résultat : une réponse qui cite ses sources, un tableau de bord interactif (carte, courbes, classements) ou une prédiction servie par API.',
    tech: ['Next.js', 'Recharts', 'API REST'],
    projects: ['Assistant RAG', 'Observatoire du chômage', "Prédiction d'attrition"],
  },
]

const AUTOPLAY_MS = 3200

function StepIcon({ id }) {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon[id]}
    </svg>
  )
}

function Connector({ lit }) {
  return (
    <div
      className="pipe-link relative shrink-0 w-1.5 h-8 ml-[25px] lg:ml-0 lg:h-1.5 lg:w-auto lg:flex-1 lg:mt-[25px]"
      aria-hidden="true"
    >
      <span
        className={`absolute left-1/2 -translate-x-1/2 top-0 h-full w-px lg:left-0 lg:translate-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:h-px lg:w-full transition-colors duration-500 ${
          lit ? 'bg-accent/70' : 'bg-white/15'
        }`}
      />
      <span className="pipe-particle absolute left-0 top-0 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(45,212,167,0.6)]" />
      <span className="pipe-particle delay absolute left-0 top-0 w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(56,189,248,0.6)]" />
    </div>
  )
}

function useIsDesktop() {
  const query = '(min-width: 1024px)'
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])
  return matches
}

function StepTech({ step }) {
  return (
    <div className="flex flex-wrap gap-2">
      {step.tech.map((t) => (
        <span key={t} className="border border-accent/30 bg-accent/[0.06] px-2.5 py-1 font-mono text-xs text-accent">
          {t}
        </span>
      ))}
    </div>
  )
}

export default function DataPipeline() {
  const [ref, inView] = useInView('0px')
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const isDesktop = useIsDesktop()

  // Autoplay only on desktop: on mobile the details open inline and would make the page jump.
  useEffect(() => {
    if (!autoplay || !inView || !isDesktop || prefersReducedMotion()) return
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [autoplay, inView, isDesktop])

  const select = (i) => {
    setAutoplay(false)
    setActive((i + steps.length) % steps.length)
  }

  const step = steps[active]

  return (
    <section id="approach" className="py-24 px-6 border-t border-white/5" aria-labelledby="approach-title">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="02 — Approche" id="approach-title">
          Le parcours d'une donnée
        </SectionTitle>
        <p className="font-sans text-muted max-w-2xl -mt-8 mb-14">
          Une illustration pédagogique de la façon dont je construis mes projets data : chaque étape renvoie à
          ce que j'ai réellement mis en œuvre. Sélectionnez une étape pour la détailler.
        </p>

        <Reveal>
          <div ref={ref} className={`pipeline relative ${inView ? '' : 'is-offscreen'}`}>
            <ol className="flex flex-col lg:flex-row lg:items-start" aria-label="Étapes du pipeline de données">
              {steps.map((s, i) => {
                const isActive = i === active
                const done = i < active
                return (
                  <li key={s.id} className={`flex flex-col lg:flex-row lg:items-start ${i < steps.length - 1 ? 'lg:flex-1' : ''}`}>
                    <div className="lg:w-[118px] lg:shrink-0">
                      <button
                        type="button"
                        onClick={() => select(i)}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && select(i)}
                        aria-pressed={isDesktop ? isActive : undefined}
                        aria-expanded={isDesktop ? undefined : isActive}
                        aria-controls={isDesktop ? 'pipeline-detail' : undefined}
                        className="group flex lg:flex-col items-center lg:items-center gap-4 lg:gap-3 text-left lg:text-center w-full"
                      >
                        <span
                          className={`relative flex items-center justify-center w-[52px] h-[52px] shrink-0 border transition-all duration-500 ${
                            isActive
                              ? 'border-accent bg-accent/15 text-accent node-pulse'
                              : done
                                ? 'border-accent/40 bg-accent/[0.05] text-accent/80'
                                : 'border-white/15 bg-surface text-muted group-hover:border-white/40 group-hover:text-paper'
                          }`}
                        >
                          <StepIcon id={s.id} />
                          <span className="absolute -top-2 -right-2 bg-ink px-1 font-mono text-[10px] text-dim">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </span>
                        <span>
                          <span
                            className={`block font-sans text-sm font-semibold transition-colors ${
                              isActive ? 'text-paper' : 'text-muted group-hover:text-paper'
                            }`}
                          >
                            {s.title}
                          </span>
                          <span className="block font-mono text-[11px] leading-snug text-muted mt-1">{s.short}</span>
                        </span>
                      </button>
                      {!isDesktop && isActive && (
                        <div className="animate-fade-in-up ml-[68px] mt-3 mb-1 flex flex-col gap-3">
                          <p className="font-sans text-sm text-muted leading-relaxed">{s.detail}</p>
                          <StepTech step={s} />
                          <p className="font-mono text-[11px] text-dim">
                            Dans mes projets : <span className="text-muted">{s.projects.join(' · ')}</span>
                          </p>
                        </div>
                      )}
                    </div>
                    {i < steps.length - 1 && <Connector lit={i < active} />}
                  </li>
                )
              })}
            </ol>

            {/* Detail of the selected step */}
            <div
              id="pipeline-detail"
              aria-live="polite"
              className="mt-12 hidden lg:grid gap-8 grid-cols-[1fr_auto] items-start border border-white/10 bg-night/70 p-8"
            >
              <div key={step.id} className="animate-fade-in-up">
                <p className="eyebrow mb-3">
                  Étape {active + 1} / {steps.length}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-paper mb-3">{step.title}</h3>
                <p className="font-sans text-muted leading-relaxed max-w-2xl">{step.detail}</p>
                <div className="mt-5">
                  <StepTech step={step} />
                </div>
                <p className="font-mono text-xs text-dim mt-5">
                  Dans mes projets : <span className="text-muted">{step.projects.join(' · ')}</span>
                </p>
              </div>

              <div className="flex md:flex-col gap-2">
                <button type="button" onClick={() => select(active - 1)} className="btn-ghost min-h-[44px] px-4 text-xs">
                  ← Précédente
                </button>
                <button type="button" onClick={() => select(active + 1)} className="btn-ghost min-h-[44px] px-4 text-xs">
                  Suivante →
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
