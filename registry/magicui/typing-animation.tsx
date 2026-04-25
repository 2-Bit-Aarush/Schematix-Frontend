"use client"

import { useEffect, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface TypingAnimationProps {
  children?: React.ReactNode
  text?: string
  duration?: number
  className?: string
}

export function TypingAnimation({
  children,
  text,
  duration = 100,
  className,
}: TypingAnimationProps) {
  const displayText = text || (typeof children === "string" ? children : "")
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  const typeText = useCallback(() => {
    setDisplayedText("")
    setIsTyping(true)
    let currentIndex = 0

    const typingInterval = setInterval(() => {
      if (currentIndex < displayText.length) {
        setDisplayedText(displayText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typingInterval)
        setIsTyping(false)
        // Restart typing after a pause
        setTimeout(() => {
          typeText()
        }, 2000)
      }
    }, duration)

    return typingInterval
  }, [displayText, duration])

  useEffect(() => {
    const interval = typeText()
    return () => clearInterval(interval)
  }, [typeText])

  return (
    <span className={cn("", className)}>
      {displayedText}
      <span className={cn("ml-0.5", isTyping ? "animate-pulse" : "opacity-0")}>|</span>
    </span>
  )
}
