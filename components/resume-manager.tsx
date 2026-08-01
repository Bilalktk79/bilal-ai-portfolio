'use client';

import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';

export function ResumeManager() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Bilal_Resume.pdf';
    link.download = 'Bilal_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-surface rounded-xl p-6 border border-subtle hover:border-[#18E0C4]/50 transition-colors"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#18E0C4]/10 rounded-xl">
            <FileText size={28} className="text-[#18E0C4]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary">Bilal_Resume.pdf</h3>
            <p className="text-sm text-secondary">Software Engineer • AI/ML Specialist</p>
          </div>
        </div>
        <motion.button
          onClick={handleDownload}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-[#18E0C4] to-[#11B89F] hover:from-[#18E0C4]/90 hover:to-[#11B89F]/90 text-black font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-[#18E0C4]/20 whitespace-nowrap"
        >
          <Download size={18} />
          Download
        </motion.button>
      </div>
    </motion.div>
  );
}
