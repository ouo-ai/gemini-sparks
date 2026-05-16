"use client"

import { motion } from "framer-motion"
import { Palette, PenTool, BarChart3, Briefcase } from "lucide-react"

const useCases = [
  {
    icon: PenTool,
    title: "Creators",
    description: "Transform scattered ideas into polished content briefs, scripts, and creative directions.",
  },
  {
    icon: BarChart3,
    title: "Marketers",
    description: "Generate campaign angles, email sequences, and ad copy frameworks ready for AI execution.",
  },
  {
    icon: Briefcase,
    title: "Builders",
    description: "Structure product requirements, user stories, and launch plans with AI-assisted clarity.",
  },
  {
    icon: Palette,
    title: "Agencies",
    description: "Scale creative output with templated prompt libraries and collaborative workspaces.",
  },
]

export function UseCasesSection() {
  return (
    <div id="use-cases" className="relative z-20 pb-24 pt-8" style={{ backgroundColor: "#09090B" }}>
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg text-zinc-300 mb-2"
          >
            Built for creative professionals who move fast.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-500 mb-16"
          >
            From solo creators to agency teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors text-left"
              >
                <useCase.icon className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="text-white font-medium text-lg mb-2">{useCase.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{useCase.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
