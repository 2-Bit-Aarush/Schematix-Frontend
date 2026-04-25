"use client"

import type { ReactNode, MouseEvent } from "react"
import { useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function InteractiveHoverButton({
  children,
  className,
  onClick,
}: InteractiveHoverButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }, [])

  return (
    <button
      className={cn(
        "relative overflow-hidden px-6 py-2.5 rounded-lg",
        "bg-white/10 backdrop-blur-md border border-white/20",
        "text-white font-medium text-sm",
        "transition-all duration-300 ease-out",
        "hover:bg-white/20 hover:border-white/30",
        "hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]",
        "active:scale-95",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={onClick}
    >
      {/* Glow effect that follows cursor */}
      <span
        className={cn(
          "absolute w-24 h-24 rounded-full pointer-events-none",
          "bg-gradient-radial from-white/30 to-transparent",
          "transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          left: position.x - 48,
          top: position.y - 48,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
        }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  )
}
