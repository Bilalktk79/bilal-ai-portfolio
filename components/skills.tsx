'use client'

export function Skills() {
  const skillCategories = [
    {
      category: 'Languages',
      skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      category: 'AI/ML Frameworks',
      skills: ['PyTorch', 'TensorFlow', 'Transformers', 'Scikit-learn'],
    },
    {
      category: 'GenAI Tools',
      skills: ['LangChain', 'LlamaIndex', 'OpenAI API', 'Anthropic Claude'],
    },
    {
      category: 'Voice & Audio',
      skills: ['Whisper', 'TTS (Text-to-Speech)', 'Voice Activity Detection', 'Audio Processing'],
    },
    {
      category: 'Databases & Storage',
      skills: ['PostgreSQL', 'Vector DB', 'Pinecone', 'Weaviate'],
    },
    {
      category: 'Deployment',
      skills: ['FastAPI', 'Docker', 'AWS', 'Google Cloud'],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Skills & Expertise</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="glass p-6 rounded-xl hover:bg-white/15 dark:hover:bg-black/40 transition-all duration-300 group cursor-pointer">
              <h3 className="font-bold text-lg mb-4 text-primary group-hover:text-accent transition-colors">
                {cat.category}
              </h3>
              <ul className="space-y-2">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">8+</div>
            <div className="text-sm text-muted-foreground">LLM Models</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">15+</div>
            <div className="text-sm text-muted-foreground">ML Projects</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">10+</div>
            <div className="text-sm text-muted-foreground">Frameworks</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">5+</div>
            <div className="text-sm text-muted-foreground">Cloud Platforms</div>
          </div>
        </div>
      </div>
    </section>
  )
}
