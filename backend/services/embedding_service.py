"""
Service d'embeddings optimisé pour Heroku avec ONNX Runtime
Utilise le modèle ONNX (87MB) au lieu de PyTorch (3GB)
"""

import numpy as np
from optimum.onnxruntime import ORTModelForFeatureExtraction
from transformers import AutoTokenizer
import torch
from typing import Union, List


class EmbeddingService:
    """
    Service d'embeddings utilisant ONNX Runtime
    Beaucoup plus léger que sentence-transformers standard (87MB vs 3GB)
    """
    
    def __init__(self, model_path: str = "onnx-model"):
        """
        Initialize embedding service with ONNX model
        
        Args:
            model_path: Path to ONNX model directory
        """
        print(f"🔧 Loading ONNX embedding model from {model_path}")
        
        # Charger le modèle ONNX
        self.model = ORTModelForFeatureExtraction.from_pretrained(model_path)
        self.tokenizer = AutoTokenizer.from_pretrained(model_path)
        
        print("✅ ONNX model loaded successfully")
    
    def mean_pooling(self, model_output, attention_mask):
        """
        Mean pooling - Take attention mask into account for correct averaging
        """
        token_embeddings = model_output.last_hidden_state
        input_mask_expanded = attention_mask.unsqueeze(-1).expand(token_embeddings.size()).float()
        return torch.sum(token_embeddings * input_mask_expanded, 1) / torch.clamp(input_mask_expanded.sum(1), min=1e-9)
    
    def encode(self, text: Union[str, List[str]], show_progress: bool = False) -> np.ndarray:
        """
        Encode text(s) into embedding vector(s)
        
        Args:
            text: Single text or list of texts to encode
            show_progress: Show progress bar (for batch encoding)
            
        Returns:
            Embedding vector(s) as numpy array
            - Single text: shape (384,)
            - Multiple texts: shape (n, 384)
        """
        # Convertir en liste si texte unique
        is_single = isinstance(text, str)
        if is_single:
            text = [text]
        
        # Tokenizer
        encoded_input = self.tokenizer(
            text,
            padding=True,
            truncation=True,
            max_length=512,
            return_tensors='pt'
        )
        
        # Encoder avec ONNX model
        with torch.no_grad():
            model_output = self.model(**encoded_input)
        
        # Mean pooling
        embeddings = self.mean_pooling(model_output, encoded_input['attention_mask'])
        
        # Normaliser (pour similarité cosinus)
        embeddings = torch.nn.functional.normalize(embeddings, p=2, dim=1)
        
        # Convertir en numpy
        embeddings_np = embeddings.cpu().numpy()
        
        # Retourner single array si input était single text
        if is_single:
            return embeddings_np[0]
        
        return embeddings_np
