'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Mail, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { BOOKING_URL, EMAIL } from '@/lib/constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsLoading(true);
    // Open Calendly with pre-filled info
    const calendlyUrl = `${BOOKING_URL}?name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}`;
    window.open(calendlyUrl, '_blank');
    
    setTimeout(() => {
      setIsLoading(false);
      onClose();
      setFormData({ name: '', email: '', message: '' });
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
                className="
        fixed
        inset-0
        bg-black/70
        backdrop-blur-md
        z-[9998]
    "/>

          {/* Modal */}
          <motion.div
  initial={{ opacity: 0, scale: 0.95, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.95, y: 20 }}
  transition={{ duration: 0.3 }}
  className="
    fixed
    inset-0
    z-[9999]
    flex
    items-center
    justify-center
    p-6
  "
>
           <div
  className="
    glass-card
    w-full
    max-w-md
    rounded-2xl
    p-8
    relative
  "
>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#18E0C4]/10 rounded-full">
                    <Calendar size={24} className="text-[#18E0C4]" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">Book a Call</h2>
                </div>
                <button
                  onClick={onClose}
                  className="text-secondary hover:text-primary transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Subtitle */}
              <p className="text-secondary text-sm mb-6">Schedule a discovery call to discuss your AI project</p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2 flex items-center gap-2">
                    <User size={16} className="text-[#18E0C4]" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Bilal Yousaf"
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/40 focus:outline-none focus:border-[#18E0C4] focus:ring-1 focus:ring-[#18E0C4]/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary mb-2 flex items-center gap-2">
                    <Mail size={16} className="text-[#18E0C4]" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={EMAIL}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/40 focus:outline-none focus:border-[#18E0C4] focus:ring-1 focus:ring-[#18E0C4]/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary mb-2 flex items-center gap-2">
                    <MessageSquare size={16} className="text-[#18E0C4]" />
                    Project Description (optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your AI project..."
                    rows={3}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/40 focus:outline-none focus:border-[#18E0C4] focus:ring-1 focus:ring-[#18E0C4]/20 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#18E0C4] hover:bg-[#18E0C4]/90 disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold py-3 rounded-lg transition-all mt-6 flex items-center justify-center gap-2"
                >
                  <Calendar size={18} />
                  {isLoading ? 'Opening Calendly...' : 'Continue to Calendly'}
                </motion.button>

                <p className="text-xs text-secondary/60 text-center">
                  We respect your privacy. Your information is secure.
                </p>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
