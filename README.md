# MealMitra — Community Food Sharing Platform

A modern React + Vite application connecting Food Heroes with NGOs to share surplus food and feed communities.

## Live Demo

**https://abhinavog.github.io/MealMitra/**

Deployed automatically to GitHub Pages from the `main` branch via `.github/workflows/static.yml` (runs `npm ci`, `npm run build`, then publishes `dist/`).

## Project Structure

```
MealMitra/
├── public/           # Static assets served as-is
│   ├── assets/images/
│   ├── icons/
│   └── favicon.ico
│
├── src/              # Source code
│   ├── assets/       # Importable images, icons, fonts
│   ├── components/   # Reusable UI components
│   │   ├── common/   # Generic components (Button, Input, Modal, Loader)
│   │   ├── layout/   # Page structure (Navbar, Footer, Sidebar)
│   │   └── ui/       # Low-level UI primitives (Card, Dropdown)
│   ├── pages/        # Route-level pages (Home, About, Login, etc.)
│   ├── layouts/      # Page layout components
│   ├── hooks/        # Custom React hooks (useAuth)
│   ├── services/     # API clients and services
│   ├── utils/        # Utility functions
│   └── styles/       # Global styles
│
├── index.html        # HTML entry point
├── package.json      # Dependencies and scripts
├── vite.config.js    # Vite configuration
├── eslint.config.js  # Lint rules
└── README.md         # This file
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- **React 19** — UI library
- **Vite 6** — Build tool and dev server
- **React Router** — Client-side routing
- **ESLint** — Code linting
- **Tailwind CSS** — Styling (configured via index.css)

## Key Features

- Food Hero & NGO role-based onboarding
- Directory search and filtering
- Status badges (Fresh / Available Soon / Hurry / Expired)
- Connection request modals
- Responsive design (mobile-first)
- Accessible motion (prefers-reduced-motion support)