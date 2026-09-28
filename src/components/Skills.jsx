import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

const skillCategories = [
  {
    title: 'IA & Data',
    skills: [
      { label: 'Python (pandas, numpy)', projects: ['rag-assistant', 'job-board', 'chomage-dashboard', 'attrition-ml'] },
      { label: 'LLMs & Prompt Engineering', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Agents IA / Workflows agentiques', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Intégration APIs IA', projects: ['rag-assistant', 'job-offer-agent'] },
      { label: 'Machine Learning (scikit-learn)', projects: ['attrition-ml'] },
      { label: 'SQL / PostgreSQL / MongoDB', projects: ['rag-assistant', 'epitalk', 'billetterie', 'chomage-dashboard'] },
      { label: 'Pipelines de données', projects: ['rag-assistant', 'chomage-dashboard'] },
      { label: 'Veille & benchmarks IA', projects: ['attrition-ml'] },
    ],
  },
  {
    title: 'Backend & API',
    skills: [
      { label: 'Rust / Axum (architecture async)', projects: ['epitalk'] },
      { label: 'Java (Spring Boot)', projects: ['billetterie'] },
      { label: 'PHP (Symfony, Laravel)', projects: ['ecommerce', 'pfe-immobilier'] },
      { label: 'API REST / WebSocket temps réel', projects: ['epitalk', 'billetterie', 'job-board', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'JWT · bcrypt · RBAC', projects: ['epitalk', 'job-board'] },
      { label: '29 tests automatisés', projects: ['epitalk'] },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { label: 'Docker / Kubernetes (notions)', projects: ['epitalk', 'billetterie', 'ecommerce', 'job-board', 'rag-assistant', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'Linux — Administration', projects: [] },
      { label: 'CI/CD : GitHub Actions, Jenkins', projects: ['billetterie', 'job-board', 'rag-assistant', 'chomage-dashboard', 'attrition-ml', 'job-offer-agent'] },
      { label: 'Git / GitHub / GitOps', projects: [] },
      { label: 'AWS / Azure / GCP (notions)', projects: [] },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { label: 'TypeScript / JavaScript', projects: ['job-board', 'pfe-immobilier', 'chomage-dashboard', 'job-offer-agent'] },
      { label: 'React.js / Next.js', projects: ['billetterie', 'job-board', 'epitalk', 'rag-assistant', 'chomage-dashboard', 'job-offer-agent'] },
      { label: 'Zustand · TailwindCSS · shadcn/ui', projects: ['rag-assistant'] },
    ],
  },
  {
    title: 'Soft skills',
    skills: [
      { label: 'Curiosité & veille active', projects: [] },
      { label: 'Proactivité & autonomie', projects: [] },
      { label: "Esprit d'analyse", projects: [] },
      { label: 'Travail en équipe', projects: [] },
    ],
  },
]

const languages = [
  { lang: 'Français', level: 'Bilingue (C2)', pct: 100 },
  { lang: 'Anglais', level: 'Intermédiaire (A2)', pct: 35 },
]

function goToProjects(ids) {
  if (!ids || ids.length === 0) return
  window.dispatchEvent(new CustomEvent('portfolio:highlight-projects', { detail: { ids } }))
}

function SkillTag({ skill, index }) {
  const clickable = skill.projects.length > 0

  return (
    <button
      type="button"
      onClick={() => goToProjects(skill.projects)}
      disabled={!clickable}
      title={clickable ? 'Voir le(s) projet(s) associé(s)' : undefined}
      className={`group relative inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs leading-none transition-all duration-300 ease-out animate-fade-in-up
        ${
          clickable
            ? 'border-white/15 text-muted hover:text-ink hover:bg-accent hover:border-accent hover:-translate-y-0.5 hover:shadow-glow cursor-pointer'
            : 'border-white/5 text-dim cursor-default'
        }`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {skill.label}
      {clickable && (
        <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          ↗
        </span>
      )}
    </button>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="02">Compétences</SectionTitle>
        <p className="font-mono text-xs text-dim mb-10 -mt-8">
          Les compétences soulignées <span className="text-accent">↗</span> renvoient vers un projet concret.
        </p>

        <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">
          {skillCategories.map((cat, ci) => (
            <Reveal key={cat.title} delay={ci * 60}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-10 py-7">
                <div className="flex items-center gap-3 shrink-0 sm:w-48 sm:pt-1.5">
                  <span className="w-1 h-3.5 bg-accent inline-block" />
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {cat.title}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <SkillTag key={skill.label} skill={skill} index={i} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Languages */}
        <Reveal delay={120} className="mt-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1 h-3.5 bg-accent inline-block" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Langues</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {languages.map((l) => (
              <div key={l.lang}>
                <div className="flex justify-between font-mono text-xs uppercase tracking-widest mb-3">
                  <span className="text-paper">{l.lang}</span>
                  <span className="text-dim">{l.level}</span>
                </div>
                <div className="h-px bg-white/10">
                  <div
                    className="h-px bg-accent transition-all duration-1000 ease-out"
                    style={{ width: `${l.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
