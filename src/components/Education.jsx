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
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="05">Formation</SectionTitle>

        <div className="flex flex-col gap-8">
          {education.map((edu, i) => (
            <div key={i} className="border border-white/10 p-8 hover:border-accent/40 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-paper">{edu.degree}</h3>
                  <div className="font-mono text-xs text-accent mt-2">{edu.school}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-dim">
                  <span>{edu.period}</span>
                  {edu.current && <span className="text-accent">— en cours</span>}
                </div>
              </div>

              <p className="font-serif text-[15px] text-muted leading-relaxed mb-5">{edu.description}</p>

              <p className="font-mono text-xs text-dim tracking-wide">{edu.tags.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
