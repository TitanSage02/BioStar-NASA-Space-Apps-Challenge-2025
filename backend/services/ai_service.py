import os
import json
import httpx
from typing import List, Dict
from mistralai import Mistral


class AIService:
    """
    AI Service using Mistral AI for answer generation and quiz creation
    """
    
    def __init__(self):
        """Initialize Mistral AI client"""
        api_key = os.getenv("MISTRAL_API_KEY")
        if api_key:
            self.client = Mistral(api_key=api_key)
            self.configured = True
        else:
            self.client = None
            self.configured = False
            print("⚠️  Warning: MISTRAL_API_KEY not found. AI features will be limited.")
    
    def is_configured(self) -> bool:
        """Check if AI service is configured"""
        return self.configured
    
    async def generate_answer(self, question: str, context: str) -> str:
        """
        Generate answer using Mistral AI with RAG context
        
        Args:
            question: User's question
            context: Retrieved context from RAG
            
        Returns:
            Generated answer
        """
        if not self.configured:
            return self._fallback_answer(question, context)
        
        # Build prompt
        prompt = f"""Tu es un assistant scientifique spécialisé en biologie spatiale et en sciences de la vie.
Ton rôle est de répondre aux questions en te basant sur les documents scientifiques fournis.

**CONTEXTE SCIENTIFIQUE:**
{context}

**QUESTION DE L'UTILISATEUR:**
{question}

**INSTRUCTIONS:**
- Réponds de manière claire et concise
- Utilise les informations du contexte fourni
- Si le contexte ne contient pas assez d'information, indique-le clairement
- Cite les documents sources quand tu utilises des informations spécifiques
- Reste factuel et scientifique

**RÉPONSE:**"""

        try:
            # Call Mistral AI with new API
            response = self.client.chat.complete(
                model="mistral-small-latest",
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.3,  # Low temperature for factual responses
                max_tokens=1000
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error calling Mistral AI: {e}")
            return self._fallback_answer(question, context)
    
    def _fallback_answer(self, question: str, context: str) -> str:
        """
        Fallback answer when AI is not available
        """
        # Simple extraction: return first relevant paragraph from context
        paragraphs = context.split('\n\n')
        relevant = [p for p in paragraphs if len(p) > 100][:2]
        
        answer = f"Basé sur les documents disponibles:\n\n"
        answer += "\n\n".join(relevant)
        answer += f"\n\n(Note: Cette réponse est basée sur une extraction simple. Pour une analyse plus approfondie, veuillez configurer l'API Mistral.)"
        
        return answer
    
    async def extract_concepts(self, answer: str, documents: List[Dict]) -> List[Dict]:
        """
        Extract key concepts from the answer and documents with AI-generated summaries
        
        Args:
            answer: Generated answer
            documents: Retrieved documents
            
        Returns:
            List of concepts with AI-generated ultra-concise summaries in French
        """
        concepts = []
        
        # Process top 5 concepts
        for doc in documents[:5]:
            full_description = doc.get('summary', '') + '\n' + doc.get('full_text', '')[:500]
            
            # Generate French concept name and ultra-concise summary with Mistral AI
            concept_info = await self.extract_french_concept(doc['pub_id'], full_description)
            
            concepts.append({
                "name": concept_info['name'],  # French concept name
                "description": concept_info['description'],  # AI-generated ultra-concise summary
                "relevance": doc.get('relevance_score', 0.5)
            })
        
        return concepts
    
    async def extract_french_concept(self, original_title: str, full_context: str) -> Dict[str, str]:
        """
        Generate French concept name and ultra-concise summary using Mistral AI
        
        Args:
            original_title: Original publication title
            full_context: Full context/description from the document
            
        Returns:
            Dict with 'name' (French concept title) and 'description' (ultra-concise summary)
        """
        if not self.configured:
            return self._fallback_french_concept(original_title, full_context)
        
        prompt = f"""Tu es un expert en vulgarisation scientifique. À partir de ce document scientifique, extrais le concept clé principal.

**DOCUMENT ORIGINAL:**
{original_title}

**CONTEXTE:**
{full_context[:1000]}

**INSTRUCTIONS:**
- Génère un NOM DE CONCEPT en français (2-5 mots maximum, clair et accrocheur)
- Génère un RÉSUMÉ ULTRA-CONCIS en français (2-3 phrases courtes maximum)
- Format JSON strict:

{{
  "name": "Nom du concept en français",
  "description": "Résumé ultra-concis en 2-3 phrases."
}}

**RÉPONDS UNIQUEMENT EN JSON:**"""

        try:
            response = self.client.chat.complete(
                model="mistral-small-latest",
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.3,
                max_tokens=200
            )
            
            content = response.choices[0].message.content.strip()
            
            # Extract JSON from response
            start_idx = content.find('{')
            end_idx = content.rfind('}') + 1
            
            if start_idx != -1 and end_idx > start_idx:
                json_str = content[start_idx:end_idx]
                result = json.loads(json_str)
                return result
            else:
                raise ValueError("No JSON found in response")
                
        except Exception as e:
            print(f"Error extracting French concept: {e}")
            return self._fallback_french_concept(original_title, full_context)
    
    def _fallback_french_concept(self, original_title: str, context: str) -> Dict[str, str]:
        """
        Fallback French concept extraction (simple processing)
        """
        # Simple French concept name from title
        name = original_title[:60] if len(original_title) <= 60 else original_title[:57] + "..."
        
        # Simple summary truncation
        summary = context[:200].strip()
        if len(context) > 200:
            summary += "..."
        
        return {
            "name": name,
            "description": summary
        }
    
    async def generate_quiz(
        self, 
        context: str, 
        difficulty: str = "medium", 
        num_questions: int = 5
    ) -> List[Dict]:
        """
        Generate quiz questions based on context
        
        Args:
            context: Content to generate quiz from
            difficulty: Difficulty level (easy, medium, hard)
            num_questions: Number of questions to generate
            
        Returns:
            List of quiz questions
        """
        if not self.configured:
            return self._fallback_quiz(context, num_questions)
        
        prompt = f"""Tu es un créateur de quiz scientifique. Génère {num_questions} questions à choix multiples basées sur le contexte suivant.

**CONTEXTE:**
{context[:2000]}

**INSTRUCTIONS:**
- Crée {num_questions} questions de difficulté {difficulty}
- Chaque question doit avoir 4 options
- Fournis l'index de la bonne réponse (0-3)
- Ajoute une explication pour chaque bonne réponse
- Format JSON strict:

[
  {{
    "question": "Question ici?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Explication de la réponse"
  }}
]

**GÉNÈRE LE QUIZ AU FORMAT JSON:**"""

        try:
            response = self.client.chat.complete(
                model="mistral-small-latest",
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.5,
                max_tokens=2000
            )
            
            content = response.choices[0].message.content
            
            # Extract JSON from response
            start_idx = content.find('[')
            end_idx = content.rfind(']') + 1
            
            if start_idx != -1 and end_idx > start_idx:
                json_str = content[start_idx:end_idx]
                questions = json.loads(json_str)
                return questions
            else:
                raise ValueError("No JSON found in response")
                
        except Exception as e:
            print(f"Error generating quiz with AI: {e}")
            return self._fallback_quiz(context, num_questions)
    
    def _fallback_quiz(self, context: str, num_questions: int) -> List[Dict]:
        """
        Fallback quiz generation (basic example questions)
        """
        questions = [
            {
                "question": "Selon le contexte fourni, quel est le sujet principal abordé?",
                "options": [
                    "Biologie spatiale",
                    "Astronomie",
                    "Physique quantique",
                    "Chimie organique"
                ],
                "correctAnswer": 0,
                "explanation": "Le contexte traite principalement de biologie spatiale et sciences de la vie."
            },
            {
                "question": "Quelle est l'importance de cette recherche?",
                "options": [
                    "Comprendre les effets de l'espace sur les organismes vivants",
                    "Développer de nouveaux matériaux",
                    "Améliorer les télescopes",
                    "Créer de nouveaux carburants"
                ],
                "correctAnswer": 0,
                "explanation": "La recherche vise à comprendre comment l'environnement spatial affecte la biologie."
            }
        ]
        
        return questions[:num_questions]
    
    async def summarize_concept(self, concept_name: str, full_context: str) -> str:
        """
        Generate ultra-concise summary for a concept using Mistral AI
        
        Args:
            concept_name: Name of the concept
            full_context: Full context/description from the document
            
        Returns:
            Ultra-concise summary (2-3 sentences max)
        """
        if not self.configured:
            return self._fallback_concept_summary(full_context)
        
        prompt = f"""Tu es un expert en vulgarisation scientifique. Résume ce concept de manière ULTRA-CONCISE.

**CONCEPT:** {concept_name}

**CONTEXTE COMPLET:**
{full_context[:1500]}

**INSTRUCTIONS:**
- Maximum 2-3 phrases courtes
- Va à l'essentiel absolu
- Langage simple et clair
- Pas de détails superflus
- Focalise sur l'idée centrale uniquement

**RÉSUMÉ ULTRA-CONCIS:**"""

        try:
            response = self.client.chat.complete(
                model="mistral-small-latest",
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.2,  # Very low for concise, factual summaries
                max_tokens=150  # Force brevity
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            print(f"Error summarizing concept: {e}")
            return self._fallback_concept_summary(full_context)
    
    def _fallback_concept_summary(self, context: str) -> str:
        """
        Fallback concept summary (simple truncation)
        """
        # Take first 200 characters
        summary = context[:200].strip()
        if len(context) > 200:
            summary += "..."
        return summary
