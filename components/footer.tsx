import Link from "next/link"
import { Sparkles } from "lucide-react"

export function Footer() {
  const footerLinks = {
    Product: [
      { label: "Features", href: "#features" },
      { label: "Use Cases", href: "#use-cases" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    Resources: [
      { label: "Prompt Examples", href: "#prompt-examples" },
      { label: "Waitlist", href: "#waitlist" },
    ],
    Company: [
      { label: "Privacy", href: "#faq" },
      { label: "Terms", href: "#faq" },
      { label: "Contact", href: "#waitlist" },
    ],
  }

  return (
    <footer className="border-t border-zinc-800 py-16 px-6" style={{ backgroundColor: "#09090B" }}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-semibold">Gemini-sparks</span>
            </Link>
            <p className="text-zinc-500 text-sm mb-4">
              Transform rough ideas into launch-ready creative directions.
            </p>
            <p className="text-zinc-600 text-xs">
              Not affiliated with Google.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-medium text-sm mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">
            &copy; {new Date().getFullYear()} Gemini-sparks. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
              Privacy
            </a>
            <a href="#faq" className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
