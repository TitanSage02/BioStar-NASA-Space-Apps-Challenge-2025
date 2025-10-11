"""
Service d'embeddings utilisant l'API Mistral
Ultra-léger - pas de modèle local, juste des appels API
"""

import numpy as np
from typing import Union, List
import os
from mistralai import Mistral


class EmbeddingService:
    """
    Service d'embeddings utilisant Mistral AI API
    Beaucoup plus léger qu'un modèle local (pas de PyTorch/ONNX)
    """
    
    def __init__(self):
        """
        Initialize embedding service with Mistral API
        """
        print("🔧 Initializing Mistral Embedding Service")
        
        # Récupérer la clé API
        api_key = os.getenv("MISTRAL_API_KEY")
        if not api_key:
            raise ValueError("❌ MISTRAL_API_KEY not found in environment variables")
        
        # Initialiser le client Mistral
        self.client = Mistral(api_key=api_key)
        self.model = "mistral-embed"  # Modèle d'embeddings de Mistral
        
        print("✅ Mistral Embedding Service ready")
    
    def encode(self, text: Union[str, List[str]], show_progress: bool = False) -> np.ndarray:
        """
        Encode text(s) into embedding vector(s) using Mistral API
        
        Args:
            text: Single text or list of texts to encode
            show_progress: Show progress bar (ignored for API calls)
            
        Returns:
            Embedding vector(s) as numpy array
            - Single text: shape (1024,) - Mistral embeddings dimension
            - Multiple texts: shape (n, 1024)
        """
        # Convertir en liste si texte unique
        is_single = isinstance(text, str)
        if is_single:
            text = [text]
        
        try:
            # Appeler l'API Mistral pour obtenir les embeddings
            response = self.client.embeddings.create(
                model=self.model,
                inputs=text
            )
            
            # Extraire les embeddings
            embeddings = [np.array(item.embedding) for item in response.data]
            embeddings_array = np.array(embeddings)
            
            # Normaliser les embeddings (pour similarité cosinus)
            norms = np.linalg.norm(embeddings_array, axis=1, keepdims=True)
            embeddings_array = embeddings_array / norms
            
            # Retourner single array si input était single text
            if is_single:
                return embeddings_array[0]
            
            return embeddings_array
            
        except Exception as e:
            print(f"❌ Error encoding text with Mistral: {e}")
            raise
