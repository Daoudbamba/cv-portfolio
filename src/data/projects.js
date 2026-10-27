// Captures dans public/projects/. Les projets `featured` sont présentés en grand,
// avec le problème traité, la solution et les points techniques vérifiables dans le code.
export const projects = [
  {
    id: 'rag-assistant',
    featured: true,
    category: 'IA · RAG',
    name: 'Assistant documentaire RAG',
    description:
      "Assistant qui répond à des questions à partir de documents indexés : extraction, découpage, embeddings, recherche vectorielle PostgreSQL/pgvector et génération LLM avec citation systématique des sources.",
    problem:
      "Retrouver une information précise dans un ensemble de documents prend du temps, et un LLM seul peut inventer une réponse.",
    solution:
      "Les documents sont découpés et indexés sous forme de vecteurs. À chaque question, les passages les plus proches sont retrouvés puis transmis au LLM, qui répond en citant ses sources.",
    highlights: [
      'Extraction du texte (PDF, texte) et découpage en fragments',
      'Embeddings et recherche vectorielle avec PostgreSQL / pgvector',
      'Réponses générées avec citation systématique des sources',
      'Compatible Ollama (100 % local), tests unitaires et CI GitHub Actions',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL / pgvector', 'Next.js', 'Docker'],
    image: null,
    github: 'https://github.com/Daoudbamba/docs-ai-assistant',
    live: null,
    status: 'termine',
  },
  {
    id: 'chomage-dashboard',
    featured: true,
    category: 'Data engineering · Dataviz',
    name: 'Observatoire du chômage',
    description:
      "Dashboard d'analyse du taux de chômage en France (région/département) — pipeline ETL sur données réelles INSEE depuis 1982, API FastAPI, visualisations Next.js/Recharts.",
    problem:
      "Les taux de chômage localisés de l'INSEE sont publiés dans des classeurs Excel, peu pratiques pour comparer des territoires ou suivre une tendance.",
    solution:
      'Un pipeline ETL charge les séries dans PostgreSQL, une API FastAPI les expose, et un tableau de bord Next.js permet de les explorer.',
    highlights: [
      'Données réelles INSEE : régions et départements, depuis 1982',
      'ETL Python / pandas avec chargement idempotent dans PostgreSQL',
      'API FastAPI consommée par le front Next.js',
      'Carte des départements, évolution régionale et classements (Recharts)',
    ],
    tech: ['Python', 'pandas', 'FastAPI', 'PostgreSQL', 'Next.js', 'Recharts', 'Docker'],
    image: '/projects/chomage-dashboard.webp',
    imageAlt: "Capture du tableau de bord : titre, taux national et carte des départements colorée selon le taux de chômage",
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
    name: 'Billetterie — Palais de la Culture',
    description:
      "Plateforme de billetterie digitale pour le Palais de la Culture — API REST Spring Boot et front Next.js avec gestion des événements, réservations et paiements.",
    tech: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker'],
    image: '/projects/billetterie.webp',
    github: 'https://github.com/Daoudbamba/palais-billetterie',
    live: null,
    status: 'termine',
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
    status: 'termine',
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
    status: 'termine',
  },
]
