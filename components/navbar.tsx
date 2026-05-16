"use client"

import { useState } from "react"
import Link from "next/link"
import { Sparkles, Menu, X } from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-[#09090B]/80 backdrop-blur-md">
      <div className="w-full flex justify-center px-6 py-4">
        <div className="w-full max-w-4xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-white font-semibold">Gemini-sparks</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Features
            </a>
            <a href="#use-cases" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Use Cases
            </a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">
              FAQ
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#waitlist"
              className="text-sm text-white bg-amber-600 hover:bg-amber-500 px-3.5 py-1.5 rounded-md transition-colors"
            >
              Join Waitlist
            </a>
          </div>
          <button
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#09090B]/95 backdrop-blur-md px-6 py-4">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Features
            </a>
            <a href="#use-cases" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Use Cases
            </a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">
              FAQ
            </a>
            <a
              href="#waitlist"
              className="text-sm text-white bg-amber-600 hover:bg-amber-500 px-3.5 py-2 rounded-md transition-colors text-center"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
