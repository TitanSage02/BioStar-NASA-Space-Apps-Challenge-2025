"use client"

import { X, Search } from "lucide-react"
import { useEffect } from "react"

interface ConceptSidebarProps {
  concept: string | null
  onClose: () => void
  conceptData?: { name: string; description: string; relevance: number } | null
}

const conceptDetails: Record<string, { definition: string; examples: string[] }> = {
  Microgravity: {
    definition:
      "Microgravity is a state where gravitational force is significantly reduced, creating a sensation of weightlessness. In space, objects and living organisms are in constant free fall around Earth, producing this unique environment.",
    examples: [
      "Astronauts float in the International Space Station",
      "Liquids form perfect spheres in microgravity",
      "Plants grow in all directions without directional gravity",
    ],
  },
  Radiation: {
    definition:
      "Space radiation consists of energetic particles and electromagnetic radiation from the sun and cosmic sources. It represents a major challenge for astronaut health and the survival of biological organisms in space.",
    examples: [
      "Galactic cosmic rays crossing the solar system",
      "Solar flares emitting charged particles",
      "Protection necessary for long-duration missions",
    ],
  },
}

export function ConceptSidebar({ concept, onClose, conceptData }: ConceptSidebarProps) {
  const isOpen = concept !== null
    
  const details = conceptData 
    ? {
        definition: conceptData.description || "Detailed information not available.",
        examples: [] as string[]
      }
    : concept ? conceptDetails[concept] : null

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleEscape)
      return () => window.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen || !details) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-96 bg-white z-50 p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold">{concept}</h2>
        <button onClick={onClose} className="absolute top-4 right-4">
          <X className="w-5 h-5" />
        </button>
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Definition</h3>
          <p>{details.definition}</p>
        </div>
        {details.examples && details.examples.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Examples</h3>
            <ul>
              {details.examples.map((example, index) => (
                <li key={index}>{example}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}