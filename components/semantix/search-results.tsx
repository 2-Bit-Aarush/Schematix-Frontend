"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BorderBeam } from "@/registry/magicui/border-beam"

export interface SearchResult {
  title: string
  content: string
}

interface SearchResultsProps {
  results?: SearchResult[]
}

export function SearchResults({ results = [] }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-10">
        <p className="text-center text-white/50">
          No results yet. Try searching for something.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-10 w-full max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg space-y-4">
      <h2 className="text-white text-lg font-semibold">
        Search Results
      </h2>
      
      {results.map((result, index) => (
        <Card 
          key={index} 
          className="relative overflow-hidden bg-white/5 border border-white/10"
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-lg">{result.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-white/70 text-sm leading-relaxed">{result.content}</p>
          </CardContent>
          <BorderBeam duration={8} size={100} />
        </Card>
      ))}
    </div>
  )
}
