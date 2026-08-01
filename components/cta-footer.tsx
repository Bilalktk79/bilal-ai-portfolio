'use client';

import { motion } from 'framer-motion';
import { Calendar, Download } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { BookingModal } from './booking-modal';
import { LINKS, EMAIL } from '@/lib/constants';

export function CTA() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <section className="section-spacing bg-surface border-t border-subtle">
      <div className="container-wide">
        <div className="grid grid-cols-1 place-items-center text-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center lg:text-left"
          >
            <h2 className="text-5xl md:text-6xl lg:text-6xl font-bold text-primary mb-8 leading-tight">
              Let&apos;s Build Intelligent AI Together.
            </h2>

            <div className="mt-8 mb-6 space-y-2">
  <h3 className="text-3xl font-bold text-white">
    Bilal Khan
  </h3>

  <p className="text-[#18E0C4] font-medium">
    AI Engineer • AI Solutions Developer
  </p>
</div>

            <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-12 leading-8">
  Every great product starts with a meaningful problem. I specialize in designing and developing intelligent AI systems that combine modern machine learning with robust software engineering. From Computer Vision and LLM-powered applications to RAG pipelines and workflow automation, I build scalable solutions that deliver measurable impact. If you're looking for an AI partner who values quality, performance, and long-term reliability, let's create something exceptional together.
</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Calendar size={18} />
                Book Discovery Call
              </motion.button>
              <motion.a
                href={LINKS.resume}
                download="Bilal_Khan_AI_Engineer_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Download size={18} />
                Download Resume
              </motion.a>
            </div>

           <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-zinc-400">

  <span className="flex items-center gap-2">
    <span className="h-2 w-2 rounded-full bg-green-400"></span>
    Available for Freelance
  </span>

  <span className="flex items-center gap-2">
    <span className="h-2 w-2 rounded-full bg-[#18E0C4]"></span>
    Open to Remote Collaboration
  </span>

</div>

          </motion.div>

        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
}

export function Footer() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <footer className="bg-dark border-t border-subtle py-12 md:py-16" id="contact">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-center">
          {/* Minimal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-secondary">Minimal.</p>
          </motion.div>

          {/* Social Links with Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4 md:justify-center items-center"
          >
            <a
              href="https://github.com/Bilalktk79"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary hover:text-accent transition-colors text-sm font-medium px-3 py-2 rounded-full hover:bg-white/5"
              title="GitHub"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/bilal-ai-ml"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary hover:text-accent transition-colors text-sm font-medium px-3 py-2 rounded-full hover:bg-white/5"
              title="LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.474-2.23-1.659-2.23-.905 0-1.385.605-1.612 1.191-.083.202-.103.484-.103.766v5.842h-3.554s.048-9.477 0-10.456h3.554v1.481c.326-.504.910-1.219 2.213-1.219 1.616 0 2.828 1.055 3.298 2.61.037.093.058.233.058.371v7.213zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.77-1.71 1.956-1.71 1.184 0 1.914.755 1.938 1.71 0 .951-.754 1.71-1.979 1.71zm1.595 11.597H3.762V9.996h3.17v10.456zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
              LinkedIn
            </a>
            <a
              href={LINKS.email}
              className="flex items-center gap-2 text-secondary hover:text-accent transition-colors text-sm font-medium px-3 py-2 rounded-full hover:bg-white/5"
              title="Email"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Email
            </a>
            <a
              href={LINKS.resume}
              download="Bilal_Khan_AI_Engineer_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary hover:text-accent transition-colors text-sm font-medium px-3 py-2 rounded-full hover:bg-white/5"
              title="Resume"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Resume
            </a>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-3 md:justify-end"
          >
            <button
              onClick={() => setIsBookingOpen(true)}
              className="flex items-center justify-center gap-2 text-secondary hover:text-accent transition-colors text-sm font-medium border border-subtle rounded-full px-6 py-2 hover:border-accent hover:bg-white/5 cursor-pointer"
            >
              <Calendar size={16} />
              Book Discovery Call
            </button>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-subtle mt-8 pt-8"
        >
          <p className="text-xs text-secondary text-center">
            © {new Date().getFullYear()} AI Engineer. Building intelligent systems.
          </p>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </footer>
  );
}
