"use client"

import { motion } from "framer-motion"
import { ChevronRight, Plus, Sparkles, Layers, Wand2 } from "lucide-react"

const featureCards = [
  {
    title: "Idea-to-prompt workflows",
    description: "Turn rough notes into structured prompts",
    icon: Sparkles,
  },
  {
    title: "Template libraries",
    description: "Pre-built frameworks for common use cases",
    icon: Layers,
  },
  {
    title: "Iterative refinement",
    description: "Refine and evolve your prompts over time",
    icon: Wand2,
  },
]

export function FeatureCardsSection() {
  return (
    <div id="features" className="relative z-20 py-40" style={{ backgroundColor: "#09090B" }}>
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: "20%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, transparent 100%)",
        }}
      />
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-5xl">
          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-white max-w-md"
              style={{
                letterSpacing: 0,
                fontVariationSettings: '"opsz" 28',
                fontWeight: 538,
                lineHeight: 1.1,
              }}
            >
              Your AI creative workspace
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-md"
            >
              <p className="text-zinc-400 leading-relaxed">
                Gemini-sparks is designed for the creative process that happens before you hit send. Organize ideas,
                structure prompts, and build a library of reusable creative directions.{" "}
                <a href="#waitlist" className="text-amber-400 inline-flex items-center gap-1 hover:underline">
                  Get early access <ChevronRight className="w-4 h-4" />
                </a>
              </p>
            </motion.div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featureCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer group overflow-hidden relative flex flex-col justify-end"
                style={{
                  aspectRatio: "336 / 360",
                  borderRadius: "30px",
                  height: "360px",
                  isolation: "isolate",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <card.icon className="w-24 h-24 text-zinc-800 group-hover:text-zinc-700 transition-colors" />
                </div>
                <div
                  className="relative z-10 flex items-center justify-between w-full bg-gradient-to-t from-zinc-900/90 to-transparent pt-16"
                  style={{ padding: "64px 24px 40px", gap: "16px" }}
                >
                  <div>
                    <h3 className="text-white font-medium text-lg leading-tight">{card.title}</h3>
                    <p className="text-zinc-500 text-sm mt-1">{card.description}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-500 group-hover:border-amber-500/50 group-hover:text-amber-400 transition-colors flex-shrink-0">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
