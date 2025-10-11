# 🌟 BioStar - NASA Space Apps Challenge 2025# 🌟 Bio Star - NASA Space Apps Challenge 2025



Intelligent web interface for exploring NASA scientific documents on space biology, using RAG (Retrieval Augmented Generation) and generative AI.Interface web intelligente pour l'exploration de documents scientifiques NASA sur la biologie spatiale, utilisant RAG (Retrieval Augmented Generation) et IA générative.



**Developed by Team BioStar** for the NASA Space Apps Challenge 2025.## 🏗️ Architecture du Projet



## 🏗️ Project ArchitectureCe projet est divisé en **deux applications indépendantes** :



This project is divided into **two independent applications**:```

bio-star-web-interface/

```├── frontend/          # Application Next.js (Interface utilisateur)

BioStar/├── backend/           # API FastAPI (RAG + IA)

├── frontend/          # Next.js Application (User Interface)├── deployment/        # Configuration Docker, Nginx, Caddy

├── backend/           # FastAPI API (RAG + AI)│   ├── nginx/        # Configuration Nginx

├── deployment/        # Docker, Nginx, Caddy configuration│   ├── caddy/        # Configuration Caddy

│   ├── nginx/        # Nginx configuration│   ├── deploy.sh     # Script de déploiement

│   ├── caddy/        # Caddy configuration│   └── README.md     # Guide de déploiement détaillé

│   ├── deploy.sh     # Deployment script└── README.md          # Ce fichier

│   └── README.md     # Detailed deployment guide```

├── docker-compose.yml # Docker orchestration

└── README.md          # This file## 🚀 Démarrage Rapide

```

### Option 1: Déploiement Docker (Recommandé pour Production)

## 🚀 Quick Start

**📖 Guide complet:** Voir [deployment/README.md](deployment/README.md) et [QUICK_START_SSH.md](QUICK_START_SSH.md)

### Option 1: Docker Deployment (Recommended for Production)

```bash

**📖 Complete guide:** See [deployment/README.md](deployment/README.md) and [QUICK_START_SSH.md](QUICK_START_SSH.md)# 1. Cloner le projet

git clone --

```bashcd --

# 1. Clone the project

git clone <repository-url># 2. Configurer l'environnement

cd BioStarcp .env.example .env

nano .env  # Ajouter MISTRAL_API_KEY et autres variables

# 2. Configure environment

cp .env.example .env```

nano .env  # Add MISTRAL_API_KEY and other variables

```✅ **Frontend disponible sur:** http://localhost:3000



✅ **Frontend available at:** http://localhost:3000## 🎯 Fonctionnalités



## 🎯 Features### ✨ Recherche Intelligente (RAG)

- **60+ documents scientifiques** indexés avec FAISS

### ✨ Intelligent Search (RAG)- **Recherche sémantique** ultra-rapide

- **60+ scientific documents** indexed with FAISS- **Réponses générées par IA** (Mistral AI)

- **Ultra-fast semantic search**- **Extraction automatique de concepts clés**

- **AI-generated responses** (Mistral AI)

- **Automatic key concept extraction**### 🧠 Quiz Interactifs

- **Génération automatique** de questions à choix multiples

### 🧠 Interactive Quizzes- **Basé sur le contenu** des documents scientifiques

- **Automatic generation** of multiple-choice questions- **Explications détaillées** pour chaque réponse

- **Based on content** from scientific documents- **Suivi de progression**

- **Detailed explanations** for each answer

- **Progress tracking**### 🎨 Interface Utilisateur

- **Design minimaliste** inspiré de Google Chrome

### 🎨 User Interface- **Responsive** et optimisé pour tous les écrans

- **Minimalist design** inspired by Google Chrome- **Navigation intuitive**

- **Responsive** and optimized for all screens- **Pas de scroll** sur les pages de quiz

- **Intuitive navigation**

- **No scrolling** on quiz pages## 🔧 Technologies Utilisées



## 🔧 Technologies Used### Backend (FastAPI + RAG)

- **FastAPI** - API REST moderne et rapide

### Backend (FastAPI + RAG)- **Sentence Transformers** - Embeddings sémantiques (`all-MiniLM-L6-v2`)

- **FastAPI** - Modern and fast REST API- **FAISS** - Recherche vectorielle haute performance

- **Sentence Transformers** - Semantic embeddings (`all-MiniLM-L6-v2`)- **Mistral AI** - Génération de texte (avec fallback intelligent)

- **FAISS** - High-performance vector search- **Python 3.9+**

- **Mistral AI** - Text generation (with smart fallback)

- **Python 3.9+**### Frontend (Next.js)

- **Next.js 15** - Framework React avec App Router

### Frontend (Next.js)- **TypeScript** - Type safety

- **Next.js 15** - React framework with App Router- **Tailwind CSS** - Styling utility-first

- **TypeScript** - Type safety- **Radix UI** - Composants accessibles

- **Tailwind CSS** - Utility-first styling

- **Radix UI** - Accessible components## 📊 API Endpoints



## 📊 API Endpoints### `GET /api/health`

Vérifie l'état du service backend.

### `GET /api/health`

Check backend service status.### `POST /api/query`

Traite une question avec RAG.

### `POST /api/query`

Process a question with RAG.**Requête:**

```json

**Request:**{

```json  "question": "Quels sont les effets du COVID-19?",

{  "max_results": 3

  "question": "What are the effects of microgravity?",}

  "max_results": 3```

}

```**Réponse:**

```json

**Response:**{

```json  "answer": "Basé sur les documents scientifiques...",

{  "concepts": [...],

  "answer": "Based on scientific documents...",  "sources": [...]

  "concepts": [...],}

  "sources": [...]```

}

```### `POST /api/quiz/generate`

Génère un quiz basé sur un contexte.

### `POST /api/quiz/generate`

Generate a quiz based on context.## 🛠️ Développement



## 🛠️ Development### Structure Frontend

```

### Frontend Structurefrontend/

```├── app/

frontend/│   ├── page.tsx          # Page principale

├── app/│   ├── layout.tsx        # Layout global

│   ├── page.tsx          # Main page│   └── globals.css       # Styles globaux

│   ├── layout.tsx        # Global layout├── components/           # Composants React

│   └── globals.css       # Global styles│   ├── question-input.tsx

├── components/           # React components│   ├── results-display.tsx

│   ├── question-input.tsx│   ├── quiz-module.tsx

│   ├── results-display.tsx│   └── ...

│   ├── quiz-module.tsx└── lib/

│   └── ...    └── utils.ts          # Utilitaires

└── lib/```

    └── utils.ts          # Utilities

```### Structure Backend

```

### Backend Structurebackend/

```├── main.py               # Point d'entrée FastAPI

backend/├── services/

├── main.py               # FastAPI entry point│   ├── rag_service.py   # RAG avec FAISS

├── services/│   └── ai_service.py    # Mistral AI

│   ├── rag_service.py   # RAG with FAISS├── requirements.txt      # Dépendances

│   └── ai_service.py    # Mistral AI└── .env                 # Configuration

├── requirements.txt      # Dependencies```

└── .env                 # Configuration

```## 🧪 Tests



## 🧪 Testing### Tester le Backend

```powershell

### Test Backend# Health check

```powershellcurl http://localhost:8000/api/health

# Health check

curl http://localhost:8000/api/health# Test query

curl -X POST http://localhost:8000/api/query `

# Test query  -H "Content-Type: application/json" `

curl -X POST http://localhost:8000/api/query `  -d '{"question": "What is COVID-19?"}'

  -H "Content-Type: application/json" ````

  -d '{"question": "What is microgravity?"}'

```### Tester le Frontend

1. Ouvrir http://localhost:3000

### Test Frontend2. Poser une question

1. Open http://localhost:30003. Vérifier la console (F12) pour les appels API

2. Ask a question

3. Check console (F12) for API calls## 📝 Configuration



## 📝 Configuration### Backend `.env`

```env

### Backend `.env`MISTRAL_API_KEY=your_key_here

```envPORT=8000

MISTRAL_API_KEY=your_key_hereHOST=0.0.0.0

PORT=8000ALLOWED_ORIGINS=http://localhost:3000

HOST=0.0.0.0```

ALLOWED_ORIGINS=http://localhost:3000

```### Frontend `.env.local`

```env

### Frontend `.env.local`NEXT_PUBLIC_API_URL=http://localhost:8000

```env```

NEXT_PUBLIC_API_URL=http://localhost:8000

```## 🚢 Déploiement



## 🚢 Deployment### Frontend → Vercel

```bash

### Frontend → Vercelcd frontend

```bashvercel deploy

cd frontend```

vercel deploy

```### Backend → Railway/Render

```bash

### Backend → Railway/Rendercd backend

```bash# Suivre les instructions de Railway ou Render

cd backend```

# Follow Railway or Render instructions

```## 🤝 Contribution



## 🤝 ContributionCe projet a été développé pour le **NASA Space Apps Challenge 2025**.



This project was developed by **Team BioStar** for the **NASA Space Apps Challenge 2025**.### Équipe

- Développement Frontend & Backend

### Team- Design UI/UX minimaliste

- Frontend & Backend Development- Intégration RAG & IA

- Minimalist UI/UX Design

- RAG & AI Integration## 📄 Licence



## 📄 LicenseMIT License - Voir le fichier LICENSE pour plus de détails.



MIT License - See LICENSE file for more details.## 🆘 Support



## 🆘 SupportPour toute question ou problème :

1. Consultez la documentation dans `frontend/README.md` et `backend/README.md`

For any questions or issues:2. Vérifiez que les deux serveurs sont lancés

1. Check documentation in `frontend/README.md` and `backend/README.md`3. Consultez les logs dans les terminaux

2. Verify both servers are running

3. Check logs in terminals## 🎓 Ressources



## 🎓 Resources- [FastAPI Documentation](https://fastapi.tiangolo.com/)

- [Next.js Documentation](https://nextjs.org/docs)

- [FastAPI Documentation](https://fastapi.tiangolo.com/)- [Mistral AI](https://mistral.ai/)

- [Next.js Documentation](https://nextjs.org/docs)- [FAISS](https://github.com/facebookresearch/faiss)

- [Mistral AI](https://mistral.ai/)- [Sentence Transformers](https://www.sbert.net/)

- [FAISS](https://github.com/facebookresearch/faiss)

- [Sentence Transformers](https://www.sbert.net/)---



---**Fait avec ❤️ pour l'exploration spatiale et la science** 🚀🛰️


**Made with ❤️ by Team BioStar for space exploration and science** 🚀🛰️
