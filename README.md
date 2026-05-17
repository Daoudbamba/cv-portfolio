# Portfolio — Daouda Bamba

Portfolio personnel de **Daouda Bamba**, développeur Fullstack Backend & Cloud, étudiant en Master of Science Cloud à EPITECH Paris.

Conçu avec React + Tailwind CSS et déployé sur Vercel. Formulaire de contact fonctionnel via EmailJS (sans backend).

---

## Aperçu

| Section | Description |
|---------|-------------|
| **Hero** | Présentation, stats, boutons "Me contacter" / "Télécharger CV" / GitHub |
| **Compétences** | Backend, Frontend, Cloud & DevOps, Outils |
| **Expériences** | Stages (La Poste, Globale Réussite) |
| **Projets** | 6 projets avec captures d'écran, badges de statut et liens GitHub |
| **Formation** | EPITECH Paris (Master Cloud), SUPMTI (Licence) |
| **Contact** | Formulaire EmailJS + coordonnées |

---

## Stack technique

| Catégorie | Technologies |
|-----------|-------------|
| Framework | React 18 + Vite 5 |
| Style | Tailwind CSS 3 |
| Email | @emailjs/browser 4 |
| Hébergement | Vercel |

---

## Arborescence

```
cv-react/
├── public/
│   ├── cv/
│   │   └── daouda-bamba-cv.pdf       # CV à placer ici
│   └── projects/
│       ├── shipbattle.png
│       ├── pfe-immobilier.png
│       ├── ecommerce.png
│       ├── job-board.png
│       └── epitalk.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── SectionTitle.jsx
│   ├── emailjsConfig.js              # Config EmailJS (lit les vars .env)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                              # Variables EmailJS (non committé)
├── .env.example                      # Template à copier
├── .gitignore
├── vercel.json                       # Réécriture des routes SPA
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Installation locale

```bash
# 1. Cloner le repo
git clone https://github.com/Daoudbamba/portfolio.git
cd portfolio

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec tes clés EmailJS

# 4. Lancer le serveur de développement
npm run dev
```

## Build production

```bash
npm run build
npm run preview
```

---

## Variables d'environnement

Copier `.env.example` → `.env` et renseigner les 3 clés EmailJS :

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

> Obtenir ces clés sur [emailjs.com](https://www.emailjs.com) — compte gratuit, 200 emails/mois.

---

## Déploiement Vercel

1. Importer le repo GitHub sur [vercel.com](https://vercel.com)
2. Framework détecté automatiquement : **Vite**
3. Ajouter les variables d'environnement dans **Settings → Environment Variables**
4. Cliquer **Deploy**

> Le fichier `vercel.json` gère la réécriture des routes pour le routing SPA.

---

## Assets à ajouter manuellement

Ces fichiers ne sont pas inclus dans le repo (fichiers personnels) :

- `public/cv/daouda-bamba-cv.pdf` — CV PDF (active le bouton "Télécharger CV")
- `public/projects/*.png` — Captures d'écran des projets

---

## Auteur

**Daouda Bamba** — [github.com/Daoudbamba](https://github.com/Daoudbamba) — daouda.bamba@epitech.eu
