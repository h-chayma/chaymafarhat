"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function GlowingStarsBackgroundCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const [mouseEnter, setMouseEnter] = useState(false)

  return (
    <div
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
      className={cn("h-full w-full bg-[#0a0a0a] p-4 rounded-xl border border-white/[0.08] relative", className)}
    >
      <div className="absolute inset-0 h-full w-full bg-[#0a0a0a]" />
      <GlowingStars mouseEnter={mouseEnter} />
      <div className="relative z-50">{children}</div>
    </div>
  )
}

const GlowingStars = ({ mouseEnter }: { mouseEnter: boolean }) => {
  const stars = 25
  const columns = 10

  const generateRandomColor = () => {
    const colors = ["#f472b6", "#f9a8d4", "#fbcfe8"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  return (
    <div className="absolute inset-0 h-full w-full">
      {[...Array(stars)].map((_, i) => {
        const columnPosition = i % columns
        const columnWidth = 100 / columns
        const horizontalPosition = columnWidth * columnPosition + columnWidth / 2
        const verticalPosition = Math.random() * 100
        const size = Math.random() * 1.5 + 0.5
        const color = generateRandomColor()
        const delay = Math.random() * 1.5
        const duration = Math.random() * 2 + 2

        return (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${horizontalPosition}%`,
              top: `${verticalPosition}%`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: color,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              mouseEnter
                ? {
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }
                : { scale: 0, opacity: 0 }
            }
            transition={{
              duration,
              delay,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 0.5,
            }}
          />
        )
      })}
    </div>
  )
}