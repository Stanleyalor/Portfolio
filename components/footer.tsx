'use client'
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: '💬',
      href: 'https://wa.me/2348067119776',
      label: 'WhatsApp',
    },
    { icon: '𝕏', href: 'https://x.com/kkamala_', label: 'Twitter' },
    { icon: '✉️', href: 'mailto:stanlyalor.sa@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#" className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3 inline-block">
              Stanly.SA
            </a>
            <p className="text-foreground/60 text-sm">
              Crafting beautiful and functional web experiences with modern technologies.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projects" className="text-foreground/60 hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-foreground/60 hover:text-primary transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="text-foreground/60 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-surface-hover border border-border rounded-lg flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary/50 transition-all duration-300 hover:scale-110 text-lg"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="text-center text-sm text-foreground/60">
            <p>
              © {currentYear} Stanly.Sa. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
