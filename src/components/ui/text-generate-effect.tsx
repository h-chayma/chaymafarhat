"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function TextGenerateEffect({ words, className = "" }: { words: string; className?: string }) {
  const [renderedText, setRenderedText] = useState("")
  const [isComplete, setIsComplete] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < words.length) {
      const timeout = setTimeout(() => {
        setRenderedText((prev) => prev + words[index])
        setIndex(index + 1)
      }, 30)

      return () => clearTimeout(timeout)
    } else {
      setIsComplete(true)
    }
  }, [index, words])

  return (
    <div className={className}>
      <p className="text-muted-foreground">
        {renderedText}
        {!isComplete && (
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.8 }}
            className="inline-block ml-1 h-4 w-1 bg-accent"
          />
        )}
      </p>
    </div>
  )
}