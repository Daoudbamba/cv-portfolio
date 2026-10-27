import Reveal from './Reveal'
import { trackSpotlight } from '../hooks/useInView'

const traits = [
  {
    title: 'Curiosité & veille active',
    text: "Veille sur l'IA et la data, comparaison de modèles avant de choisir.",
    icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  },
  {
    title: 'Proactivité & autonomie',
    text: "Des projets menés de bout en bout, de la donnée à l'interface.",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  },
  {
    title: "Esprit d'analyse",
    text: "Je pars du problème et des données avant de choisir l'outil.",
    icon: <path d="M4 20h16M7 16v-4M11.5 16V8M16 16v-6" />,
  },
  {
    title: 'Travail en équipe',
    text: 'Projets à plusieurs sous Git, en stage comme à l’école.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.6M18 14.5c1.8.8 3 2.6 3 4.7" />
      </>
    ),
  },
]

// Simplified excerpt of the ETL entry point of the unemployment dashboard (backend/app/etl.py).
const code = [
  ['kw', 'def '],
  ['fn', 'run_etl'],
  ['tx', '() -> dict:\n'],
  ['tx', '    workbook = '],
  ['fn', 'fetch_workbook'],
  ['tx', '(INSEE_XLS)\n'],
  ['tx', '    departements = '],
  ['fn', 'parse_departements'],
  ['tx', '(workbook)\n'],
  ['tx', '    regions = '],
  ['fn', 'parse_regions'],
  ['tx', '(workbook)\n\n'],
  ['tx', '    n_dept = '],
  ['fn', '_upsert'],
  ['tx', '('],
  ['st', '"taux_chomage_departement"'],
  ['tx', ', departements)\n'],
  ['tx', '    n_region = '],
  ['fn', '_upsert'],
  ['tx', '('],
  ['st', '"taux_chomage_region"'],
  ['tx', ', regions)\n'],
  ['kw', '    return '],
  ['tx', '{'],
  ['st', '"departements"'],
  ['tx', ': n_dept, '],
  ['st', '"regions"'],
  ['tx', ': n_region}'],
]
const color = { kw: 'text-accent2', fn: 'text-cyan', st: 'text-accent', tx: 'text-paper/80' }

export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-white/5 overflow-hidden" aria-labelledby="about-title">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
        <Reveal className="min-w-0">
          <p className="eyebrow mb-4 flex items-center gap-3">
            À propos de moi
            <span className="w-10 h-px bg-accent/50" aria-hidden="true" />
          </p>
          <h2 id="about-title" className="font-serif text-4xl sm:text-5xl font-semibold text-paper leading-tight mb-6">
            Explorer, apprendre, construire
          </h2>
          <div className="font-sans text-muted text-lg leading-relaxed space-y-4 max-w-xl">
            <p>
              Je viens du développement web : deux stages en PHP (Symfony, Laravel) avec MySQL, après une licence en
              développement web et réseaux à Rabat.
            </p>
            <p>
              Aujourd'hui en Master IA &amp; Big Data à l'ESGI Paris, je me spécialise dans la data et l'IA. J'apprends en
              construisant : les projets présentés ici m'ont servi à mettre en pratique ce que j'étudie, du pipeline de
              données jusqu'à l'interface.
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-4 mt-10">
            {traits.map((t) => (
              <li key={t.title} onPointerMove={trackSpotlight} className="card spotlight p-5 hover:border-accent/40">
                <svg
                  className="relative w-6 h-6 text-accent mb-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {t.icon}
                </svg>
                <p className="relative font-sans font-semibold text-paper">{t.title}</p>
                <p className="relative font-sans text-sm text-muted mt-1">{t.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Code window: a real excerpt, simplified, from the ETL of the unemployment dashboard */}
        <Reveal delay={120} className="relative min-w-0">
          <div
            className="absolute -inset-8 rounded-full bg-gradient-to-tr from-accent2/20 via-cyan/10 to-accent/15 blur-3xl"
            aria-hidden="true"
          />
          <figure className="relative rounded-xl border border-white/10 bg-[#0A111B]/95 shadow-glow-violet overflow-hidden lg:[transform:perspective(1200px)_rotateY(-6deg)] transition-transform duration-500 hover:[transform:none]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-muted">backend/app/etl.py</span>
            </div>
            <pre className="p-5 sm:p-6 overflow-x-auto font-mono text-[12px] sm:text-[13px] leading-relaxed">
              <code>
                {code.map(([kind, text], i) => (
                  <span key={i} className={color[kind]}>
                    {text}
                  </span>
                ))}
              </code>
            </pre>
            <figcaption className="px-5 sm:px-6 pb-4 font-mono text-[11px] text-dim">
              Extrait simplifié de l'ETL de l'Observatoire du chômage
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
