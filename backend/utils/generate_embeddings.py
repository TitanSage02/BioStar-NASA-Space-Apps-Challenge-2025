"""
Script pour régénérer les embeddings avec Mistral API
Remplace les embeddings ONNX (384 dimensions) par Mistral (1024 dimensions)
"""

import json
import numpy as np
import faiss
from pathlib import Path
import sys
from dotenv import load_dotenv

# Ajouter le parent directory au path
sys.path.append(str(Path(__file__).parent.parent))

from services.embedding_service import EmbeddingService

# Load environment variables
load_dotenv()


def regenerate_embeddings():
    """
    Régénère tous les embeddings avec Mistral API
    """
    print("🚀 Starting embeddings regeneration with Mistral API")
    print("=" * 60)
    
    # Chemins
    summaries_path = Path(__file__).parent.parent / "summaries.json"
    embeddings_path = Path(__file__).parent.parent / "embeddings.npy"
    
    # Charger les summaries
    print(f"\n📖 Loading summaries from {summaries_path}")
    with open(summaries_path, 'r', encoding='utf-8') as f:
        summaries = json.load(f)
    
    print(f"✅ Loaded {len(summaries)} document summaries")
    
    # Initialiser le service d'embeddings
    print("\n🤖 Initializing Mistral Embedding Service...")
    embedding_service = EmbeddingService()
    
    # Préparer les textes
    texts = [summary['summary'] for summary in summaries]
    print(f"\n📝 Processing {len(texts)} texts...")
    
    # Générer les embeddings (batch par batch pour éviter les timeouts)
    batch_size = 10  # Mistral API peut gérer plusieurs textes à la fois
    all_embeddings = []
    
    for i in range(0, len(texts), batch_size):
        batch_texts = texts[i:i+batch_size]
        batch_num = i // batch_size + 1
        total_batches = (len(texts) + batch_size - 1) // batch_size
        
        print(f"🔄 Processing batch {batch_num}/{total_batches} ({len(batch_texts)} texts)")
        
        try:
            # Encoder le batch
            batch_embeddings = embedding_service.encode(batch_texts)
            
            # S'assurer que c'est un array 2D
            if len(batch_embeddings.shape) == 1:
                batch_embeddings = batch_embeddings.reshape(1, -1)
            
            all_embeddings.append(batch_embeddings)
            print(f"   ✅ Batch {batch_num} done (shape: {batch_embeddings.shape})")
            
        except Exception as e:
            print(f"   ❌ Error processing batch {batch_num}: {e}")
            raise
    
    # Concaténer tous les embeddings
    embeddings = np.vstack(all_embeddings)
    print(f"\n✅ Generated embeddings with shape: {embeddings.shape}")
    print(f"   - Documents: {embeddings.shape[0]}")
    print(f"   - Dimensions: {embeddings.shape[1]} (Mistral embeddings)")
    
    # Sauvegarder les embeddings
    print(f"\n💾 Saving embeddings to {embeddings_path}")
    np.save(embeddings_path, embeddings)
    print("✅ Embeddings saved successfully!")
    
    # Créer l'index FAISS
    print("\n🔍 Creating FAISS index...")
    dimension = embeddings.shape[1]
    index = faiss.IndexFlatIP(dimension)  # Inner Product (car embeddings normalisés)
    index.add(embeddings.astype('float32'))
    
    # Sauvegarder l'index FAISS
    faiss_path = Path(__file__).parent.parent / "faiss_index.bin"
    print(f"💾 Saving FAISS index to {faiss_path}")
    faiss.write_index(index, str(faiss_path))
    print("✅ FAISS index saved successfully!")
    
    # Vérification
    print("\n🧪 Verification:")
    print(f"   - Embeddings file size: {embeddings_path.stat().st_size / 1024:.2f} KB")
    print(f"   - FAISS index file size: {faiss_path.stat().st_size / 1024:.2f} KB")
    
    # Test de recherche
    print("\n🔬 Testing search...")
    test_query = "What are the effects of microgravity on plants?"
    query_embedding = embedding_service.encode(test_query).reshape(1, -1).astype('float32')
    
    distances, indices = index.search(query_embedding, k=3)
    
    print(f"\n📊 Top 3 results for query: '{test_query}'")
    for i, (idx, distance) in enumerate(zip(indices[0], distances[0]), 1):
        print(f"\n{i}. Document {idx} (score: {distance:.4f})")
        print(f"   {summaries[idx]['summary'][:150]}...")
    
    print("\n" + "=" * 60)
    print("✅ Embeddings regeneration completed successfully!")
    print("\n📌 Next steps:")
    print("   1. Update RAG service to use new embeddings")
    print("   2. Test the API endpoints")
    print("   3. Deploy to Render/Heroku")
    print("\n💡 Total size reduction:")
    print("   - Old: ~100MB (ONNX model + embeddings)")
    print("   - New: ~2MB (just embeddings + dependencies)")
    print("   - Savings: ~98MB ✨")


if __name__ == "__main__":
    try:
        regenerate_embeddings()
    except Exception as e:
        print(f"\n❌ Error during regeneration: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
