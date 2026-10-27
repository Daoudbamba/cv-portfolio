import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { trackSpotlight } from '../hooks/useInView'

// `projects` lists the project cards where the skill is actually used (clicking scrolls to them).
const skillCategories = [
  {
    title: 'Data Engineering',
    skills: [
      { label: 'Python (pandas, numpy)', projects: ['rag-assistant', 'job-board', 'chomage-dashboard', 'attrition-ml'] },
      { label: 'SQL / PostgreSQL / MongoDB', projects: ['rag-assistant', 'epitalk', 'billetterie', 'chomage-dashboard'] },
      { label: 'Pipelines de données (ETL)', projects: ['rag-assistant', 'chomage-dashboard'] },
      { label: 'Modélisation de bases MySQL', projects: ['ecommerce', 'pfe-immobilier'] },
    ],
  },
  {
    title: 'IA & systèmes RAG',
    skills: [
      { label: 'RAG · embeddings · pgvector', projects: ['rag-assistant'] },
      { label: 'LLMs & Prompt Engineering', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Agents IA / Workflows agentiques', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Intégration APIs IA', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Machine Learning (scikit-learn)', projects: ['attrition-ml'] },
      { label: 'Veille & benchmarks IA', projects: ['attrition-ml'] },
    ],
  },
  {
    title: 'Backend & API',
    skills: [
      { label: 'Rust / Axum (architecture async)', projects: ['epitalk'] },
      { label: 'Python (FastAPI, Flask)', projects: ['rag-assistant', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent', 'job-board'] },
      { label: 'Java (Spring Boot)', projects: ['billetterie'] },
      { label: 'PHP (Symfony, Laravel)', projects: ['ecommerce', 'pfe-immobilier'] },
      { label: 'API REST / WebSocket temps réel', projects: ['epitalk', 'billetterie', 'job-board', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'JWT · bcrypt · RBAC', projects: ['epitalk', 'job-board'] },
      { label: '29 tests automatisés', projects: ['epitalk'] },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { label: 'TypeScript / JavaScript', projects: ['job-board', 'pfe-immobilier', 'chomage-dashboard', 'job-offer-agent'] },
      { label: 'React.js / Next.js', projects: ['billetterie', 'job-board', 'epitalk', 'rag-assistant', 'chomage-dashboard', 'job-offer-agent'] },
      { label: 'Zustand · TailwindCSS · shadcn/ui', projects: ['rag-assistant'] },
      { label: 'Dataviz (Recharts)', projects: ['chomage-dashboard'] },
    ],
  },
  {
    title: 'Outils, systèmes & déploiement',
    skills: [
      { label: 'Docker', projects: ['epitalk', 'billetterie', 'ecommerce', 'job-board', 'rag-assistant', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'CI/CD : GitHub Actions, Jenkins', projects: ['billetterie', 'job-board', 'rag-assistant', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'Linux — Administration', projects: [] },
      { label: 'Git / GitHub / GitOps', projects: [] },
      { label: 'Kubernetes (notions)', projects: [] },
      { label: 'AWS / Azure / GCP (notions)', projects: [] },
    ],
  },
  {
    title: 'Savoir-être',
    skills: [
      { label: 'Curiosité & veille active', projects: [] },
      { label: 'Proactivité & autonomie', projects: [] },
      { label: "Esprit d'analyse", projects: [] },
      { label: 'Travail en équipe', projects: [] },
    ],
  },
]

const languages = [
  { lang: 'Français', level: 'Bilingue (C2)' },
  { lang: 'Anglais', level: 'Intermédiaire (A2)' },
]

function goToProjects(ids) {
  if (!ids || ids.length === 0) return
  window.dispatchEvent(new CustomEvent('portfolio:highlight-projects', { detail: { ids } }))
}

function SkillTag({ skill }) {
  const clickable = skill.projects.length > 0

  if (!clickable) {
    return (
      <li className="inline-flex items-center border border-white/[0.07] px-3 py-1.5 font-sans text-[13px] text-muted">
        {skill.label}
      </li>
    )
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => goToProjects(skill.projects)}
        title="Voir le(s) projet(s) associé(s)"
        className="group inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.02] px-3 py-1.5 font-sans text-[13px] text-paper
          transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out
          hover:text-ink hover:bg-accent hover:border-accent hover:-translate-y-0.5 hover:shadow-glow"
      >
        {skill.label}
        <span
          className="text-accent group-hover:text-ink transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          ↗
        </span>
      </button>
    </li>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5" aria-labelledby="skills-title">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="05 — Compétences" id="skills-title">
          Compétences, preuves à l'appui
        </SectionTitle>
        <p className="font-sans text-muted max-w-2xl -mt-8 mb-12">
          Pas de pourcentages arbitraires : les compétences marquées <span className="text-accent">↗</span> renvoient
          vers les projets où je les ai utilisées. « Notions » signale une connaissance d'initiation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => (
            <Reveal key={cat.title} delay={(ci % 3) * 70} className="h-full">
              <div onPointerMove={trackSpotlight} className="card spotlight h-full p-6 hover:border-white/20">
                <h3 className="relative flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-paper mb-5">
                  <span className="w-1 h-3.5 bg-accent" aria-hidden="true" />
                  {cat.title}
                </h3>
                <ul className="relative flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <SkillTag key={skill.label} skill={skill} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Languages: CEFR levels instead of progress bars */}
        <Reveal delay={100} className="mt-10">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/10 pt-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Langues</span>
            {languages.map((l) => (
              <p key={l.lang} className="font-sans text-paper">
                {l.lang} <span className="font-mono text-xs text-muted ml-2">{l.level}</span>
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
