'use client'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Specializations</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Generative AI & LLMs</li>
              <li>Retrieval-Augmented Generation</li>
              <li>Voice Agents & NLP</li>
              <li>Multi-Agent Systems</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {['Python', 'PyTorch', 'LangChain', 'FastAPI', 'React', 'TypeScript'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2024 AI/ML Developer. All rights reserved.</p>
          <p>Crafted with passion for artificial intelligence</p>
        </div>
      </div>
    </footer>
  )
}
