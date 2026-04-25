"use client"

import { useState } from "react"
import { useSession, signIn } from "next-auth/react"
import { askQuery } from "@/lib/api"
import { SemantixApp } from "@/components/semantix/semantix-app"
import { FlickeringGrid } from "@/registry/magicui/flickering-grid"

export default function Home() {
const { data: session, status } = useSession()

const [answer, setAnswer] = useState("")
const [loading, setLoading] = useState(false)

const handleSearch = async (query: string) => {
if (!query.trim()) return


setLoading(true)

const res = await askQuery(query)

if (res) {
  setAnswer(res.answer || "No answer found")
}

setLoading(false)


}

// Loading state
if (status === "loading") {
return ( <div className="h-screen flex items-center justify-center text-white bg-black">
Loading... </div>
)
}

// Not logged in
if (!session) {
return ( <div className="relative h-screen w-full overflow-hidden bg-black">


    {/* Grid Background */}
    <FlickeringGrid className="absolute inset-0 z-0" />

    {/* Glass Panel */}
    <div className="relative z-10 flex items-center justify-center h-full">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 flex flex-col items-center gap-6">

        <h1 className="text-white text-2xl font-semibold">
          Welcome to Semantix
        </h1>

        <button
          onClick={() => signIn("google")}
          className="px-6 py-2 bg-white text-black rounded-lg hover:bg-white/80 transition"
        >
          Sign in with Google
        </button>

      </div>
    </div>

  </div>
)


}

// Logged in
return ( <SemantixApp
   onSearch={handleSearch}
   answer={answer}
   loading={loading}
 />
)
}
