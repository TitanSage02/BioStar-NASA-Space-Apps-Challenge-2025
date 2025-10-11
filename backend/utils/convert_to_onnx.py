"""
Convertir le modèle SentenceTransformer en ONNX
Pour réduire la taille du slug Heroku de 3.8GB à ~100MB
"""

from optimum.onnxruntime import ORTModelForFeatureExtraction
from transformers import AutoTokenizer
import os

MODEL_ID = "sentence-transformers/all-MiniLM-L6-v2"
OUTPUT_DIR = "onnx-model"

def convert_to_onnx():
    """
    Convertit le modèle SentenceTransformer en format ONNX
    ONNX = 10x plus léger que PyTorch (25MB vs 3GB)
    """
    print("=" * 60)
    print("🔄 CONVERTING MODEL TO ONNX FORMAT")
    print("=" * 60)
    
    # Créer le dossier de sortie
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Télécharger et convertir le modèle
    print(f"\n📥 Loading model: {MODEL_ID}")
    print("   (This will download ~80MB and convert to ONNX)")
    
    try:
        # Convertir en ONNX avec optimum
        ort_model = ORTModelForFeatureExtraction.from_pretrained(
            MODEL_ID,
            export=True,  # Active la conversion ONNX
            provider="CPUExecutionProvider"  # Pour CPU uniquement
        )
        
        print("✅ Model converted to ONNX")
        
        # Télécharger le tokenizer
        print(f"\n📥 Loading tokenizer...")
        tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
        
        # Sauvegarder
        print(f"\n💾 Saving to {OUTPUT_DIR}/")
        ort_model.save_pretrained(OUTPUT_DIR)
        tokenizer.save_pretrained(OUTPUT_DIR)
        
        print("\n" + "=" * 60)
        print("✅ CONVERSION COMPLETE")
        print("=" * 60)
        
        # Afficher la taille
        total_size = 0
        for root, dirs, files in os.walk(OUTPUT_DIR):
            for file in files:
                file_path = os.path.join(root, file)
                size = os.path.getsize(file_path)
                total_size += size
                print(f"   {file}: {size / 1024 / 1024:.2f}MB")
        
        print(f"\n📊 Total size: {total_size / 1024 / 1024:.2f}MB")
        print(f"   (vs ~3GB with PyTorch)")
        
        print("\n✅ Ready for Heroku deployment!")
        print(f"   Next: git add {OUTPUT_DIR}/")
        
    except Exception as e:
        print(f"\n❌ Error during conversion: {e}")
        print("\nℹ️  Make sure you have installed:")
        print("   pip install optimum[onnxruntime]")
        raise

if __name__ == "__main__":
    convert_to_onnx()
