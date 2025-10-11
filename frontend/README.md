# Frontend - Bio Star

Interface utilisateur Next.js pour Bio Star.

## 🚀 Démarrage

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:3000

## 🔧 Configuration

Créer `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📦 Scripts

- `pnpm dev` - Mode développement
- `pnpm build` - Build production
- `pnpm start` - Démarrer en production
- `pnpm lint` - Linter

## 🏗️ Structure

```
frontend/
├── app/              # Pages Next.js App Router
├── components/       # Composants React
├── lib/             # Utilitaires
└── public/          # Assets statiques
```

## 🎨 Design System

- Tailwind CSS (utility-first)
- Style minimaliste Chrome
- Radix UI composants
