from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
from dotenv import load_dotenv
import os
from pathlib import Path

from services.rag_service_light import RAGService
from services.embedding_service import EmbeddingService
from services.ai_service import AIService

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Bio Star API",
    description="Backend API for Bio Star - NASA Space Challenge",
    version="1.0.0"
)

# CORS middleware
origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
print("🚀 Initializing services...")
rag_service = RAGService()
embedding_service = EmbeddingService()  # Plus besoin de model_path
ai_service = AIService()


# Request/Response models
class QueryRequest(BaseModel):
    question: str
    max_results: Optional[int] = 3


class ConceptResult(BaseModel):
    name: str
    description: str
    relevance: float


class QueryResponse(BaseModel):
    answer: str
    concepts: List[ConceptResult]
    sources: List[str]


class QuizQuestion(BaseModel):
    question: str
    options: List[str]
    correctAnswer: int
    explanation: str


class QuizRequest(BaseModel):
    context: str
    difficulty: str = "medium"
    num_questions: int = 5


class QuizResponse(BaseModel):
    questions: List[QuizQuestion]


# Health check endpoint
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "Bio Star API",
        "rag_loaded": rag_service.is_ready(),
        "ai_configured": ai_service.is_configured()
    }


# Main query endpoint with RAG
@app.post("/api/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """
    Process a user question using RAG on summaries.json
    Optimized version with pre-computed embeddings + ONNX
    """
    try:
        # 1. Encode query avec ONNX (léger)
        query_embedding = embedding_service.encode(request.question)
        
        # 2. Retrieve relevant documents from RAG (utilise embeddings pré-calculés)
        relevant_docs = rag_service.retrieve_by_embedding(query_embedding, k=request.max_results)
        
        if not relevant_docs:
            raise HTTPException(status_code=404, detail="No relevant documents found")
        
        # 3. Build context from retrieved documents
        context = rag_service.build_context(relevant_docs)
        
        # 4. Generate answer using Mistral AI
        answer = await ai_service.generate_answer(
            question=request.question,
            context=context
        )
        
        # 5. Extract concepts from answer with AI-generated summaries
        concepts = await ai_service.extract_concepts(answer, relevant_docs)
        
        # 6. Get source references
        sources = [doc['pub_id'] for doc in relevant_docs]
        
        return QueryResponse(
            answer=answer,
            concepts=concepts,
            sources=sources
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")


# Quiz generation endpoint
@app.post("/api/quiz/generate", response_model=QuizResponse)
async def generate_quiz(request: QuizRequest):
    """
    Generate quiz questions based on context
    """
    try:
        questions = await ai_service.generate_quiz(
            context=request.context,
            difficulty=request.difficulty,
            num_questions=request.num_questions
        )
        
        return QuizResponse(questions=questions)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating quiz: {str(e)}")


# PDF file serving endpoint
@app.get("/api/pdf/{filename}")
async def get_pdf(filename: str):
    """
    Serve PDF files from the data/pdfs directory
    """
    try:
        # Construct path to PDFs directory
        pdfs_dir = Path(__file__).parent.parent / "data" / "pdfs"
        
        # Clean filename to prevent directory traversal attacks
        safe_filename = Path(filename).name
        
        # Add .pdf extension if not present
        if not safe_filename.lower().endswith('.pdf'):
            safe_filename += '.pdf'
        
        pdf_path = pdfs_dir / safe_filename
        
        # Check if file exists
        if not pdf_path.exists():
            raise HTTPException(status_code=404, detail=f"PDF file not found: {filename}")
        
        # Return the PDF file
        return FileResponse(
            path=str(pdf_path),
            media_type="application/pdf",
            filename=safe_filename
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error serving PDF: {str(e)}")


# Startup event to initialize RAG
@app.on_event("startup")
async def startup_event():
    """
    Initialize RAG index on startup
    Optimized version: loads pre-computed embeddings
    """
    print("=" * 60)
    print("🚀 INITIALIZING BIO STAR API (OPTIMIZED)")
    print("=" * 60)
    
    # Paths relatifs au backend
    backend_dir = os.path.dirname(__file__)
    
    # Pour Heroku: les fichiers sont dans backend/
    summaries_path = os.path.join(backend_dir, "summaries.json")
    embeddings_path = os.path.join(backend_dir, "embeddings.npy")
    faiss_index_path = os.path.join(backend_dir, "faiss_index.bin")
    
    # Fallback pour structure locale (data/ à la racine)
    if not os.path.exists(summaries_path):
        summaries_path = os.path.join(backend_dir, "..", "data", "summaries.json")
    
    if os.path.exists(summaries_path) and os.path.exists(embeddings_path):
        print(f"📚 Loading from:")
        print(f"   - Summaries: {summaries_path}")
        print(f"   - Embeddings: {embeddings_path}")
        print(f"   - FAISS index: {faiss_index_path}")
        
        rag_service.load_and_index(
            summaries_path=summaries_path,
            embeddings_path=embeddings_path,
            faiss_index_path=faiss_index_path
        )
        
        # Initialize TF-IDF fallback with document summaries
        print("🔧 Initializing TF-IDF fallback for resilience...")
        try:
            import json
            with open(summaries_path, 'r', encoding='utf-8') as f:
                summaries = json.load(f)
            fallback_docs = [doc.get('summary', '') for doc in summaries]
            embedding_service._init_tfidf_fallback(fallback_docs)
            print("✅ TF-IDF fallback ready")
        except Exception as e:
            print(f"⚠️  TF-IDF fallback initialization warning: {e}")
        
        print(f"✅ RAG initialized with {rag_service.get_doc_count()} documents")
        print("=" * 60)
    else:
        print(f"⚠️  Warning: Files not found:")
        if not os.path.exists(summaries_path):
            print(f"   - summaries.json missing")
        if not os.path.exists(embeddings_path):
            print(f"   - embeddings.npy missing (run generate_embeddings.py)")
        print("=" * 60)


if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=True
    )
