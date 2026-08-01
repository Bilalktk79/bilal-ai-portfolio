'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const processSteps = [
  { label: 'Research', icon: '📊' },
  { label: 'Design', icon: '🎨' },
  { label: 'Development', icon: '⚙️' },
  { label: 'Testing', icon: '✅' },
  { label: 'Deployment', icon: '🚀' },
  { label: 'Optimization', icon: '📈' },
];

const stats = [
  { value: '100+', label: 'Projects' },
  { value: '5+', label: 'Years' },
  { value: '15+', label: 'ML Models' },
  { value: '10+', label: 'Frameworks' },
];

function AnimatedCounter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) / (duration * 1000);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count}</span>;
}

export function ProcessStats() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle">
      <div className="container-wide">
        {/* Development Process */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-32"
        >
          <h2 className="text-section-title text-primary mb-16">Development Process</h2>

          <div className="flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
            {processSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="flex flex-col items-center flex-1"
              >
                <div className="text-4xl md:text-5xl mb-4">{step.icon}</div>
                <p className="text-center text-sm md:text-base text-secondary font-medium">{step.label}</p>

                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute w-12 h-0.5 bg-gradient-to-r from-[#18E0C4] to-transparent ml-12 mt-12" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-section-title text-primary mb-16">By The Numbers</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="glass-card p-8 rounded-2xl border border-subtle text-center"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1, delay: idx * 0.2 + 0.5 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className="text-4xl md:text-5xl font-bold text-accent mb-4"
                >
                  <AnimatedCounter
                    end={parseInt(stat.value)}
                    duration={2}
                  />
                  {stat.value.includes('+') ? '+' : ''}
                </motion.div>
                <p className="text-sm md:text-base text-secondary font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
