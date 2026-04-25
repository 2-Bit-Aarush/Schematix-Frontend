"use client"

import { Particles } from "@/registry/magicui/particles"

export function BackgroundParticles() {
  return (
    <>
      {/* Static white particles - no re-render on color change */}
      <Particles
        className="absolute inset-0 w-full h-full z-0"
        quantity={140}
        ease={60}
        color="#ffffff"
      />
      
      {/* Animated gradient overlay for color effect */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none opacity-30 
          bg-gradient-to-r from-blue-500/20 via-red-500/20 via-yellow-500/20 to-green-500/20 
          animate-pulse"
        style={{ animationDuration: '4s' }}
      />
    </>
  )
}
