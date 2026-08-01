'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { useState } from 'react';
import { BookingModal } from './booking-modal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export function PremiumHero() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleViewWork = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="min-h-screen flex items-center pt-20 md:pt-32">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-accent text-sm md:text-base font-semibold tracking-wide uppercase">
                AI ENGINEER
              </p>
              <h1 className="text-hero text-[#FAFAFA]">
                Engineering AI that Solves Real Problems.
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-body-lg text-secondary max-w-xl"
            >
              I build production-ready AI systems using Computer Vision, Deep Learning, LLMs, RAG pipelines and intelligent automation.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                onClick={handleViewWork}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center justify-center gap-2"
              >
                View Work
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                onClick={() => setIsBookingOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Calendar size={18} />
                Book a Call
              </motion.button>
            </motion.div>

            {/* Booking Modal */}
            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
          </motion.div>

          {/* Right Side - AI Visualization */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* AI Core Circle */}
            <div className="relative h-80 md:h-96 flex items-center justify-center">
              <motion.div
                className="absolute w-64 h-64 border border-[#18E0C4]/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute w-48 h-48 border border-[#18E0C4]/50 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute w-32 h-32 border border-[#18E0C4] rounded-full flex items-center justify-center bg-[#18E0C4]/5"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-[#18E0C4] rounded-full" />
              </motion.div>
            </div>

            {/* Tech Cards */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <motion.div
                className="glass-card p-6 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-accent text-sm font-semibold mb-3">COMPUTER VISION</h3>
                <div className="space-y-2 text-xs text-secondary">
                  <p>Image Classification</p>
                  <p>Object Detection</p>
                  <p>Semantic Segmentation</p>
                </div>
              </motion.div>

              <motion.div
                className="glass-card p-6 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <h3 className="text-accent text-sm font-semibold mb-3">LLMs & RAG</h3>
                <div className="space-y-2 text-xs text-secondary">
                  <p>Multi-Agent Systems</p>
                  <p>LangGraph</p>
                  <p>Vector Databases</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
