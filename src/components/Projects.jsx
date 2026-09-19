import SectionTitle from './SectionTitle'

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

// Place tes captures dans public/projects/ avec ces noms exacts :
//   shipbattle.png | pfe-immobilier.png | ecommerce.png | job-board.png | epitalk.png
const projects = [
  {
    name: 'Billetterie',
    description: "Plateforme de billetterie digitale pour le Palais de la Culture — API REST Spring Boot et front Next.js avec gestion des événements, réservations et paiements.",
    tech: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker'],
    image: null,
    github: 'https://github.com/Daoudbamba/palais-billetterie',
    live: null,
    status: 'en-cours',
  },
  {
    name: 'Ship Battle',
    description: 'Jeu de bataille navale en Java 2D, développé en équipe avec POO et logique métier avancée.',
    tech: ['Java 2D', 'POO', 'Git'],
    image: '/projects/shipbattle.png',
    github: 'https://github.com/Daoudbamba/ShipBattle',
    live: null,
    status: 'termine',
  },
  {
    name: 'E-Commerce Laravel',
    description: "Boutique en ligne complète avec gestion du panier, commandes et catalogue produits. Conteneurisé avec Docker (PHP-FPM, Nginx, MySQL).",
    tech: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Blade'],
    image: '/projects/ecommerce.png',
    github: 'https://github.com/Daoudbamba/site-ecommerce-laravel',
    live: null,
    status: 'termine',
  },
  {
    name: 'PFE Immobilier',
    description: "Application web de gestion et réservation de biens immobiliers — CRUD complet, authentification, gestion des agents et des propriétés.",
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: '/projects/pfe-immobilier.png',
    github: 'https://github.com/Daoudbamba/Projet_de_fin_de_cycle',
    live: null,
    status: 'termine',
  },
  {
    name: 'Job Board',
    description: "Plateforme de recrutement full-stack — offres d'emploi, candidatures, espace recruteur et panel admin. API Flask + React avec authentification JWT.",
    tech: ['React', 'Flask', 'Python', 'MySQL', 'TypeScript', 'Docker'],
    image: '/projects/job-board.png',
    github: 'https://github.com/Daoudbamba/T-WEB-501-PAR_4',
    live: null,
    status: 'en-cours',
  },
  {
    name: 'EpiTalk',
    description: "Plateforme de chat en temps réel inspirée de Discord — serveurs, channels, WebSocket, RBAC et messagerie instantanée. Score 30/31 (97%).",
    tech: ['Rust (Axum)', 'Next.js', 'WebSocket', 'PostgreSQL', 'MongoDB'],
    image: '/projects/epitalk.png',
    github: 'https://github.com/Daoudbamba/epitalk',
    live: null,
    status: 'en-cours',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-14 flex-wrap gap-4">
          <SectionTitle number="04">Projets</SectionTitle>
          <a
            href="https://github.com/Daoudbamba"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted hover:text-accent transition-colors border-b border-white/20 hover:border-accent pb-0.5"
          >
            Voir sur GitHub ↗
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {projects.map((project) => (
            <article key={project.name} className="flex flex-col bg-ink p-8">
              {project.image && (
                <div className="h-40 mb-6 -mt-1 overflow-hidden bg-white/[0.03]">
                  <img
                    src={project.image}
                    alt={`Aperçu ${project.name}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-lg font-semibold text-paper">{project.name}</h3>
                <span className={`font-mono text-[11px] uppercase tracking-widest ${project.status === 'en-cours' ? 'text-accent' : 'text-dim'}`}>
                  {project.status === 'en-cours' ? 'En cours' : 'Terminé'}
                </span>
              </div>

              <p className="font-serif text-[15px] text-muted leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              <p className="font-mono text-xs text-dim tracking-wide mb-6">
                {project.tech.join(' · ')}
              </p>

              <div className="flex items-center gap-6 pt-5 border-t border-white/10">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-xs text-muted hover:text-accent transition-colors"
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
                    className="font-mono text-xs text-muted hover:text-accent transition-colors"
                  >
                    Voir en ligne ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
