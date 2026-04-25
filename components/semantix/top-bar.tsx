"use client"

import { signOut, useSession } from "next-auth/react"
import { useState, useRef, useEffect } from "react"
import { User, History, LogOut, X } from "lucide-react"
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button"

const mockSearchHistory = [
{ query: "machine learning algorithms", time: "2 min ago" },
{ query: "neural network architecture", time: "15 min ago" },
{ query: "transformer models explained", time: "1 hour ago" },
{ query: "deep learning fundamentals", time: "3 hours ago" },
{ query: "natural language processing", time: "Yesterday" },
{ query: "computer vision techniques", time: "Yesterday" },
{ query: "reinforcement learning basics", time: "2 days ago" },
]

export function TopBar() {
const { data: session } = useSession()

const [isOpen, setIsOpen] = useState(false)
const [username, setUsername] = useState("Aarush")
const [isModalOpen, setIsModalOpen] = useState(false)
const [showHistory, setShowHistory] = useState(false)
const [tempUsername, setTempUsername] = useState("")
const dropdownRef = useRef<HTMLDivElement>(null)

useEffect(() => {
function handleClickOutside(event: MouseEvent) {
if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
setIsOpen(false)
}
}


document.addEventListener("mousedown", handleClickOutside)
return () => document.removeEventListener("mousedown", handleClickOutside)


}, [])

const openModal = () => {
setTempUsername(username)
setIsModalOpen(true)
setIsOpen(false)
}

const openHistory = () => {
setShowHistory(true)
setIsOpen(false)
}

const handleSave = () => {
if (tempUsername.trim()) {
setUsername(tempUsername.trim())
}
setIsModalOpen(false)
}

const handleCancel = () => {
setIsModalOpen(false)
}

return (
<> <header className="relative z-10 flex items-center justify-between px-6 py-4">


    {/* Profile */}
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <User className="w-5 h-5 text-white/60" />
      </button>

      {/* Dropdown */}
      <div
        className={`absolute top-full left-0 mt-2 w-56 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-xl overflow-hidden transition-all duration-200 origin-top-left ${
          isOpen 
            ? "opacity-100 scale-100 pointer-events-auto" 
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* User Info */}
        <div className="flex flex-col items-center py-5 px-4">
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3">
            <User className="w-8 h-8 text-white/60" />
          </div>

          <span className="text-white font-semibold">
            {session?.user?.name || username}
          </span>

          <span className="text-white/50 text-sm">
            {session?.user?.email || "Signed in"}
          </span>
        </div>

        <div className="border-t border-white/10" />

        {/* Actions */}
        <div className="py-2 px-2">
          <button 
            onClick={openModal}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-white/80 hover:bg-white/10 rounded-lg"
          >
            <User size={16} />
            <span>Change Username</span>
          </button>

          <button 
            onClick={openHistory}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-white/80 hover:bg-white/10 rounded-lg"
          >
            <History size={16} />
            <span>Search History</span>
          </button>

          <div className="border-t border-white/10 my-2" />

          {/* ✅ HARD FIXED LOGOUT */}
          <button
            onClick={async () => {
              console.log("Logout clicked")

              await signOut({ redirect: false })

              // Force reload to clear session UI
              window.location.href = "/"
            }}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-red-400 hover:bg-white/10 rounded-lg"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>

    {/* Center */}
    <nav className="absolute left-1/2 -translate-x-1/2">
      <span className="text-white font-medium">Home</span>
    </nav>

    {/* Right */}
    <div>
      <InteractiveHoverButton>Upload Docs</InteractiveHoverButton>
    </div>
  </header>

  {/* Username Modal */}
  {isModalOpen && (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={handleCancel} />
      
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div 
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-full max-w-sm pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between mb-4">
            <h2 className="text-white font-semibold">Change Username</h2>
            <button onClick={handleCancel}>
              <X size={20} />
            </button>
          </div>

          <input
            value={tempUsername}
            onChange={(e) => setTempUsername(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded"
          />

          <div className="flex justify-end gap-2 mt-4">
            <button onClick={handleCancel}>Cancel</button>
            <button onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>
    </>
  )}
</>


)
}
