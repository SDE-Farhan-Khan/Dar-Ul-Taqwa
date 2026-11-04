# Dar-ul-Taqwa Frontend

Frontend web application for the **Dar-ul-Taqwa Integrated Orphan School Management System**, built with React 19, Vite, and Tailwind CSS v4.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Bundler & Dev Server:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- **Linting:** [Oxlint](https://oxc.rs/)

## Getting Started

### Installation

```bash
cd frontend
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Code Linting

```bash
npm run lint
```

## Directory Structure

```text
src/
├── assets/      # Static assets and media
├── components/  # Reusable UI primitives
├── context/     # React state contexts (Auth, Language, Theme)
├── hooks/       # Custom React hooks
├── layouts/     # Shell layouts (PublicLayout, PortalLayout)
├── locales/     # Multilingual dictionaries (en, ur)
├── pages/       # Routed page screens
├── services/    # API and external integration services
├── styles/      # Global style definitions
└── utils/       # Shared utility functions
```
