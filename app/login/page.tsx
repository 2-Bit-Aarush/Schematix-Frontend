import { LoginCard } from "@/components/login-card"
import { FlickeringGrid } from "@/components/ui/flickering-grid"

export default function Home() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center bg-black text-white font-sans">
      {/* Flickering Grid */}
      <FlickeringGrid
        className="absolute inset-0 size-full z-0"
        squareSize={4}
        gridGap={6}
        color="#ffffff"
        maxOpacity={0.7}
        flickerChance={0.15}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      {/* Auth Card */}
      <div className="relative z-10 flex items-center justify-center">
        <LoginCard />
      </div>
    </div>
  );
}
