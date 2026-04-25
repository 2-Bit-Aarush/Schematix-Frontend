"use client"

import { useEffect, useState } from "react"
import { IntroScreen } from "./intro-screen"
import { BackgroundParticles } from "./background-particles"
import { TopBar } from "./top-bar"
import { SearchBar } from "./search-bar"
import { uploadFile } from "@/lib/api"

interface SemantixAppProps {
onSearch: (query: string) => void
answer: string
loading: boolean
}

export function SemantixApp({ onSearch, answer, loading }: SemantixAppProps) {
const [showIntro, setShowIntro] = useState(true)
const [hasData, setHasData] = useState(false)
const [uploading, setUploading] = useState(false)
const [fileName, setFileName] = useState("")

useEffect(() => {
const timer = setTimeout(() => {
setShowIntro(false)
}, 2000)

return () => clearTimeout(timer)


}, [])

const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
const file = e.target.files?.[0]
if (!file) return

console.log("Uploading:", file.name)

setUploading(true)

try {
  const res = await uploadFile(file)

  console.log("Upload response:", res)

  if (res) {
    setHasData(true)
    setFileName(file.name)
  } else {
    alert("Upload failed. Check backend.")
  }
} catch (err) {
  console.error("Upload error:", err)
  alert("Upload error")
}

setUploading(false)

}

return ( <div className="relative h-screen w-full overflow-hidden bg-black">


  {/* Background */}
  <BackgroundParticles />
  <div className="absolute inset-0 bg-black/20 z-[1]" />

  {/* Intro */}
  <IntroScreen visible={showIntro} />

  {/* Main */}
  <div
    className={`relative z-10 min-h-screen flex flex-col transition-opacity duration-700 ${
      showIntro ? "opacity-0 pointer-events-none" : "opacity-100"
    }`}
  >
    <TopBar />

    <main className="flex-1 flex flex-col items-center justify-center px-6 space-y-6">

      {/* Upload */}
      <div className="text-center">
        <label className="cursor-pointer px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition">
          {uploading ? "Uploading..." : "Upload Document"}
          <input
            type="file"
            className="hidden"
            onChange={handleUpload}
          />
        </label>

        {fileName && (
          <p className="text-white/60 mt-2 text-sm">
            Uploaded: {fileName}
          </p>
        )}
      </div>

      {/* Search */}
      <SearchBar onSearch={hasData ? onSearch : () => {}} />

      {!hasData && (
        <p className="text-white/50 text-sm">
          Upload a document to enable search
        </p>
      )}

      {/* Loading */}
      {loading && (
        <p className="text-white mt-4">Thinking...</p>
      )}

      {/* Answer */}
      {answer && !loading && (
        <div className="mt-4 p-6 max-w-2xl w-full bg-white/5 border border-white/10 rounded-xl text-white">
          {answer}
        </div>
      )}

    </main>
  </div>
</div>


)
}
