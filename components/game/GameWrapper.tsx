"use client"

import dynamic from "next/dynamic"

const GameComponent = dynamic(() => import("@/components/game/Game"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-gradient-to-b from-[#1a0a2e] via-[#c44569] to-[#ffd93d] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Autorickshaw Odyssey
        </h1>
        <p className="text-xl text-white/80">Loading your journey...</p>
        <div className="mt-8 flex justify-center gap-2">
          <div
            className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="w-3 h-3 bg-orange-400 rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  ),
})

export default function GameWrapper() {
  return <GameComponent />
}
