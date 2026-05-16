"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "What is Gemini-sparks?",
    answer: "Gemini-sparks is an independent AI workspace designed for creators, marketers, and builders. It helps you transform rough ideas into structured, Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative directions. We provide the thinking framework and organization tools - you bring the ideas.",
  },
  {
    question: "Is Gemini-sparks affiliated with Google?",
    answer: "No, Gemini-sparks is not affiliated with, endorsed by, or connected to Google in any way. We are an independent tool that helps you prepare and organize prompts that you can then use with any AI assistant of your choice, including Google's Gemini, ChatGPT, Claude, or others.",
  },
  {
    question: "Do I need an API key to use Gemini-sparks?",
    answer: "No API key is required for the planned Gemini-sparks workflow. The product focuses on the pre-prompt stage: organizing ideas, structuring prompts, and building reusable templates you can copy into the AI assistant you already use.",
  },
  {
    question: "How does Gemini-sparks help with prompt engineering?",
    answer: "Gemini-sparks provides structured workflows that guide you from a rough idea to a well-crafted prompt. Our templates include best practices for context setting, constraint definition, tone specification, and output formatting - all the elements that make AI responses more useful and consistent.",
  },
  {
    question: "Can I collaborate with my team?",
    answer: "Team collaboration is planned for the paid workspace. The goal is to let teams share prompt templates, review creative direction, and keep campaign or product messaging consistent across projects.",
  },
  {
    question: "Does this page store my prompts or email?",
    answer: "This landing page is a static preview and does not connect to a production AI model. The waitlist form confirms interest in the browser while signup infrastructure is being connected, and full product privacy terms should be reviewed before launch.",
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div id="faq" className="relative z-20 py-40" style={{ backgroundColor: "#09090B" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: "20%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, transparent 100%)",
        }}
      />
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-3xl">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-white mb-4"
              style={{
                letterSpacing: 0,
                fontVariationSettings: '"opsz" 28',
                fontWeight: 538,
                lineHeight: 1.1,
              }}
            >
              Frequently asked questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-zinc-400 text-lg"
            >
              Everything you need to know about Gemini-sparks.
            </motion.p>
          </div>

          {/* FAQ items */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
                className="border border-zinc-800 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-900/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-white font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-zinc-400 text-sm leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
