'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function Header() {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme')
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = savedTheme ? savedTheme === 'dark' : systemDark
    setIsDark(dark)
  }, [])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    localStorage.setItem('theme', newDark ? 'dark' : 'light')
    
    if (newDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  if (!mounted) return null

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-primary-foreground text-sm">
            AI
          </div>
          <span className="font-bold text-lg hidden sm:inline">Developer</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm hover:text-primary transition-colors">About</a>
          <a href="#skills" className="text-sm hover:text-primary transition-colors">Skills</a>
          <a href="#portfolio" className="text-sm hover:text-primary transition-colors">Portfolio</a>
          <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
        </nav>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-accent" />
          ) : (
            <Moon className="w-5 h-5 text-primary" />
          )}
        </button>
      </div>
    </header>
  )
}
