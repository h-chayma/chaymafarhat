"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { useMousePosition } from "@/hooks/use-mouse-position"

interface SparklesProps {
  id?: string
  className?: string
  background?: string
  minSize?: number
  maxSize?: number
  speed?: number
  particleColor?: string
  particleDensity?: number
}

export const SparklesCore = ({
  id,
  className,
  background = "transparent",
  minSize = 0.4,
  maxSize = 1,
  speed = 1,
  particleColor = "#FFF",
  particleDensity = 100,
}: SparklesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mousePosition = useMousePosition()
  const mouse = useRef({ x: 0, y: 0 })
  const canvasSize = useRef({ w: 0, h: 0 })
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio : 1

  useEffect(() => {
    if (mousePosition.x !== null && mousePosition.y !== null) {
      mouse.current.x = mousePosition.x
      mouse.current.y = mousePosition.y
    }
  }, [mousePosition])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvasSize.current.w = canvas.offsetWidth
    canvasSize.current.h = canvas.offsetHeight
    canvas.width = canvasSize.current.w * dpr
    canvas.height = canvasSize.current.h * dpr
    ctx.scale(dpr, dpr)

    const particles: Particle[] = []

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string

      constructor() {
        this.x = Math.random() * canvasSize.current.w
        this.y = Math.random() * canvasSize.current.h
        this.size = Math.random() * (maxSize - minSize) + minSize
        this.speedX = Math.random() * speed * 2 - speed
        this.speedY = Math.random() * speed * 2 - speed
        this.color = particleColor
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvasSize.current.w) {
          this.x = 0
        } else if (this.x < 0) {
          this.x = canvasSize.current.w
        }

        if (this.y > canvasSize.current.h) {
          this.y = 0
        } else if (this.y < 0) {
          this.y = canvasSize.current.h
        }

        // Interaction with mouse
        const dx = mouse.current.x - this.x
        const dy = mouse.current.y - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 100

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance
          const directionX = dx / distance || 0
          const directionY = dy / distance || 0
          this.speedX -= directionX * force * 0.5
          this.speedY -= directionY * force * 0.5
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const particleCount = Math.min(particleDensity, 500) // Cap at 500 for performance
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.update()
        p.draw(ctx)
      })
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvasSize.current.w = canvas.offsetWidth
      canvasSize.current.h = canvas.offsetHeight
      canvas.width = canvasSize.current.w * dpr
      canvas.height = canvasSize.current.h * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [dpr, maxSize, minSize, particleColor, particleDensity, speed])

  return <canvas ref={canvasRef} id={id} className={cn("absolute inset-0", className)} style={{ background }} />
}