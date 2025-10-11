import json
import numpy as np
from sentence_transformers import SentenceTransformer
import faiss
from typing import List, Dict, Optional


class RAGService:
    """
    Retrieval Augmented Generation Service using FAISS for semantic search
    """
    
    def __init__(self, model_name: str = "all-MiniLM-L6-v2"):
        """
        Initialize RAG service with sentence transformer model
        
        Args:
            model_name: HuggingFace model for embeddings (lightweight & fast)
        """
        print(f"🔧 Loading embedding model: {model_name}")
        self.model = SentenceTransformer(model_name)
        self.index = None
        self.documents = []
        self.embeddings = None
        
    def load_and_index(self, summaries_path: str):
        """
        Load summaries.json and create FAISS index
        
        Args:
            summaries_path: Path to summaries.json file
        """
        # Load documents
        with open(summaries_path, 'r', encoding='utf-8') as f:
            self.documents = json.load(f)
        
        print(f"📄 Loaded {len(self.documents)} documents")
        
        # Prepare texts for embedding
        texts = []
        for doc in self.documents:
            # Combine pub_id, summary, and a snippet of full_text for better context
            text_parts = [
                f"Title: {doc['pub_id']}",
                f"Summary: {doc.get('summary', '')}",
            ]
            
            # Add a snippet of full text (first 1000 chars)
            if 'full_text' in doc and doc['full_text']:
                snippet = doc['full_text'][:1000]
                text_parts.append(f"Content: {snippet}")
            
            combined_text = "\n\n".join(text_parts)
            texts.append(combined_text)
        
        # Generate embeddings
        print("🔮 Generating embeddings...")
        self.embeddings = self.model.encode(texts, show_progress_bar=True)
        
        # Create FAISS index
        dimension = self.embeddings.shape[1]
        self.index = faiss.IndexFlatL2(dimension)  # L2 distance for similarity
        self.index.add(self.embeddings.astype('float32'))
        
        print(f"✅ FAISS index created with {self.index.ntotal} vectors")
    
    def retrieve(self, query: str, k: int = 3) -> List[Dict]:
        """
        Retrieve top-k most relevant documents for a query
        
        Args:
            query: User question
            k: Number of documents to retrieve
            
        Returns:
            List of relevant documents with scores
        """
        if self.index is None:
            raise ValueError("Index not initialized. Call load_and_index() first.")
        
        # Encode query
        query_embedding = self.model.encode([query])
        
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
