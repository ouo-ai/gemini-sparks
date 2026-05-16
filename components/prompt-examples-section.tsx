"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight, Copy, Check } from "lucide-react"

const promptExamples = [
  {
    category: "Campaign Angle",
    input: "New eco-friendly water bottle launch",
    output: "Write a compelling campaign angle for an eco-friendly water bottle targeting health-conscious millennials. Emphasize: sustainability without sacrifice, premium materials, lifetime warranty. Tone: confident, aspirational. Include 3 headline variations and one 50-word elevator pitch.",
  },
  {
    category: "Product Brief",
    input: "Mobile app onboarding redesign",
    output: "Generate a product brief for redesigning our mobile app onboarding flow. Goals: reduce drop-off by 40%, improve time-to-value. Constraints: max 4 screens, must work offline. Include user personas, success metrics, and competitor analysis framework.",
  },
  {
    category: "Content Series",
    input: "B2B SaaS thought leadership",
    output: "Create a 6-part LinkedIn content series on the future of remote work tools. Target audience: CTOs and Engineering leads. Each post should be under 300 words. Include hooks, key insights, and CTAs. Maintain authoritative yet approachable tone.",
  },
  {
    category: "Email Sequence",
    input: "Free trial conversion",
    output: "Design a 5-email nurture sequence for converting free trial users. Day 1: Welcome + quick win. Day 3: Feature spotlight. Day 5: Social proof. Day 7: Objection handling. Day 10: Urgency + offer. Include subject line A/B test variations for each.",
  },
]

export function PromptExamplesSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleCopy = (index: number, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <div id="prompt-examples" className="relative z-20 py-40" style={{ backgroundColor: "#09090B" }}>
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: "20%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, transparent 100%)",
        }}
      />
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-5xl">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-zinc-400 text-sm">Prompt examples</span>
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-white max-w-3xl mb-8"
            style={{
              letterSpacing: 0,
              fontVariationSettings: '"opsz" 28',
              fontWeight: 538,
              lineHeight: 1.1,
            }}
          >
            From rough idea to Gemini-ready prompt
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 max-w-md mb-12"
          >
            See how Gemini-sparks transforms simple inputs into structured, detailed prompts ready for any AI assistant.
          </motion.p>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {promptExamples.map((example, index) => (
              <button
                key={example.category}
                onClick={() => setActiveIndex(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeIndex === index
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {example.category}
              </button>
            ))}
          </motion.div>

          {/* Example display */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          >
            {/* Input */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Your rough idea</div>
              <p className="text-white text-lg font-medium">{promptExamples[activeIndex].input}</p>
            </div>

            {/* Output */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-amber-400 uppercase tracking-wider">Gemini-ready prompt</div>
                <button
                  onClick={() => handleCopy(activeIndex, promptExamples[activeIndex].output)}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label={copiedIndex === activeIndex ? "Copied" : "Copy prompt"}
                >
                  {copiedIndex === activeIndex ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">{promptExamples[activeIndex].output}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
