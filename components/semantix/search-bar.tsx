"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { TypingAnimation } from "@/registry/magicui/typing-animation"

interface SearchBarProps {
onSearch: (query: string) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
const [query, setQuery] = useState("")
const [isFocused, setIsFocused] = useState(false)
const [loading, setLoading] = useState(false)

const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault()

if (!query.trim()) return

setLoading(true)
await onSearch(query)
setLoading(false)

}

return ( <form onSubmit={handleSubmit} className="w-full max-w-[500px] mx-auto"> <div className="relative">

    {/* Search Icon */}
    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 z-10" />

    {/* Typing Animation Placeholder */}
    {!query && !isFocused && (
      <div className="absolute left-12 top-1/2 -translate-y-1/2 pointer-events-none z-20 text-white/60">
        <TypingAnimation duration={80}>
          Type search query here...
        </TypingAnimation>
      </div>
    )}

    {/* Input */}
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="w-full px-12 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
    />

    {/* Submit Button */}
    <button
      type="submit"
      disabled={loading}
      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
    >
      {loading ? (
        <span className="text-xs text-white">...</span>
      ) : (
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      )}
    </button>

  </div>
</form>

)
}
