'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Developer Hub Corporation',
    role: 'AI Engineer',
    location: 'Remote',
    period: 'Present',
    description: 'Leading AI system architecture and deployment. Built computer vision pipelines and RAG systems for enterprise clients.',
    techs: ['PyTorch', 'FastAPI', 'AWS', 'LLMs'],
  },
  {
    company: 'CodeAlpha',
    role: 'Software Development Intern',
    location: 'Remote',
    period: '2024 - 2025',
    description: 'Contributed to full-stack development projects. Implemented backend APIs and optimized database queries.',
    techs: ['React', 'Node.js', 'MongoDB', 'Docker'],
  },
];

export function Experience() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle" id="experience">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20"
        >
          <h2 className="text-section-title text-primary mb-4">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#18E0C4] to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: '-100px' }}
                className={`md:grid grid-cols-2 gap-8 items-center ${
                  idx % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}
              >
                <div
                  className={`md:col-span-1 ${idx % 2 === 1 ? 'md:[direction:ltr]' : ''}`}
                >
                  <div className="glass-card p-8 rounded-2xl border border-subtle">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-card-title text-primary mb-1">{exp.role}</h3>
                        <p className="text-accent text-sm font-semibold">{exp.company}</p>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-secondary">
                        <span>{exp.location}</span>
                        <span>•</span>
                        <span>{exp.period}</span>
                      </div>

                      <p className="text-sm text-secondary leading-relaxed">{exp.description}</p>

                      <div className="flex flex-wrap gap-2 pt-4">
                        {exp.techs.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-surface border border-subtle rounded text-xs text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-[#18E0C4] rounded-full border-4 border-[#09090B] transform -translate-x-2 md:-translate-x-1/2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
