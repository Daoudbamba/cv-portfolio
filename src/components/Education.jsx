import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

const education = [
  {
    degree: 'Master of Science — Intelligence Artificielle & Big Data',
    school: 'ESGI Paris',
    period: '09/2026 → 09/2028 (M1 → M2)',
    current: true,
    description:
      "Cycle orienté data science, machine learning, big data et deep learning.",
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
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="05">Formation</SectionTitle>

        <div className="flex flex-col gap-8">
          {education.map((edu, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="border border-white/10 p-8 transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-glow">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
