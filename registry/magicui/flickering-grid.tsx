"use client"

import { useEffect, useRef } from "react"

export function FlickeringGrid({
className = "",
squareSize = 4,
gridGap = 6,
color = "#9CA3AF",
maxOpacity = 0.4, // softer
speed = 0.05, // 🔥 smaller = slower smoother motion
}: {
className?: string
squareSize?: number
gridGap?: number
color?: string
maxOpacity?: number
speed?: number
}) {
const canvasRef = useRef<HTMLCanvasElement>(null)

useEffect(() => {
const canvas = canvasRef.current
if (!canvas) return


const ctx = canvas.getContext("2d")
if (!ctx) return

let animationFrameId: number
let time = 0

const draw = () => {
  const width = (canvas.width = window.innerWidth)
  const height = (canvas.height = window.innerHeight)

  ctx.clearRect(0, 0, width, height)

  time += speed

  for (let x = 0; x < width; x += squareSize + gridGap) {
    for (let y = 0; y < height; y += squareSize + gridGap) {
      // 🌊 smooth wave-based opacity (no randomness)
      const opacity =
        (Math.sin(x * 0.01 + y * 0.01 + time) + 1) / 2

      ctx.globalAlpha = opacity * maxOpacity
      ctx.fillStyle = color
      ctx.fillRect(x, y, squareSize, squareSize)
    }
  }

  animationFrameId = requestAnimationFrame(draw)
}

draw()

return () => cancelAnimationFrame(animationFrameId)


}, [squareSize, gridGap, color, maxOpacity, speed])

return <canvas ref={canvasRef} className={className} />
}
