import SectionTitle from './SectionTitle'
import { Timeline, TimelineItem } from './Timeline'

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
    <section id="experience" className="py-24 px-6 border-t border-white/5" aria-labelledby="experience-title">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-x-16">
        <div>
          <SectionTitle number="04 — Expérience" id="experience-title">
            Expérience professionnelle
          </SectionTitle>
          <p className="font-sans text-muted -mt-8 mb-12 lg:max-w-xs">
            Deux stages de développement web, centrés sur le backend et les bases de données.
          </p>
        </div>

        <Timeline>
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.company}
              index={i}
              period={exp.period}
              title={exp.title}
              org={`${exp.company} — ${exp.location}`}
            >
              <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-x-8">
                {exp.tasks.map((task) => (
                  <li key={task} className="flex items-start gap-3 font-sans text-[15px] text-muted leading-relaxed">
                    <span className="text-accent shrink-0" aria-hidden="true">—</span>
                    {task}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  )
}
