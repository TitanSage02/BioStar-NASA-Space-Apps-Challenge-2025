<div align="center">

# 🌟 BioStar

**Intelligent Platform for Space Biology Research**

[![NASA Space Apps Challenge 2025](https://img.shields.io/badge/NASA-Space%20Apps%20Challenge%202025-blue.svg)](https://www.spaceappschallenge.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)

*Developed by Team BioStar for NASA Space Apps Challenge 2025*

[Demo](https://biostarapp.vercel.app)
</div>

---

## 📖 About

BioStar is an intelligent web platform that leverages AI and RAG (Retrieval Augmented Generation) to make NASA's space biology research accessible and interactive. Built for researchers, students, and space enthusiasts.

### ✨ Key Features

� **Smart Search** - AI-powered semantic search across 60+ scientific documents  
💬 **Interactive Q&A** - Get instant answers from NASA research papers  
🧠 **Auto-Generated Quizzes** - Test your knowledge with AI-created questions  
📊 **Concept Discovery** - Explore key topics in space biology  
� **Multilingual** - Support for English and French

---

## 🏗️ Architecture

```
BioStar/
├── frontend/          # Next.js web application
├── backend/           # FastAPI REST API
└── deployment/        # Production deployment configs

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

Check backend service status.### `POST /api/query````

**Tech Stack:** Next.js • FastAPI • Mistral AI • FAISS • TailwindCSS

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- Python 3.10+
- Mistral API key ([Get one free](https://console.mistral.ai/))

### Installation

```bash
# Clone the repository
git clone https://github.com/TitanSage02/BioStar-NASA-Space-Apps-Challenge-2025.git
cd BioStar

# Install frontend dependencies
cd frontend
pnpm install

# Install backend dependencies
cd ../backend
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and add your MISTRAL_API_KEY
```

### Running Locally

```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload --port 8000

# Terminal 2 - Frontend
cd frontend
pnpm dev
```

🎉 **Open** [http://localhost:3000](http://localhost:3000) in your browser

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** TailwindCSS
- **UI Components:** Radix UI, Lucide Icons
- **Type Safety:** TypeScript

### Backend
- **Framework:** FastAPI
- **AI/ML:** Mistral AI API, FAISS
- **Embeddings:** Mistral Embed (1024D)
- **Fallback:** TF-IDF (scikit-learn)

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Storage:** Pre-computed embeddings

---

## 🎯 Use Cases

- 🔬 **Researchers** - Quickly find relevant NASA publications
- 🎓 **Students** - Learn space biology interactively
- 👨‍🚀 **Educators** - Create educational content with AI-generated quizzes
- 📊 **Data Scientists** - Explore semantic search applications

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **NASA** for providing open-access scientific publications
- **Mistral AI** for powerful embedding and language models
- **Space Apps Challenge 2025** for the opportunity to innovate

---

## 📞 Contact & Support

- **Team:** TitanSage02
- **Project Link:** [GitHub Repository](https://github.com/TitanSage02/BioStar-NASA-Space-Apps-Challenge-2025)
- **Demo:** [biostarapp.vercel.app](https://biostarapp.vercel.app)

For issues and questions, please [open an issue](https://github.com/TitanSage02/BioStar-NASA-Space-Apps-Challenge-2025/issues).

---

<div align="center">

**Built with ❤️ for space exploration and scientific discovery** 🚀

*NASA Space Apps Challenge 2025*

</div>
