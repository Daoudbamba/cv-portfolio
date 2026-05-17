import SectionTitle from './SectionTitle'

const education = [
  {
    degree: 'Master of Science — Spécialisation Cloud',
    school: 'EPITECH Paris',
    period: '09/2025 → 09/2028',
    current: true,
    description:
      "Cycle composé d'un Pré-Master (2025–2026) préparant l'entrée en Master, suivi du Master of Science (2026–2028). Formation orientée projets couvrant l'architecture distribuée, la virtualisation, la conteneurisation, l'orchestration et les pratiques DevOps.",
    tags: ['Cloud', 'DevOps', 'Architecture distribuée', 'Docker', 'Kubernetes', 'Orchestration'],
  },
  {
    degree: 'Licence 3 — Développement Web & Réseaux Informatiques',
    school: 'SUPMTI Rabat',
    period: '10/2021 → 10/2024',
    current: false,
    description:
      'Formation approfondie en développement web full-stack et réseaux informatiques. Acquisition des bases solides en algorithmique, bases de données, et développement web.',
    tags: ['PHP', 'JavaScript', 'MySQL', 'Réseaux', 'HTML / CSS'],
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-slate-900/20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Formation</SectionTitle>

        <div className="mt-12 space-y-6">
          {education.map((edu, i) => (
            <div
              key={i}
              className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300"
            >
              {edu.current && (
                <div className="absolute top-6 right-6">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 text-xs text-emerald-400">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    En cours
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-1.5 mb-4 pr-28">
                <h3 className="text-lg font-semibold text-slate-100">{edu.degree}</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-indigo-400 font-medium text-sm">{edu.school}</span>
                  <span className="text-slate-700">·</span>
                  <span className="text-sm text-slate-500 font-mono">{edu.period}</span>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed mb-4">{edu.description}</p>

              <div className="flex flex-wrap gap-2">
                {edu.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 bg-slate-800 text-slate-400 rounded-full border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
