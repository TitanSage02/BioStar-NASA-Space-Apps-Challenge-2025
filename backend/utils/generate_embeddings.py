"""
Script pour générer les embeddings en local et les sauvegarder
À exécuter UNE FOIS en local, puis commit le fichier embeddings.npy
"""

import json
import numpy as np
from sentence_transformers import SentenceTransformer

# Charger le modèle (seulement en local)
print("📥 Loading SentenceTransformer model...")
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')

# Charger les summaries
print("📄 Loading summaries.json...")
with open('summaries.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Extraire les textes
texts = [item['summary'] for item in data]
print(f"📊 Found {len(texts)} documents")

# Générer les embeddings
print("🔄 Generating embeddings...")
embeddings = model.encode(texts, show_progress_bar=True)

# Sauvegarder
print("💾 Saving embeddings...")
np.save('embeddings.npy', embeddings)

print(f"✅ Embeddings saved: {embeddings.shape}")
print(f"   File size: {embeddings.nbytes / 1024 / 1024:.2f}MB")
