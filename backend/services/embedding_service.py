"""
Service d'embeddings utilisant l'API Mistral avec fallback TF-IDF
Ultra-léger - pas de modèle local, juste des appels API
Résilient - fallback automatique si quota Mistral dépassé
"""

import numpy as np
from typing import Union, List
import os
from mistralai import Mistral
from sklearn.feature_extraction.text import TfidfVectorizer
import time


class EmbeddingService:
    """
    Service d'embeddings utilisant Mistral AI API avec fallback TF-IDF
    - Primaire: Mistral API (1024D, haute qualité)
    - Fallback: TF-IDF (sklearn, si quota dépassé)
    """
    
    def __init__(self):
        """
        Initialize embedding service with Mistral API and TF-IDF fallback
        """
        print("🔧 Initializing Mistral Embedding Service")
        
        # Récupérer la clé API
        api_key = os.getenv("MISTRAL_API_KEY")
        if not api_key:
            raise ValueError("❌ MISTRAL_API_KEY not found in environment variables")
        
        # Initialiser le client Mistral
        self.client = Mistral(api_key=api_key)
        self.model = "mistral-embed"  # Modèle d'embeddings de Mistral
        
        # Fallback TF-IDF vectorizer (initialisé à la demande)
        self.tfidf_vectorizer = None
        self.fallback_mode = False
        self.last_error_time = None
        self.error_count = 0
        
        # Rate limiting
        self.request_times = []
        self.max_requests_per_minute = 10
        
        print("✅ Mistral Embedding Service ready (with TF-IDF fallback)")
    
    def _check_rate_limit(self) -> bool:
        """
        Check if we're within rate limits
        Returns True if we can proceed, False otherwise
        """
        current_time = time.time()
        
        # Remove requests older than 1 minute
        self.request_times = [t for t in self.request_times if current_time - t < 60]
        
        # Check if we've hit the limit
        if len(self.request_times) >= self.max_requests_per_minute:
            return False
        
        # Add current request
        self.request_times.append(current_time)
        return True
    
    def _init_tfidf_fallback(self, documents: List[str]):
        """
        Initialize TF-IDF vectorizer with documents
        """
        if self.tfidf_vectorizer is None:
            print("⚠️  Initializing TF-IDF fallback...")
            self.tfidf_vectorizer = TfidfVectorizer(
                max_features=1024,  # Match Mistral embedding dimension
                ngram_range=(1, 2),
                min_df=1,
                stop_words='english'
            )
            # Fit on documents if provided
            if documents:
                self.tfidf_vectorizer.fit(documents)
            print("✅ TF-IDF fallback ready")
    
    def _encode_with_tfidf(self, text: Union[str, List[str]]) -> np.ndarray:
        """
        Fallback encoding using TF-IDF
        """
        is_single = isinstance(text, str)
        if is_single:
            text = [text]
        
        # Transform text to TF-IDF vectors
        tfidf_matrix = self.tfidf_vectorizer.transform(text)
        
        # Convert to dense array and pad/truncate to 1024 dimensions
        embeddings = tfidf_matrix.toarray()
        
        # Pad with zeros if needed
        if embeddings.shape[1] < 1024:
            padding = np.zeros((embeddings.shape[0], 1024 - embeddings.shape[1]))
            embeddings = np.hstack([embeddings, padding])
        elif embeddings.shape[1] > 1024:
            embeddings = embeddings[:, :1024]
        
        # Normalize
        norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
        norms = np.where(norms == 0, 1, norms)  # Avoid division by zero
        embeddings = embeddings / norms
        
        if is_single:
            return embeddings[0]
        
        return embeddings
    
    def encode(self, text: Union[str, List[str]], show_progress: bool = False, 
               fallback_docs: List[str] = None) -> np.ndarray:
        """
        Encode text(s) into embedding vector(s) using Mistral API with TF-IDF fallback
        
        Args:
            text: Single text or list of texts to encode
            show_progress: Show progress bar (ignored for API calls)
            fallback_docs: Documents to use for TF-IDF initialization (if fallback needed)
            
        Returns:
            Embedding vector(s) as numpy array
            - Single text: shape (1024,)
            - Multiple texts: shape (n, 1024)
        """
        # Check rate limit
        if not self._check_rate_limit():
            print("⚠️  Rate limit reached, using TF-IDF fallback")
            self.fallback_mode = True
        
        # Try Mistral API first (if not in fallback mode)
        if not self.fallback_mode:
            is_single = isinstance(text, str)
            if is_single:
                text_list = [text]
            else:
                text_list = text
            
            try:
                # Appeler l'API Mistral pour obtenir les embeddings
                response = self.client.embeddings.create(
                    model=self.model,
                    inputs=text_list
                )
                
                # Extraire les embeddings
                embeddings = [np.array(item.embedding) for item in response.data]
                embeddings_array = np.array(embeddings)
                
                # Normaliser les embeddings (pour similarité cosinus)
                norms = np.linalg.norm(embeddings_array, axis=1, keepdims=True)
                embeddings_array = embeddings_array / norms
                
                # Reset error count on success
                self.error_count = 0
                
                # Retourner single array si input était single text
                if is_single:
                    return embeddings_array[0]
                
                return embeddings_array
                
            except Exception as e:
                error_msg = str(e)
                
                # Check if it's a rate limit error (429)
                if "429" in error_msg or "capacity exceeded" in error_msg.lower():
                    print(f"⚠️  Mistral API quota exceeded, switching to TF-IDF fallback")
                    self.fallback_mode = True
                    self.error_count += 1
                    self.last_error_time = time.time()
                    
                    # If we get 3+ errors in a row, stay in fallback mode for 5 minutes
                    if self.error_count >= 3:
                        print(f"⚠️  Multiple rate limit errors, using fallback for next 5 minutes")
                else:
                    print(f"❌ Error encoding text with Mistral: {e}")
                    # For other errors, try fallback but don't switch permanently
        
        # Use TF-IDF fallback
        if self.fallback_mode or self.error_count > 0:
            # Initialize TF-IDF if needed
            if self.tfidf_vectorizer is None:
                if fallback_docs:
                    self._init_tfidf_fallback(fallback_docs)
                else:
                    # Create a simple vectorizer without fitting
                    print("⚠️  TF-IDF fallback without training documents (limited accuracy)")
                    self.tfidf_vectorizer = TfidfVectorizer(
                        max_features=1024,
                        ngram_range=(1, 2),
                        min_df=1
                    )
                    # Fit on the current text at minimum
                    if isinstance(text, str):
                        self.tfidf_vectorizer.fit([text])
                    else:
                        self.tfidf_vectorizer.fit(text)
            
            # Check if we should try Mistral again (after cooldown)
            if self.last_error_time and time.time() - self.last_error_time > 300:  # 5 minutes
                print("🔄 Cooldown period over, retrying Mistral API...")
                self.fallback_mode = False
                self.error_count = 0
                # Recursive call to try Mistral again
                return self.encode(text, show_progress, fallback_docs)
            
            # Use TF-IDF
            return self._encode_with_tfidf(text)
        
        # Shouldn't reach here, but fallback just in case
        print("⚠️  Unexpected code path, using TF-IDF fallback")
        return self._encode_with_tfidf(text)
