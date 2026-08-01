'use client'

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">About Me</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          </div>

          <div className="glass p-8 sm:p-12 rounded-2xl space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m a passionate AI and Machine Learning engineer with a deep focus on cutting-edge technologies. 
              My expertise spans <span className="text-accent font-semibold">Generative AI</span> applications, 
              building sophisticated <span className="text-accent font-semibold">RAG systems</span> for knowledge retrieval, 
              and developing intelligent <span className="text-accent font-semibold">Voice Agents</span>.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              With a background in computer science and machine learning, I&apos;ve worked on multiple projects that push 
              the boundaries of what&apos;s possible with AI. I&apos;m committed to writing clean, efficient code and 
              creating solutions that solve real-world problems.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              When I&apos;m not building AI systems, I&apos;m exploring new frameworks, contributing to open-source projects, 
              and sharing knowledge with the developer community.
            </p>

            <div className="pt-6 border-t border-border">
              <h3 className="font-semibold text-foreground mb-4">Specializations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">Large Language Models & Fine-tuning</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">Retrieval-Augmented Generation</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">Voice & Conversational AI</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">Multi-agent AI Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
