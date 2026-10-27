import SectionTitle from './SectionTitle'
import { Timeline, TimelineItem } from './Timeline'

const education = [
  {
    degree: 'Master of Science — Intelligence Artificielle & Big Data',
    school: 'ESGI Paris',
    period: '09/2026 → 09/2028 (M1 → M2)',
    current: true,
    description: 'Cycle orienté data science, machine learning, big data et deep learning.',
    tags: ['Data Science', 'Machine Learning', 'Big Data', 'Deep Learning'],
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
    <section id="education" className="py-24 px-6 border-t border-white/5" aria-labelledby="education-title">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-x-16">
        <SectionTitle number="06 — Formation" id="education-title">
          Formation
        </SectionTitle>

        <Timeline>
          {education.map((edu, i) => (
            <TimelineItem
              key={edu.degree}
              index={i}
              period={edu.period}
              current={edu.current}
              title={edu.degree}
              org={edu.school}
            >
              <p className="font-sans text-[15px] text-muted leading-relaxed mb-4 max-w-2xl">{edu.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {edu.tags.map((t) => (
                  <li key={t} className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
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
