import SectionTitle from './SectionTitle'

const skillCategories = [
  {
    title: 'Backend',
    emoji: '⚙️',
    skills: [
      'Rust (Axum)', 'Java (Spring Boot)', 'PHP (Symfony, Laravel)',
      'Python', 'API REST', 'WebSocket', 'PostgreSQL', 'MongoDB', 'MySQL',
    ],
    chipClass: 'bg-orange-500/10 text-orange-300 border border-orange-500/20',
    headerClass: 'text-orange-400',
  },
  {
    title: 'Frontend',
    emoji: '🎨',
    skills: [
      'JavaScript', 'TypeScript', 'React.js', 'Next.js',
      'HTML / CSS', 'Responsive UI', 'Tailwind CSS',
    ],
    chipClass: 'bg-blue-500/10 text-blue-300 border border-blue-500/20',
    headerClass: 'text-blue-400',
  },
  {
    title: 'Cloud & DevOps',
    emoji: '☁️',
    skills: [
      'Docker', 'Kubernetes', 'CI/CD', 'Jenkins',
      'GitHub Actions', 'Linux', 'Postman', 'Déploiement d\'API',
    ],
    chipClass: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20',
    headerClass: 'text-emerald-400',
  },
  {
    title: 'Outils & Soft Skills',
    emoji: '🛠️',
    skills: [
      'Git / GitHub', 'Jira', 'Figma',
      'Travail d\'équipe', 'Adaptabilité', 'Autonomie', 'Curiosité',
    ],
    chipClass: 'bg-purple-500/10 text-purple-300 border border-purple-500/20',
    headerClass: 'text-purple-400',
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
        <SectionTitle>Compétences</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className={`text-base font-semibold ${cat.headerClass}`}>{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className={`text-xs px-3 py-1 rounded-full ${cat.chipClass}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="mt-5 bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">🌍</span>
            <h3 className="text-base font-semibold text-slate-300">Langues</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {languages.map((l) => (
              <div key={l.lang}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-200 font-medium">{l.lang}</span>
                  <span className="text-slate-500">{l.level}</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                    style={{ width: `${l.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
