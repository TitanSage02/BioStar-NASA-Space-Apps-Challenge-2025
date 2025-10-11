"use client""use client"



import { X, Search } from "lucide-react"import { X, Search } from "lucide-react"

import { useEffect } from "react"import { useEffect } from "react"



interface ConceptSidebarProps {interface ConceptSidebarProps {

  concept: string | null  concept: string | null

  onClose: () => void  onClose: () => void

  conceptData?: { name: string; description: string; relevance: number } | null  conceptData?: { name: string; description: string; relevance: number } | null

}}



const conceptDetails: Record<string, { definition: string; examples: string[] }> = {const conceptDetails: Record<string, { definition: string; examples: string[] }> = {

  Microgravity: {  Microgravity: {

    definition:    definition:

      "Microgravity is a state where gravitational force is significantly reduced, creating a sensation of weightlessness. In space, objects and living organisms are in constant free fall around Earth, producing this unique environment.",      "La microgravité est un état où la force gravitationnelle est considérablement réduite, créant une sensation d'apesanteur. Dans l'espace, les objets et les organismes vivants sont en chute libre constante autour de la Terre, ce qui produit cet environnement unique.",

    examples: [    examples: [

      "Astronauts float in the International Space Station",      "Les astronautes flottent dans la Station Spatiale Internationale",

      "Liquids form perfect spheres in microgravity",      "Les liquides forment des sphères parfaites en microgravité",

      "Plants grow in all directions without directional gravity",      "Les plantes poussent dans toutes les directions sans gravité directionnelle",

    ],    ],

  },  },

  Radiation: {  Radiation: {

    definition:    definition:

      "Space radiation consists of energetic particles and electromagnetic radiation from the sun and cosmic sources. It represents a major challenge for astronaut health and the survival of biological organisms in space.",      "Les radiations spatiales sont des particules énergétiques et des rayonnements électromagnétiques provenant du soleil et de sources cosmiques. Elles représentent un défi majeur pour la santé des astronautes et la survie des organismes biologiques dans l'espace.",

    examples: [    examples: [

      "Galactic cosmic rays crossing the solar system",      "Rayons cosmiques galactiques traversant le système solaire",

      "Solar flares emitting charged particles",      "Éruptions solaires émettant des particules chargées",

      "Protection necessary for long-duration missions",      "Protection nécessaire pour les missions de longue durée",

    ],    ],

  },  },

  "Cellular Adaptation": {  "Cellular Adaptation": {

    definition:    definition:

      "Cellular adaptation refers to changes cells undergo to survive in the space environment. These modifications include changes in gene expression, cellular structure, and metabolic functions.",      "L'adaptation cellulaire désigne les changements que subissent les cellules pour survivre dans l'environnement spatial. Ces modifications incluent des changements dans l'expression génétique, la structure cellulaire et les fonctions métaboliques.",

    examples: [    examples: [

      "Modification of gene expression in microgravity",      "Modification de l'expression des gènes en microgravité",

      "Changes in cell shape and structure",      "Changements dans la forme et la structure des cellules",

      "Adaptation of mitochondria to the space environment",      "Adaptation des mitochondries à l'environnement spatial",

    ],    ],

  },  },

  "Plant Growth": {  "Plant Growth": {

    definition:    definition:

      "Plant growth in microgravity studies how plants develop in space. Without directional gravity, plants must adapt their growth and orientation mechanisms.",      "La croissance des plantes en microgravité étudie comment les végétaux se développent dans l'espace. Sans gravité directionnelle, les plantes doivent adapter leurs mécanismes de croissance et d'orientation.",

    examples: [    examples: [

      "Roots growing in all directions",      "Racines poussant dans toutes les directions",

      "LED systems optimized for photosynthesis",      "Systèmes LED optimisés pour la photosynthèse",

      "Space gardens producing fresh vegetables on the ISS",      "Jardins spatiaux produisant des légumes frais dans l'ISS",

    ],    ],

  },  },

  "Human Physiology": {  "Human Physiology": {

    definition:    definition:

      "Human physiology in space studies how the human body reacts and adapts to space conditions. Changes include bone density loss, muscle atrophy, and cardiovascular modifications.",      "La physiologie humaine dans l'espace étudie comment le corps humain réagit et s'adapte aux conditions spatiales. Les changements incluent la perte de densité osseuse, l'atrophie musculaire et les modifications cardiovasculaires.",

    examples: [    examples: [

      "Loss of 1-2% bone density per month in microgravity",      "Perte de 1-2% de densité osseuse par mois en microgravité",

      "Muscle atrophy requiring 2 hours of daily exercise",      "Atrophie musculaire nécessitant 2 heures d'exercice quotidien",

      "Redistribution of body fluids toward the upper body",      "Redistribution des fluides corporels vers le haut du corps",

    ],    ],

  },  },

  "Space Missions": {  "Space Missions": {

    definition:    definition:

      "Space missions are planned expeditions to explore space, conduct scientific research, and test technologies necessary for long-duration space travel. They include missions to the ISS, the Moon, and Mars.",      "Les missions spatiales sont des expéditions planifiées pour explorer l'espace, mener des recherches scientifiques et tester les technologies nécessaires aux voyages spatiaux de longue durée. Elles incluent des missions vers l'ISS, la Lune et Mars.",

    examples: [    examples: [

      "6-month missions aboard the International Space Station",      "Missions de 6 mois à bord de la Station Spatiale Internationale",

      "Artemis program to return to the Moon",      "Programme Artemis pour retourner sur la Lune",

      "Preparation for crewed missions to Mars",      "Préparation des missions habitées vers Mars",

    ],    ],

  },  },

  "Isolation Effects": {  "Isolation Effects": {

    definition:    definition:

      "Isolation effects study the psychological and social impact of living in confined and isolated environments like spacecraft. Prolonged isolation can affect mental health, interpersonal relationships, and cognitive performance.",      "Les effets de l'isolement étudient l'impact psychologique et social de la vie dans des environnements confinés et isolés comme les vaisseaux spatiaux. L'isolement prolongé peut affecter la santé mentale, les relations interpersonnelles et les performances cognitives.",

    examples: [    examples: [

      "Psychological stress due to distance from Earth",      "Stress psychologique dû à l'éloignement de la Terre",

      "Group dynamics in confined spaces",      "Dynamiques de groupe dans des espaces confinés",

      "Importance of psychological support for astronauts",      "Importance du soutien psychologique pour les astronautes",

    ],    ],

  },  },

  "Bone Density": {  "Bone Density": {

    definition:    definition:

      "Bone density in microgravity is a major issue for astronauts. Without normal gravitational loading, bones lose calcium and become more fragile, increasing fracture risk.",      "La densité osseuse en microgravité est un enjeu majeur pour les astronautes. Sans la charge gravitationnelle normale, les os perdent du calcium et deviennent plus fragiles, augmentant le risque de fractures.",

    examples: [    examples: [

      "Loss of 1-2% bone density per month in microgravity",      "Perte de 1-2% de densité osseuse par mois en microgravité",

      "Resistance exercises to maintain bone health",      "Exercices de résistance pour maintenir la santé osseuse",

      "Calcium and vitamin D supplements for astronauts",      "Suppléments de calcium et vitamine D pour les astronautes",

    ],    ],

  },  },

}}



export function ConceptSidebar({ concept, onClose, conceptData }: ConceptSidebarProps) {export function ConceptSidebar({ concept, onClose, conceptData }: ConceptSidebarProps) {

  const isOpen = concept !== null  const isOpen = concept !== null

    

  // Use API data if available, otherwise use static data  // Use API data if available, otherwise use static data

  const details = conceptData   const details = conceptData 

    ? {    ? {

        definition: conceptData.description || "Detailed information not available.",        definition: conceptData.description || "Information détaillée non disponible.",

        examples: [] as string[]        examples: [] as string[]

      }      }

    : concept ? conceptDetails[concept] : null    : concept ? conceptDetails[concept] : null



  // Close on escape key  // Close on escape key

  useEffect(() => {  useEffect(() => {

    const handleEscape = (e: KeyboardEvent) => {    const handleEscape = (e: KeyboardEvent) => {

      if (e.key === "Escape") {      if (e.key === "Escape") {

        onClose()        onClose()

      }      }

    }    }

    if (isOpen) {    if (isOpen) {

      window.addEventListener("keydown", handleEscape)      window.addEventListener("keydown", handleEscape)

      return () => window.removeEventListener("keydown", handleEscape)      return () => window.removeEventListener("keydown", handleEscape)

    }    }

  }, [isOpen, onClose])  }, [isOpen, onClose])



  const googleSearchUrl = concept  const googleSearchUrl = concept

    ? `https://www.google.com/search?q=${encodeURIComponent(`${concept} space biology NASA`)}`    ? `https://www.google.com/search?q=${encodeURIComponent(`${concept} space biology NASA`)}`

    : ""    : ""



  if (!isOpen || !details) return null  if (!isOpen || !details) return null



  return (  return (

    <>    <>

      {/* Backdrop */}      {/* Backdrop */}

      <div      <div

        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300"        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300"

        onClick={onClose}        onClick={onClose}

      />      />

            

      {/* Modal */}      {/* Modal */}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

        <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">        <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">

          {/* Header */}          {/* Header */}

          <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">          <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">

            <h2 className="text-2xl font-bold text-primary">{concept}</h2>            <h2 className="text-2xl font-bold text-primary">{concept}</h2>

            <button            <button

              onClick={onClose}              onClick={onClose}

              className="p-2 hover:bg-secondary rounded-lg transition-colors"              className="p-2 hover:bg-secondary rounded-lg transition-colors"

              aria-label="Close"              aria-label="Fermer"

            >            >

              <X className="w-5 h-5" />              <X className="w-5 h-5" />

            </button>            </button>

          </div>          </div>



          {/* Content */}          {/* Content */}

          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">

            {/* Definition */}            {/* Definition */}

            <div className="mb-6">            <div className="mb-6">

              <h3 className="text-lg font-semibold mb-3 text-foreground">Definition</h3>              <h3 className="text-lg font-semibold mb-3 text-foreground">Définition</h3>

              <p className="text-muted-foreground leading-relaxed">{details.definition}</p>              <p className="text-muted-foreground leading-relaxed">{details.definition}</p>

            </div>            </div>



            {/* Examples */}            {/* Examples */}

            {details.examples && details.examples.length > 0 && (            {details.examples && details.examples.length > 0 && (

              <div className="mb-6">              <div className="mb-6">

                <h3 className="text-lg font-semibold mb-3 text-foreground">Concrete Examples</h3>                <h3 className="text-lg font-semibold mb-3 text-foreground">Exemples concrets</h3>

                <ul className="space-y-3">                <ul className="space-y-3">

                  {details.examples.map((example, index) => (                  {details.examples.map((example, index) => (

                    <li key={index} className="flex gap-3">                    <li key={index} className="flex gap-3">

                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />

                      <span className="text-muted-foreground leading-relaxed">{example}</span>                      <span className="text-muted-foreground leading-relaxed">{example}</span>

                    </li>                    </li>

                  ))}                  ))}

                </ul>                </ul>

              </div>              </div>

            )}            )}



            {/* Relevance Score (from API) */}            {/* Relevance Score (from API) */}

            {conceptData && conceptData.relevance && (            {conceptData && conceptData.relevance && (

              <div className="mb-6">              <div className="mb-6">

                <h3 className="text-lg font-semibold mb-3 text-foreground">Relevance</h3>                <h3 className="text-lg font-semibold mb-3 text-foreground">Pertinence</h3>

                <div className="flex items-center gap-3">                <div className="flex items-center gap-3">

                  <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">                  <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">

                    <div                     <div 

                      className="bg-blue-600 dark:bg-blue-400 h-full rounded-full transition-all duration-500"                      className="bg-blue-600 dark:bg-blue-400 h-full rounded-full transition-all duration-500"

                      style={{ width: `${conceptData.relevance * 100}%` }}                      style={{ width: `${conceptData.relevance * 100}%` }}

                    />                    />

                  </div>                  </div>

                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">

                    {(conceptData.relevance * 100).toFixed(0)}%                    {(conceptData.relevance * 100).toFixed(0)}%

                  </span>                  </span>

                </div>                </div>

              </div>              </div>

            )}            )}



            {/* Info Card */}            {/* Info Card */}

            <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20 mb-6">            <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20 mb-6">

              <p className="text-sm text-foreground">              <p className="text-sm text-foreground">

                <span className="font-semibold">💡 Did you know?</span> These concepts are essential to understanding                <span className="font-semibold">💡 Le saviez-vous ?</span> Ces concepts sont essentiels pour comprendre

                how life can adapt and thrive in the unique space environment.                comment la vie peut s'adapter et prospérer dans l'environnement spatial unique.

              </p>              </p>

            </div>            </div>

          </div>          </div>



          {/* Footer */}          {/* Footer */}

          <div className="p-6 border-t border-border bg-muted/30">          <div className="p-6 border-t border-border bg-muted/30">

            <a            <a

              href={googleSearchUrl}              href={googleSearchUrl}

              target="_blank"              target="_blank"

              rel="noopener noreferrer"              rel="noopener noreferrer"

              className="w-full flex items-center justify-center gap-3 p-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all shadow-lg shadow-primary/25"              className="w-full flex items-center justify-center gap-3 p-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all shadow-lg shadow-primary/25"

            >            >

              <Search className="w-5 h-5" />              <Search className="w-5 h-5" />

              <span className="font-medium">Search for more information</span>              <span className="font-medium">Rechercher plus d'informations</span>

            </a>            </a>

          </div>          </div>

        </div>        </div>

      </div>      </div>

    </>    </>

  )  )

}}

