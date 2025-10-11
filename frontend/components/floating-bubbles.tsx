"use client"

import React, { useEffect, useState } from "react"

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  vx: number
  vy: number
}

export function FloatingBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])

  useEffect(() => {
    const createBubble = (): Bubble => {
      const size = Math.random() * 40 + 10 // 10px to 50px
      return {
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100 + 100, // Start below the screen
        size,
        opacity: Math.random() * 0.5 + 0.2, // 0.2 to 0.7
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(Math.random() * 0.5 + 0.2), // Move upwards
      }
    }

    const initialBubbles = Array.from({ length: 25 }, createBubble)
    setBubbles(initialBubbles)

    let animationFrameId: number

    const animate = () => {
      setBubbles((currentBubbles) =>
        currentBubbles.map((b) => {
          let newY = b.y + b.vy
          let newX = b.x + b.vx

          // Reset bubble if it goes off-screen
          if (newY < -20) {
            return { ...createBubble(), y: 120 }
          }

          // Bounce off sides
          if (newX < 0 || newX > 100) {
            b.vx *= -1
          }

          return { ...b, x: newX, y: newY }
        }),
      )
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full bg-blue-200/20"
          style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            opacity: bubble.opacity,
            transform: "translate(-50%, -50%)",
            transition: "top 100ms linear, left 100ms linear",
          }}
        />
      ))}
    </div>
  )
}
