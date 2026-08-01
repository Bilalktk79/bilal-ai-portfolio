'use client'

import { Mail, Code2, Briefcase, MessageCircle } from 'lucide-react'
import { LINKS, EMAIL } from '@/lib/constants'

export function Contact() {
  const socialLinks = [
    {
      name: 'Email',
      href: LINKS.email,
      icon: Mail,
      label: EMAIL,
    },
    {
      name: 'GitHub',
      href: LINKS.github,
      icon: Code2,
      label: 'github.com/Bilalktk79',
    },
    {
      name: 'LinkedIn',
      href: LINKS.linkedin,
      icon: Briefcase,
      label: 'linkedin.com/in/bilal-ai-ml',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold">Let&apos;s Connect</h2>
          <p className="text-lg text-muted-foreground">
            Interested in collaborating on AI/ML projects? I&apos;d love to hear from you!
          </p>
        </div>

        <div className="glass p-8 sm:p-12 rounded-2xl space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
            <p className="text-muted-foreground mb-8">
              Whether you have a project idea, want to collaborate, or just want to chat about AI and machine learning,
              feel free to reach out through any of the channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-lg border border-primary/30 hover:border-accent hover:bg-primary/10 transition-all flex items-center gap-4"
                >
                  <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold group-hover:text-accent transition-colors">{link.name}</div>
                    <div className="text-sm text-muted-foreground">{link.label}</div>
                  </div>
                </a>
              )
            })}
          </div>

          <div className="text-center pt-8 border-t border-white/10">
            <p className="text-sm text-muted-foreground mb-6">
              Or send me an email directly at <a href={LINKS.email} className="text-accent hover:underline">{EMAIL}</a>
            </p>
            <a
              href={LINKS.email}
              className="inline-block px-8 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-accent/50"
            >
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
