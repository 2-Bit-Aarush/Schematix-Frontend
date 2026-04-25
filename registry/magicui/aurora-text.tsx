"use client"

import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AuroraTextProps {
  children: ReactNode
  className?: string
}

export function AuroraText({ children, className }: AuroraTextProps) {
  return (
    <span
      className={cn(
        "relative inline-block bg-clip-text text-transparent animate-aurora",
        className
      )}
      style={
        {
          backgroundImage:
            "linear-gradient(90deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3, #54a0ff, #ff6b6b)",
          backgroundSize: "200% auto",
          "--aurora-duration": "3s",
        } as CSSProperties
      }
    >
      {children}
    </span>
  )
}
