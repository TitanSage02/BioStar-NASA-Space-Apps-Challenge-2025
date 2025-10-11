# Bio Star Backend - FastAPI with RAG

Backend API pour Bio Star utilisant FastAPI et Retrieval Augmented Generation (RAG).

## Installation

```bash
cd backend
pip install -r requirements.txt
```

## Configuration

1. Copiez `.env.example` vers `.env`:
```bash
cp .env.example .env
```

2. Ajoutez votre clé API Mistral dans `.env`:
```
MISTRAL_API_KEY=votre_cle_api_mistral
```

Obtenez une clé API gratuite sur: https://console.mistral.ai/

## Démarrage

```bash
# Depuis le dossier backend
python main.py
```

L'API sera disponible sur: `http://localhost:8000`

Documentation interactive: `http://localhost:8000/docs`

## Endpoints

### `GET /api/health`
Vérifie l'état du service.

**Réponse:**
```json
{
  "status": "healthy",
  "service": "Bio Star API",
  "rag_loaded": true,
  "ai_configured": true
}
```

### `POST /api/query`
Traite une question avec RAG sur `summaries.json`.

**Requête:**
```json
{
  "question": "Quels sont les effets du COVID-19 sur le système cardiovasculaire?",
  "max_results": 3
}
```

**Réponse:**
```json
{
  "answer": "Basé sur les documents scientifiques...",
  "concepts": [
    {
      "name": "Cardiovascular Effects",
      "description": "Impact of COVID-19...",
      "relevance": 0.95
    }
  ],
  "sources": ["Document 1", "Document 2"]
}
```

### `POST /api/quiz/generate`
Génère un quiz basé sur un contexte.

**Requête:**
```json
{
  "context": "Le COVID-19 affecte...",
  "difficulty": "medium",
  "num_questions": 5
}
```

**Réponse:**
```json
{
  "questions": [
    {
      "question": "Quel est le principal récepteur utilisé par le SARS-CoV-2?",
      "options": ["ACE2", "CD4", "EGFR", "VEGF"],
      "correctAnswer": 0,
      "explanation": "Le SARS-CoV-2 utilise le récepteur ACE2..."
    }
  ]
}
```

## Architecture

```
backend/
├── main.py                 # Point d'entrée FastAPI
├── services/
│   ├── rag_service.py     # Service RAG avec FAISS
│   └── ai_service.py      # Service Mistral AI
├── requirements.txt        # Dépendances Python
└── .env                   # Configuration (API keys)
```

## Technologies

- **FastAPI**: Framework web moderne et rapide
- **Sentence Transformers**: Embeddings sémantiques (`all-MiniLM-L6-v2`)
- **FAISS**: Recherche vectorielle ultra-rapide
- **Mistral AI**: Génération de réponses et quiz
- **Python 3.9+**

## Fonctionnement du RAG

1. **Indexation** (au démarrage):
   - Chargement de `summaries.json`
   - Génération d'embeddings pour chaque document
   - Création d'un index FAISS

2. **Recherche** (à chaque requête):
   - Embedding de la question
   - Recherche des top-k documents similaires
   - Construction du contexte

3. **Génération**:
   - Envoi du contexte + question à Mistral AI
   - Génération de la réponse
   - Extraction des concepts clés

## Mode Fallback

Si `MISTRAL_API_KEY` n'est pas configurée, l'API fonctionne en mode dégradé:
- Extraction simple de paragraphes pertinents du contexte
- Questions de quiz prédéfinies

Cela permet de tester l'architecture sans clé API.
