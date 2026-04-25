"use client"

import { useEffect, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"

interface ParticlesProps {
  className?: string
  quantity?: number
  ease?: number
  color?: string
  refresh?: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  size: number
  alpha: number
  targetAlpha: number
}

export function Particles({
  className,
  quantity = 100,
  ease = 60,
  color = "#ffffff",
  refresh = false,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>()
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const isIdleRef = useRef(false)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout>>()
  const settleFactorRef = useRef(1) // 1 = full motion, 0 = settled

  const hexToRgb = useCallback((hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 255, g: 255, b: 255 }
  }, [])

  const initParticles = useCallback(
    (width: number, height: number) => {
      particlesRef.current = Array.from({ length: quantity }, () => {
        const vx = (Math.random() - 0.5) * 0.8
        const vy = (Math.random() - 0.5) * 0.8
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx,
          vy,
          baseVx: vx * 0.1, // Slow base drift when settled
          baseVy: vy * 0.1,
          size: Math.random() * 2 + 0.5,
          alpha: Math.random() * 0.5 + 0.1,
          targetAlpha: Math.random() * 0.5 + 0.1,
        }
      })
    },
    [quantity]
  )

  const animate = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const rgb = hexToRgb(color)
      const isIdle = isIdleRef.current

      // Gradually adjust settle factor
      if (isIdle) {
        settleFactorRef.current = Math.max(0.05, settleFactorRef.current * 0.98)
      } else {
        settleFactorRef.current = Math.min(1, settleFactorRef.current + 0.05)
      }

      const settleFactor = settleFactorRef.current

      ctx.clearRect(0, 0, width, height)

      particlesRef.current.forEach((particle) => {
        const mx = mouseRef.current.x
        const my = mouseRef.current.y
        const dx = mx - particle.x
        const dy = my - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const interactionRadius = 120

        // Cursor interaction - gentle repulsion when cursor is near
        if (distance < interactionRadius && distance > 0) {
          const force = ((interactionRadius - distance) / interactionRadius) * 0.3
          const angle = Math.atan2(dy, dx)
          
          // Repel particles away from cursor
          particle.vx -= Math.cos(angle) * force
          particle.vy -= Math.sin(angle) * force
          
          // Add slight random jitter for organic feel
          particle.vx += (Math.random() - 0.5) * 0.1
          particle.vy += (Math.random() - 0.5) * 0.1
        }

        // Apply velocity with settling
        const effectiveVx = particle.vx * settleFactor + particle.baseVx * (1 - settleFactor)
        const effectiveVy = particle.vy * settleFactor + particle.baseVy * (1 - settleFactor)
        
        particle.x += effectiveVx
        particle.y += effectiveVy

        // Dampen velocity over time (friction)
        particle.vx *= 0.98
        particle.vy *= 0.98

        // Clamp velocity to prevent excessive speeds
        const maxSpeed = 2
        const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy)
        if (speed > maxSpeed) {
          particle.vx = (particle.vx / speed) * maxSpeed
          particle.vy = (particle.vy / speed) * maxSpeed
        }

        // Ease alpha
        particle.alpha += (particle.targetAlpha - particle.alpha) / ease

        // Soft boundary wrap
        if (particle.x < -10) particle.x = width + 10
        if (particle.x > width + 10) particle.x = -10
        if (particle.y < -10) particle.y = height + 10
        if (particle.y > height + 10) particle.y = -10

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${particle.alpha})`
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(() =>
        animate(ctx, width, height)
      )
    },
    [color, ease, hexToRgb]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width
      canvas.height = height
      initParticles(width, height)
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
      
      // Reset idle state on mouse move
      isIdleRef.current = false
      
      // Clear existing timer and set new one
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current)
      }
      idleTimerRef.current = setTimeout(() => {
        isIdleRef.current = true
      }, 1500)
    }

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
      isIdleRef.current = true
    }

    resizeCanvas()
    
    // Initial settling after page load
    setTimeout(() => {
      isIdleRef.current = true
    }, 2500)

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    animate(ctx, canvas.width, canvas.height)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current)
      }
    }
  }, [initParticles, animate, refresh])

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none", className)}
    />
  )
}
