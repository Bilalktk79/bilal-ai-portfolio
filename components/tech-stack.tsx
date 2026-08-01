'use client';

import { motion } from 'framer-motion';

const stacks = [
  {
    title: 'Frontend',
    techs: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    techs: ['Python', 'FastAPI', 'Node.js', 'Java'],
  },
  {
    title: 'AI/ML',
    techs: ['PyTorch', 'TensorFlow', 'LangChain', 'LLMs'],
  },
  {
    title: 'Databases',
    techs: ['PostgreSQL', 'MongoDB', 'Firebase', 'Vector DB'],
  },
  {
    title: 'Cloud & DevOps',
    techs: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
  },
  {
    title: 'Mobile',
    techs: ['Flutter', 'React Native', 'Firebase', 'SQLite'],
  },
];

export function TechStack() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20"
        >
          <h2 className="text-section-title text-primary mb-4">Tech Stack</h2>
          <p className="text-body-lg text-secondary max-w-xl">
            A comprehensive toolkit for building scalable AI systems and full-stack applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stacks.map((stack, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="glass-card p-8 rounded-2xl border border-subtle hover:border-[#18E0C4]/50 transition-colors group"
            >
              <h3 className="text-card-title text-primary mb-6 group-hover:text-accent transition-colors">
                {stack.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {stack.techs.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-surface border border-subtle rounded-lg text-sm text-secondary group-hover:border-[#18E0C4]/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
