'use client';

import { motion } from 'framer-motion';
import { Menu, X, Code2, Briefcase, Mail, FileText, Calendar } from 'lucide-react';
import { useState } from 'react';
import { BookingModal } from './booking-modal';
import { LINKS } from '@/lib/constants';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScroll = (href: string) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
fixed
top-0
left-0
right-0
z-50
overflow-visible
"
>
      <div className="container-wide px-6 md:px-12 lg:px-20 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-lg md:text-xl font-bold text-accent cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          AI Engineer
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.label}
              onClick={() => handleScroll(item.href)}
              className="text-secondary hover:text-accent transition-colors cursor-pointer text-sm font-medium"
              whileHover={{ scale: 1.05 }}
            >
              {item.label}
            </motion.a>
          ))}

          {/* Social Links */}
          <div className="flex items-center gap-4 border-l border-subtle pl-8">
            <motion.a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-secondary hover:text-accent transition-colors"
              title="GitHub"
            >
              <Code2 size={18} />
            </motion.a>
            <motion.a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-secondary hover:text-accent transition-colors"
              title="LinkedIn"
            >
              <Briefcase size={18} />
            </motion.a>
            <motion.a
              href={LINKS.email}
              whileHover={{ scale: 1.2 }}
              className="text-secondary hover:text-accent transition-colors"
              title="Email"
            >
              <Mail size={18} />
            </motion.a>
          </div>

          {/* CTA Button */}
          <motion.button
            onClick={() => setIsBookingOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#18E0C4] to-[#11B89F] hover:from-[#18E0C4]/90 hover:to-[#11B89F]/90 text-black font-semibold text-sm py-2 px-6 rounded-full flex items-center gap-2 shadow-lg shadow-[#18E0C4]/20 transition-all duration-300"
          >
            <Calendar size={16} />
            Book a Call
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-accent"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-subtle"
          >
            <div className="container-wide px-6 py-4 space-y-3 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleScroll(item.href)}
                  className="text-left text-secondary hover:text-accent transition-colors py-2 text-sm font-medium"
                >
                  {item.label}
                </button>
              ))}

              {/* Mobile Social Links */}
              <div className="flex items-center gap-4 py-4 border-t border-subtle mt-4 pt-4">
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  <Code2 size={18} />
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  <Briefcase size={18} />
                </a>
                <a
                  href={LINKS.email}
                  className="text-secondary hover:text-accent transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>

              <button
                onClick={() => {
                  setIsBookingOpen(true);
                  setIsOpen(false);
                }}
                className="btn-primary text-sm py-3 px-4 text-center block w-full mt-4"
              >
                Book a Call
              </button>
            </div>
        </motion.div>
      )}

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </motion.nav>
  );
}
