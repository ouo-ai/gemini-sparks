"use client"

import type React from "react"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Sparkles,
  FileText,
  Lightbulb,
  Target,
  Megaphone,
  Package,
  Rocket,
  ChevronRight,
  Search,
  Plus,
  Wand2,
  Copy,
  Check,
} from "lucide-react"
import { useState } from "react"

export function DashboardMockup() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  }

  const panelVariants: Variants = {
    hidden: {
      opacity: 0,
      x: 100,
      y: -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  const handleCopy = (index: number) => {
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <motion.div
      className="w-full h-full bg-zinc-950 flex overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Sidebar */}
      <motion.div
        className="w-[220px] h-full bg-zinc-900/80 border-r border-zinc-800/50 flex flex-col shrink-0"
        variants={panelVariants}
      >
        {/* Logo */}
        <div className="p-3 border-b border-zinc-800/50">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-white font-semibold text-sm">Gemini-sparks</span>
          </div>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="flex items-center gap-2 px-2.5 py-1.5 bg-zinc-800/50 rounded-md text-zinc-500 text-xs">
            <Search className="w-3.5 h-3.5" />
            <span>Search projects...</span>
          </div>
        </div>

        {/* Main nav */}
        <div className="px-3 space-y-0.5">
          <NavItem icon={Lightbulb} label="Idea Lab" badge={2} active />
          <NavItem icon={FileText} label="My Prompts" />
        </div>

        {/* Workspace section */}
        <div className="mt-5 px-3">
          <div className="px-2 py-1 text-[10px] text-zinc-500 font-medium uppercase tracking-wider flex items-center gap-1">
            Workspaces
          </div>
          <div className="space-y-0.5 mt-1">
            <NavItem icon={Megaphone} label="Campaigns" hasSubmenu />
            <NavItem icon={Package} label="Product Briefs" hasSubmenu />
            <NavItem icon={Target} label="Launch Plans" hasSubmenu />
            <NavItem icon={Rocket} label="Creative Directions" hasSubmenu />
          </div>
        </div>

        {/* Recent section */}
        <div className="mt-5 px-3 flex-1">
          <div className="px-2 py-1 text-[10px] text-zinc-500 font-medium uppercase tracking-wider flex items-center gap-1">
            Recent
          </div>
          <div className="space-y-0.5 mt-1">
            <NavItem icon={FileText} label="Q1 Campaign Brief" color="text-amber-400" />
            <NavItem icon={FileText} label="Product Launch v2" color="text-emerald-400" />
            <NavItem icon={FileText} label="Social Strategy" color="text-blue-400" />
          </div>
        </div>
      </motion.div>

      {/* Ideas List */}
      <motion.div
        className="w-[320px] h-full bg-zinc-900/40 border-r border-zinc-800/50 flex flex-col shrink-0"
        variants={panelVariants}
      >
        <div className="px-4 py-3 border-b border-zinc-800/50 flex items-center justify-between">
          <h3 className="text-white font-semibold text-sm">Idea Lab</h3>
          <div className="flex items-center gap-2">
            <button className="text-zinc-500 hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto scrollbar-hide">
          <IdeaItem
            title="Summer sale email sequence"
            subtitle="3 variations ready"
            time="2h"
            status="ready"
            active
          />
          <IdeaItem
            title="Product launch teaser"
            subtitle="Needs refinement"
            time="1d"
            status="draft"
          />
          <IdeaItem
            title="Blog post outline - AI trends"
            subtitle="Research phase"
            time="2d"
            status="research"
          />
          <IdeaItem
            title="Social media campaign Q2"
            subtitle="5 prompts generated"
            time="4h"
            status="ready"
          />
          <IdeaItem
            title="Investor pitch deck script"
            subtitle="Final review"
            time="1w"
            status="review"
          />
          <IdeaItem
            title="Customer onboarding flow"
            subtitle="Awaiting feedback"
            time="3d"
            status="draft"
          />
        </div>
      </motion.div>

      {/* Detail Panel */}
      <motion.div className="flex-1 h-full bg-zinc-950 flex flex-col overflow-hidden" variants={panelVariants}>
        {/* Header breadcrumb */}
        <div className="px-5 py-3 border-b border-zinc-800/50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-zinc-500">Campaigns</span>
            <span className="text-zinc-600">&rsaquo;</span>
            <span className="text-amber-400">Summer Sale</span>
            <span className="text-zinc-600">&rsaquo;</span>
            <span className="text-zinc-300">Email Sequence</span>
          </div>
          <Wand2 className="w-4 h-4 text-amber-400" />
        </div>

        {/* Content */}
        <div className="flex-1 p-5 overflow-auto scrollbar-hide">
          <h2 className="text-white text-xl font-semibold mb-2">Summer Sale Email Sequence</h2>
          <p className="text-zinc-500 text-sm mb-5">Transform your rough idea into Gemini-ready prompts</p>

          {/* Prompt preview cards */}
          <div className="space-y-3 mb-5">
            <PromptCard
              index={0}
              title="Teaser Email"
              prompt="Write an engaging teaser email for a summer sale. Tone: excited, exclusive. Include urgency without being pushy. Target: existing customers..."
              copied={copiedIndex === 0}
              onCopy={() => handleCopy(0)}
            />
            <PromptCard
              index={1}
              title="Launch Announcement"
              prompt="Create a launch announcement email with compelling subject line options. Highlight 3 key benefits. Include social proof element..."
              copied={copiedIndex === 1}
              onCopy={() => handleCopy(1)}
            />
            <PromptCard
              index={2}
              title="Last Chance Reminder"
              prompt="Draft a last-chance reminder email. Create urgency naturally. Include clear CTA. Mention specific end date and time..."
              copied={copiedIndex === 2}
              onCopy={() => handleCopy(2)}
            />
          </div>

          {/* Activity */}
          <div className="pt-4 border-t border-zinc-800/50">
            <div className="text-xs text-zinc-500 font-medium mb-3 uppercase tracking-wider">Refinement History</div>
            <div className="space-y-3">
              <ActivityItem
                action="Added brand voice guidelines"
                time="2 hours ago"
              />
              <ActivityItem
                action="Refined target audience parameters"
                time="Yesterday"
              />
              <ActivityItem
                action="Created initial prompt structure"
                time="2 days ago"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function NavItem({
  icon: Icon,
  label,
  badge,
  active,
  hasSubmenu,
  color,
}: {
  icon: React.ElementType
  label: string
  badge?: number
  active?: boolean
  hasSubmenu?: boolean
  color?: string
}) {
  return (
    <div
      className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
        active ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-300"
      }`}
    >
      <Icon className={`w-4 h-4 ${color || ""}`} />
      <span className="flex-1 text-xs">{label}</span>
      {badge && (
        <span className="bg-amber-500/80 text-white text-[10px] min-w-[18px] h-[18px] flex items-center justify-center rounded-full font-medium px-1">
          {badge}
        </span>
      )}
      {hasSubmenu && <ChevronRight className="w-3 h-3 text-zinc-600" />}
    </div>
  )
}

function IdeaItem({
  title,
  subtitle,
  time,
  status,
  active,
}: {
  title: string
  subtitle?: string
  time?: string
  status: string
  active?: boolean
}) {
  const statusColors: Record<string, string> = {
    ready: "bg-emerald-500",
    draft: "bg-zinc-600",
    research: "bg-blue-500",
    review: "bg-amber-500",
  }

  return (
    <div
      className={`px-4 py-3 border-b border-zinc-800/30 cursor-pointer transition-colors ${
        active ? "bg-zinc-800/50" : "hover:bg-zinc-800/30"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <div className={`w-2 h-2 rounded-full ${statusColors[status] || "bg-zinc-500"}`} />
          </div>
          <p className="text-white text-xs truncate leading-tight">{title}</p>
          {subtitle && <p className="text-zinc-500 text-[10px] mt-0.5 truncate">{subtitle}</p>}
        </div>
        {time && <span className="text-zinc-600 text-[10px] shrink-0">{time}</span>}
      </div>
    </div>
  )
}

function PromptCard({
  index,
  title,
  prompt,
  copied,
  onCopy,
}: {
  index: number
  title: string
  prompt: string
  copied: boolean
  onCopy: () => void
}) {
  return (
    <div className="bg-zinc-900/80 rounded-lg p-4 border border-zinc-800/50 group" data-prompt-index={index}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-amber-400 font-medium">{title}</span>
        <button
          onClick={onCopy}
          className="text-zinc-500 hover:text-white transition-colors"
          aria-label={copied ? "Copied" : "Copy prompt"}
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <p className="text-zinc-400 text-xs leading-relaxed">{prompt}</p>
    </div>
  )
}

function ActivityItem({
  action,
  time,
}: {
  action: string
  time: string
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center">
        <Wand2 className="w-3 h-3 text-amber-400" />
      </div>
      <div className="flex-1">
        <p className="text-zinc-400 text-xs">{action}</p>
        <p className="text-zinc-600 text-[10px] mt-0.5">{time}</p>
      </div>
    </div>
  )
}
