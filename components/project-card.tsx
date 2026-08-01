'use client'

import { ExternalLink, Code2 } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  category: string
  links: {
    github?: string
    demo?: string
  }
}

export function ProjectCard({
  title,
  description,
  technologies,
  category,
  links,
}: ProjectCardProps) {
  return (
    <div className="group glass rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/30 dark:hover:shadow-accent/30 transition-all duration-300 hover:bg-white/20 dark:hover:bg-black/50 h-full flex flex-col">
      {/* Category badge */}
      <div className="p-6 pb-0">
        <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold mb-4">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 flex-1 flex flex-col">
        <h3 className="text-xl font-bold group-hover:text-accent transition-colors line-clamp-2">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pt-2">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="px-6 pb-6 flex gap-3 border-t border-white/10">
        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 mt-4 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/demo"
          >
            <span>View Demo</span>
            <ExternalLink className="w-4 h-4 group-hover/demo:translate-x-0.5 transition-transform" />
          </a>
        )}
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 mt-4 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/github"
          >
            <span>GitHub</span>
            <Code2 className="w-4 h-4 group-hover/github:scale-110 transition-transform" />
          </a>
        )}
      </div>
    </div>
  )
}
