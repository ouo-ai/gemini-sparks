"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "preview",
    description: "For early testers joining the Gemini-sparks waitlist",
    features: [
      "Preview prompt templates",
      "Clipboard export patterns",
      "Launch updates",
      "Early-access onboarding",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month planned",
    description: "For creators and marketers who ship regularly",
    features: [
      "Expanded template library",
      "Prompt version history",
      "Reusable brand voice settings",
      "Custom prompt frameworks",
      "Priority beta invitations",
      "Creator workflow exports",
    ],
    cta: "Join waitlist",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "/month planned",
    description: "For agencies and growing teams",
    features: [
      "Everything in Pro",
      "Shared template library",
      "Team review workflows",
      "Workspace roles",
      "Roadmap feedback sessions",
      "Launch support",
    ],
    cta: "Contact us",
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <div id="pricing" className="relative z-20 py-40" style={{ backgroundColor: "#09090B" }}>
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: "20%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, transparent 100%)",
        }}
      />
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-5xl">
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
              Simple, transparent pricing
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-zinc-400 text-lg"
            >
              Join the preview first; paid plans are planned for launch.
            </motion.p>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className={`rounded-2xl p-6 ${
                  plan.highlighted
                    ? "bg-amber-500/10 border-2 border-amber-500/30"
                    : "bg-zinc-900/50 border border-zinc-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="text-xs text-amber-400 font-medium uppercase tracking-wider mb-4">
                    Most popular
                  </div>
                )}
                <h3 className="text-white text-xl font-semibold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-zinc-500 text-sm">{plan.period}</span>
                </div>
                <p className="text-zinc-500 text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-amber-400 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`block w-full text-center py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-amber-500 text-zinc-900 hover:bg-amber-400"
                      : "bg-zinc-800 text-white hover:bg-zinc-700"
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
