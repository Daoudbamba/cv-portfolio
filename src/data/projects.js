// Place tes captures dans public/projects/ avec ces noms exacts :
//   shipbattle.png | pfe-immobilier.png | ecommerce.png | job-board.png | epitalk.png
//   chomage-dashboard.png | attrition-ml.png | job-offer-agent.png
export const projects = [
  {
    id: 'rag-assistant',
    name: 'Assistant documentaire RAG',
    description:
      "Assistant qui répond à des questions à partir de documents indexés : extraction, découpage, embeddings, recherche vectorielle PostgreSQL/pgvector et génération LLM avec citation systématique des sources.",
    tech: ['Python', 'FastAPI', 'PostgreSQL / pgvector', 'Next.js', 'Docker'],
    image: null,
    github: 'https://github.com/Daoudbamba/docs-ai-assistant',
    live: null,
    status: 'termine',
  },
  {
    id: 'chomage-dashboard',
    name: 'Observatoire du chômage',
    description:
      "Dashboard d'analyse du taux de chômage en France (région/département) — pipeline ETL sur données réelles INSEE depuis 1982, API FastAPI, visualisations Next.js/Recharts.",
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Recharts', 'Docker'],
    image: '/projects/chomage-dashboard.png',
    github: 'https://github.com/Daoudbamba/chomage-dashboard',
    live: null,
    status: 'termine',
  },
  {
    id: 'attrition-ml',
    name: "Prédiction d'attrition",
    description:
      "Modèle de classification pour prédire le départ d'employés — exploration, comparaison régression logistique/forêt aléatoire, évaluation par ROC-AUC, API de prédiction FastAPI.",
    tech: ['Python', 'scikit-learn', 'pandas', 'FastAPI'],
    image: '/projects/attrition-ml.png',
    github: 'https://github.com/Daoudbamba/attrition-ml',
    live: null,
    status: 'termine',
  },
  {
    id: 'job-offer-agent',
    name: 'Agent de candidature',
    description:
      "Agent IA à function calling : lit mon profil, compare les compétences d'une offre aux miennes, recherche l'entreprise et rédige une candidature adaptée — en choisissant lui-même l'enchaînement des outils.",
    tech: ['Python', 'FastAPI', 'Gemini API', 'Next.js', 'Docker'],
    image: '/projects/job-offer-agent.png',
    github: 'https://github.com/Daoudbamba/job-offer-agent',
    live: null,
    status: 'termine',
  },
  {
    id: 'billetterie',
    name: 'Billetterie',
    description:
      "Plateforme de billetterie digitale pour le Palais de la Culture — API REST Spring Boot et front Next.js avec gestion des événements, réservations et paiements.",
    tech: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker'],
    image: null,
    github: 'https://github.com/Daoudbamba/palais-billetterie',
    live: null,
    status: 'en-cours',
  },
  {
    id: 'shipbattle',
    name: 'Ship Battle',
    description: 'Jeu de bataille navale en Java 2D, développé en équipe avec POO et logique métier avancée.',
    tech: ['Java 2D', 'POO', 'Git'],
    image: '/projects/shipbattle.png',
    github: 'https://github.com/Daoudbamba/ShipBattle',
    live: null,
    status: 'termine',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Laravel',
    description:
      "Boutique en ligne complète avec gestion du panier, commandes et catalogue produits. Conteneurisé avec Docker (PHP-FPM, Nginx, MySQL).",
    tech: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Blade'],
    image: '/projects/ecommerce.png',
    github: 'https://github.com/Daoudbamba/site-ecommerce-laravel',
    live: null,
    status: 'termine',
  },
  {
    id: 'pfe-immobilier',
    name: 'PFE Immobilier',
    description:
      "Application web de gestion et réservation de biens immobiliers — CRUD complet, authentification, gestion des agents et des propriétés.",
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: '/projects/pfe-immobilier.png',
    github: 'https://github.com/Daoudbamba/Projet_de_fin_de_cycle',
    live: null,
    status: 'termine',
  },
  {
    id: 'job-board',
    name: 'Job Board',
    description:
      "Plateforme de recrutement full-stack — offres d'emploi, candidatures, espace recruteur et panel admin. API Flask + React avec authentification JWT.",
    tech: ['React', 'Flask', 'Python', 'MySQL', 'TypeScript', 'Docker'],
    image: '/projects/job-board.png',
    github: 'https://github.com/Daoudbamba/T-WEB-501-PAR_4',
    live: null,
    status: 'en-cours',
  },
  {
    id: 'epitalk',
    name: 'EpiTalk',
    description:
      "Plateforme de chat en temps réel inspirée de Discord — serveurs, channels, WebSocket, RBAC et messagerie instantanée. Score 30/31 (97%).",
    tech: ['Rust (Axum)', 'Next.js', 'WebSocket', 'PostgreSQL', 'MongoDB'],
    image: '/projects/epitalk.png',
    github: 'https://github.com/Daoudbamba/epitalk',
    live: null,
    status: 'en-cours',
  },
]
