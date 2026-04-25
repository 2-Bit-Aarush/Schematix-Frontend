"use client"

import { AuroraText } from "@/registry/magicui/aurora-text"

interface IntroScreenProps {
  visible: boolean
}

export function IntroScreen({ visible }: IntroScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-7xl">
        <AuroraText>Semantix</AuroraText>
      </h1>
      <p className="mt-4 text-white/60 text-lg">by team Bugged Brains</p>
    </div>
  )
}
