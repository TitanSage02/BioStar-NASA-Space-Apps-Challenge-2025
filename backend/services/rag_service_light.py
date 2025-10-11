"""
RAG Service optimisé pour Heroku (sans sentence-transformers lourd)
Utilise des embeddings pré-calculés stockés dans embeddings.npy
"""

import json
import numpy as np
import faiss
from typing import List, Dict
import os


class RAGService:
    """
    Retrieval Augmented Generation Service using pre-computed embeddings
    Optimisé pour Heroku : pas de PyTorch, pas de sentence-transformers
    """
    
    def __init__(self):
        """Initialize RAG service with pre-computed embeddings"""
        self.index = None
        self.documents = []
        self.embeddings = None
        
    def load_and_index(self, summaries_path: str, embeddings_path: str = "embeddings.npy", 
                      faiss_index_path: str = "faiss_index.bin"):
        """
        Load summaries.json and pre-computed embeddings/FAISS index
        
        Args:
            summaries_path: Path to summaries.json file
            embeddings_path: Path to pre-computed embeddings (.npy file)
            faiss_index_path: Path to pre-built FAISS index (.bin file)
        """
        # Load documents
        print(f"📄 Loading documents from {summaries_path}")
        with open(summaries_path, 'r', encoding='utf-8') as f:
            self.documents = json.load(f)
        
        print(f"✅ Loaded {len(self.documents)} documents")
        
        # Load pre-computed embeddings
        if not os.path.exists(embeddings_path):
            raise FileNotFoundError(
                f"Embeddings file not found: {embeddings_path}\n"
                f"Run 'python utils/generate_embeddings.py' locally first."
            )
        
        print(f"🔮 Loading pre-computed embeddings from {embeddings_path}")
        self.embeddings = np.load(embeddings_path)
        
        print(f"✅ Loaded embeddings: {self.embeddings.shape}")
        
        # Validate
        if len(self.embeddings) != len(self.documents):
            raise ValueError(
                f"Mismatch: {len(self.embeddings)} embeddings vs {len(self.documents)} documents"
            )
        
        # Load or create FAISS index
        if os.path.exists(faiss_index_path):
            print(f"🔍 Loading pre-built FAISS index from {faiss_index_path}")
            self.index = faiss.read_index(faiss_index_path)
            print(f"✅ FAISS index loaded with {self.index.ntotal} vectors")
        else:
            print(f"⚠️  FAISS index not found, creating new one...")
            dimension = self.embeddings.shape[1]
            self.index = faiss.IndexFlatL2(dimension)  # L2 distance for similarity
            self.index.add(self.embeddings.astype('float32'))
            print(f"✅ FAISS index created with {self.index.ntotal} vectors (dim={dimension})")
    
    def retrieve_by_embedding(self, query_embedding: np.ndarray, k: int = 3) -> List[Dict]:
        """
        Retrieve top-k documents using a query embedding
        
        Args:
            query_embedding: Pre-computed query embedding (1D array)
            k: Number of documents to retrieve
            
        Returns:
            List of relevant documents with scores
        """
        if self.index is None:
            raise ValueError("Index not initialized. Call load_and_index() first.")
        
        # Ensure 2D shape for FAISS
        if query_embedding.ndim == 1:
            query_embedding = query_embedding.reshape(1, -1)
        
        # Search in FAISS index
        distances, indices = self.index.search(
            query_embedding.astype('float32'), 
            k
        )
        
        # Prepare results
        results = []
        for idx, distance in zip(indices[0], distances[0]):
            if idx < len(self.documents):
                doc = self.documents[idx].copy()
                doc['relevance_score'] = float(1 / (1 + distance))  # Convert distance to similarity
                results.append(doc)
        
        return results
    
    def build_context(self, documents: List[Dict], max_chars: int = 4000) -> str:
        """
        Build context string from retrieved documents
        
        Args:
            documents: List of retrieved documents
            max_chars: Maximum characters for context
            
        Returns:
            Formatted context string
        """
        context_parts = []
        total_chars = 0
        
        for i, doc in enumerate(documents, 1):
            # Format document info
            doc_text = f"### Document {i}: {doc['pub_id']}\n"
            
            # Add summary if available
            if doc.get('summary'):
                doc_text += f"Summary: {doc['summary'][:800]}...\n"
            
            # Add snippet of full text
            if doc.get('full_text'):
                snippet = doc['full_text'][:1500]
                doc_text += f"Content: {snippet}...\n"
            
            doc_text += f"\n---\n\n"
            
            # Check if adding this would exceed limit
            if total_chars + len(doc_text) > max_chars:
                break
            
            context_parts.append(doc_text)
            total_chars += len(doc_text)
        
        return "".join(context_parts)
    
    def is_ready(self) -> bool:
        """Check if RAG service is ready"""
        return self.index is not None and len(self.documents) > 0
    
    def get_doc_count(self) -> int:
        """Get number of indexed documents"""
        return len(self.documents)
