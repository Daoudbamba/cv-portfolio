import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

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
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="03">Expérience</SectionTitle>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="border border-white/10 p-8 transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-glow">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-paper">{exp.title}</h3>
                    <div className="font-mono text-xs text-accent mt-2">
                      {exp.company} — {exp.location}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-dim shrink-0">{exp.period}</span>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {exp.tasks.map((task, j) => (
                    <li key={j} className="flex items-start gap-3 font-serif text-[15px] text-muted">
                      <span className="text-accent shrink-0">—</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
