import SectionTitle from './SectionTitle'

const skillCategories = [
  {
    title: 'Backend',
    skills: [
      'Rust (Axum)', 'Java (Spring Boot)', 'PHP (Symfony, Laravel)',
      'Python', 'API REST', 'WebSocket', 'PostgreSQL', 'MongoDB', 'MySQL',
    ],
  },
  {
    title: 'Frontend',
    skills: [
      'JavaScript', 'TypeScript', 'React.js', 'Next.js',
      'HTML / CSS', 'Responsive UI', 'Tailwind CSS',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'Docker', 'Kubernetes', 'CI/CD', 'Jenkins',
      'GitHub Actions', 'Linux', 'Postman', "Déploiement d'API",
    ],
  },
  {
    title: 'Outils & soft skills',
    skills: [
      'Git / GitHub', 'Jira', 'Figma',
      "Travail d'équipe", 'Adaptabilité', 'Autonomie', 'Curiosité',
    ],
  },
]

const languages = [
  { lang: 'Français', level: 'Bilingue (C2)', pct: 100 },
  { lang: 'Anglais', level: 'Intermédiaire (A2)', pct: 35 },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="02">Compétences</SectionTitle>

        <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-10 py-7"
            >
              <div className="flex items-center gap-3 shrink-0 sm:w-48">
                <span className="w-1 h-3.5 bg-accent inline-block" />
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  {cat.title}
                </span>
              </div>
              <p className="font-serif text-lg text-muted leading-relaxed">
                {cat.skills.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="mt-16">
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
                  <div className="h-px bg-accent" style={{ width: `${l.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
