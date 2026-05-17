import SectionTitle from './SectionTitle'

const experiences = [
  {
    title: 'Stagiaire Développeur Web',
    company: 'La Poste',
    location: "Daloa, Côte d'Ivoire",
    period: 'Avr. 2025 — Juil. 2025',
    tasks: [
      "Développement d'une application interne en PHP / Symfony",
      'Conception et gestion de base de données MySQL',
      "Création d'interfaces HTML / CSS / JavaScript",
      "Mise en place d'API pour communication frontend/backend",
      "Tests d'API avec Postman",
      'Travail en équipe avec Git',
    ],
  },
  {
    title: 'Stagiaire Développeur Web',
    company: 'Globale Réussite',
    location: "Daloa, Côte d'Ivoire",
    period: 'Sept. 2024 — Févr. 2025',
    tasks: [
      "Développement d'un panel d'administration en PHP / Laravel",
      'Modélisation de base de données (Doctrine / MySQL)',
      'Création de contrôleurs CRUD',
      'Intégration frontend (HTML / CSS / Twig)',
      'Participation à la conception technique',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-slate-900/20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Expérience</SectionTitle>

        <div className="mt-12 space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-indigo-400 font-medium text-sm">{exp.company}</span>
                    <span className="text-slate-700">·</span>
                    <span className="text-slate-500 text-sm">{exp.location}</span>
                  </div>
                </div>
                <span className="inline-flex items-center bg-slate-800 text-slate-400 text-xs font-mono px-3 py-1.5 rounded-full border border-slate-700 shrink-0 self-start">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2.5">
                {exp.tasks.map((task, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="text-indigo-500 mt-0.5 shrink-0">▸</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
