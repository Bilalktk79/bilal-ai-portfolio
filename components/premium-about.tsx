'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function PremiumAbout() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle" id="about">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden border border-subtle"
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/upwork-hj9NRe6kELq5jWcs73m1MXGAKXDO35.jpeg"
              alt="AI Engineer"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-section-title text-primary">About Me</h2>
              <p className="text-accent text-sm font-semibold uppercase tracking-wide">My Journey</p>
            </div>

            <div className="space-y-6 text-body text-secondary leading-relaxed">
              <p>
                I build AI systems that bridge research and real-world applications. With 5+ years of experience in software engineering and artificial intelligence, my work combines modern engineering practices with AI to create solutions that are intelligent, scalable, and practical.
              </p>
              <p>
                I specialize in computer vision, large language models (LLMs), retrieval-augmented generation (RAG), and AI-powered automation, with experience developing projects ranging from satellite imagery analysis to intelligent assistants.
              </p>
              <p>
                I value clean architecture, continuous learning, and thoughtful engineering. For me, every project is an opportunity to build technology that not only performs well but also delivers meaningful experiences for the people who use it.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="border border-subtle rounded-xl p-6 bg-surface">
                <p className="text-2xl md:text-3xl font-bold text-accent mb-2">100+</p>
                <p className="text-sm text-secondary">Projects Completed</p>
              </div>
              <div className="border border-subtle rounded-xl p-6 bg-surface">
                <p className="text-2xl md:text-3xl font-bold text-accent mb-2">5+</p>
                <p className="text-sm text-secondary">Years Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
