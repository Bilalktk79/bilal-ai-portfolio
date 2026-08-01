'use client'

import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 -z-10" />
      <div className="absolute top-20 right-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4 fade-in-up">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-gradient">AI & ML Engineer</span>
            <br />
            <span className="text-foreground">Building the Future</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Specializing in <span className="text-accent font-semibold">Generative AI</span>, 
            <span className="text-accent font-semibold"> Retrieval-Augmented Generation</span>, and 
            <span className="text-accent font-semibold"> Voice Agents</span>. 
            Transforming ideas into intelligent systems.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 fade-in-up animation-delay-200">
          <a
            href="#portfolio"
            className="group px-8 py-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center gap-2"
          >
            View My Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#contact"
            className="px-8 py-4 rounded-lg border-2 border-primary text-primary hover:bg-primary/10 font-semibold transition-all"
          >
            Get in Touch
          </a>
        </div>

        {/* Floating stats */}
        <div className="grid grid-cols-3 gap-4 pt-16 max-w-xl mx-auto fade-in-up animation-delay-400">
          <div className="glass p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent">50+</div>
            <div className="text-sm text-muted-foreground">AI Projects</div>
          </div>
          <div className="glass p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent">3+</div>
            <div className="text-sm text-muted-foreground">Years Expert</div>
          </div>
          <div className="glass p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent">100%</div>
            <div className="text-sm text-muted-foreground">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}
