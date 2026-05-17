// 📁 Copies tes captures dans cv-react/public/projects/ avec ces noms :
//   shipbattle.png | pfe-immobilier.png | ecommerce.png | job-board.png | epitalk.png

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

const ExternalIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)

// 📁 Place tes captures dans cv-react/public/projects/ avec ces noms exacts :
//   → public/projects/shipbattle.png     (image 1 ShipBattle)
//   → public/projects/pfe-immobilier.png (image 2 PFE)
//   → public/projects/ecommerce.png      (image 3 E-Commerce)

const projects = [
  {
    name: 'Billetterie',
    description: "Plateforme de billetterie digitale pour le Palais de la Culture — API REST Spring Boot et front Next.js avec gestion des événements, réservations et paiements.",
    tech: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker'],
    image: 'https://placehold.co/600x340/0f172a/6366f1?text=Billetterie&font=inter',
    github: 'https://github.com/Daoudbamba/palais-billetterie',
    live: null,
    status: 'en-cours',
    accent: 'indigo',
  },
  {
    name: 'Ship Battle',
    description: 'Jeu de bataille navale en Java 2D, développé en équipe avec POO et logique métier avancée.',
    tech: ['Java 2D', 'POO', 'Git'],
    image: '/projects/shipbattle.png',
    github: 'https://github.com/Daoudbamba/ShipBattle',
    live: null,
    status: 'terminé',
    accent: 'cyan',
  },
  {
    name: 'E-Commerce Laravel',
    description: "Boutique en ligne complète avec gestion du panier, commandes et catalogue produits. Conteneurisé avec Docker (PHP-FPM, Nginx, MySQL).",
    tech: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Blade'],
    image: '/projects/ecommerce.png',
    github: 'https://github.com/Daoudbamba/site-ecommerce-laravel',
    live: null,
    status: 'terminé',
    accent: 'emerald',
  },
  {
    name: 'PFE Immobilier',
    description: "Application web de gestion et réservation de biens immobiliers — CRUD complet, authentification, gestion des agents et des propriétés.",
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: '/projects/pfe-immobilier.png',
    github: 'https://github.com/Daoudbamba/Projet_de_fin_de_cycle',
    live: null,
    status: 'terminé',
    accent: 'amber',
  },
  {
    name: 'Job Board',
    description: "Plateforme de recrutement full-stack — offres d'emploi, candidatures, espace recruteur et panel admin. API Flask + React avec authentification JWT.",
    tech: ['React', 'Flask', 'Python', 'MySQL', 'TypeScript', 'Docker'],
    image: '/projects/job-board.png',
    github: 'https://github.com/Daoudbamba/T-WEB-501-PAR_4',
    live: null,
    status: 'en-cours',
    accent: 'violet',
  },
  {
    name: 'EpiTalk',
    description: "Plateforme de chat en temps réel inspirée de Discord — serveurs, channels, WebSocket, RBAC et messagerie instantanée. Score 30/31 (97%).",
    tech: ['Rust (Axum)', 'Next.js', 'WebSocket', 'PostgreSQL', 'MongoDB'],
    image: '/projects/epitalk.png',
    github: 'https://github.com/Daoudbamba/epitalk',
    live: null,
    status: 'en-cours',
    accent: 'blue',
  },
]

const accentMap = {
  indigo: {
    chip: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    border: 'hover:border-indigo-500/30',
    glow: 'hover:shadow-indigo-500/10',
  },
  cyan: {
    chip: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    border: 'hover:border-cyan-500/30',
    glow: 'hover:shadow-cyan-500/10',
  },
  emerald: {
    chip: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    border: 'hover:border-emerald-500/30',
    glow: 'hover:shadow-emerald-500/10',
  },
  amber: {
    chip: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    border: 'hover:border-amber-500/30',
    glow: 'hover:shadow-amber-500/10',
  },
  violet: {
    chip: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    border: 'hover:border-violet-500/30',
    glow: 'hover:shadow-violet-500/10',
  },
  blue: {
    chip: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    border: 'hover:border-blue-500/30',
    glow: 'hover:shadow-blue-500/10',
  },
}

function StatusBadge({ status }) {
  if (status === 'en-cours') {
    return (
      <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-2.5 py-1 text-xs font-medium text-emerald-400 backdrop-blur-sm">
        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        En cours
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 bg-slate-800/80 border border-slate-600/50 rounded-full px-2.5 py-1 text-xs font-medium text-slate-400 backdrop-blur-sm">
      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
      Terminé
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-slate-100 shrink-0">Projets</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
          <a
            href="https://github.com/Daoudbamba"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm text-slate-400 hover:text-slate-100 transition-colors shrink-0"
          >
            <GitHubIcon />
            <span>Voir sur GitHub →</span>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const a = accentMap[project.accent]
            return (
              <article
                key={project.name}
                className={`group flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl ${a.glow} ${a.border} hover:-translate-y-1 transition-all duration-300`}
              >
                {/* Screenshot */}
                <div className="relative h-44 bg-slate-800 overflow-hidden shrink-0">
                  <img
                    src={project.image}
                    alt={`Aperçu ${project.name}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      e.currentTarget.nextElementSibling.style.display = 'flex'
                    }}
                  />
                  {/* Fallback affiché si l'image est manquante */}
                  <div
                    className="hidden absolute inset-0 items-center justify-center flex-col gap-2"
                    style={{ display: 'none' }}
                  >
                    <span className="text-4xl opacity-40">🖼️</span>
                    <span className="text-xs text-slate-600">
                      Copier dans public/projects/
                    </span>
                  </div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />

                  {/* Status badge */}
                  <div className="absolute top-3 left-3">
                    <StatusBadge status={project.status} />
                  </div>

                  {/* Link buttons — appear on hover */}
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-200">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Voir sur GitHub"
                        className="w-8 h-8 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                      >
                        <GitHubIcon />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Voir en ligne"
                        className="w-8 h-8 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                      >
                        <ExternalIcon />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tech.map((t) => (
                      <span key={t} className={`text-xs px-2.5 py-0.5 rounded-full border ${a.chip}`}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-base font-semibold text-slate-100 mb-1.5">{project.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>

                  {/* Footer */}
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-800">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-200 transition-colors"
                      >
                        <GitHubIcon />
                        Code source
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-200 transition-colors"
                      >
                        <ExternalIcon />
                        Voir en ligne
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
