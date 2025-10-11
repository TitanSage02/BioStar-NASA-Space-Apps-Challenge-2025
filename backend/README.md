# 🚀 BioStar Backend - FastAPI with Mistral AI

Backend API ultra-léger pour BioStar utilisant FastAPI, Mistral AI et RAG (Retrieval Augmented Generation).

## ✨ Caractéristiques

- ✅ **Ultra-léger** : ~50MB (déployable sur Render gratuitement)
- ✅ **Embeddings Mistral AI** : 1024D de haute qualité
- ✅ **Résilient** : Fallback TF-IDF automatique si quota dépassé
- ✅ **Rate Limiting** : Protection intelligente (10 req/min)
- ✅ **Économique** : ~$0.20/mois d'utilisation API
- ✅ **Zéro maintenance** : Pas de modèle local à gérer
- ✅ **Production-ready** : FastAPI + CORS + gestion d'erreurs

## 🛡️ Système de Résilience

### Fallback Automatique
Le backend utilise un système de fallback intelligent en 3 niveaux :

1. **Primaire** : Mistral API (1024D, haute qualité)
2. **Fallback** : TF-IDF (sklearn, si quota dépassé)
3. **Cooldown** : Réessaie Mistral après 5 minutes

### Rate Limiting
- Maximum : **10 requêtes/minute**
- Fallback automatique si limite atteinte
- Pas d'erreur pour l'utilisateur final

### Gestion d'erreurs 429 (Quota Exceeded)
```
⚠️  Mistral API quota exceeded → TF-IDF fallback
✅ Service continues with reduced accuracy
🔄 Automatic retry after cooldown period
```

## ⚡ Installation Rapide

```bash
cd backend

# Installer les dépendances (ultra-légères!)
pip install -r requirements.txt

# Configurer l'environnement
cp .env.example .env
# Éditer .env et ajouter votre MISTRAL_API_KEY

# Générer les embeddings (première fois uniquement)
python utils/generate_embeddings.py

# Lancer le serveur
uvicorn main:app --reload --port 8000
```

## 🔑 Configuration

### 1. Clé API Mistral

Créez un fichier `.env` :

```bash
MISTRAL_API_KEY=votre_cle_mistral_ici
ALLOWED_ORIGINS=http://localhost:3000
```

> 🔑 Obtenez votre clé gratuite sur : https://console.mistral.ai/
> (Crédit de $5 offert au signup)
> 
> **Note** : En cas de dépassement de quota, le fallback TF-IDF prend le relais automatiquement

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
