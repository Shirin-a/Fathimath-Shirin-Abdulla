import React from 'react';
import { motion } from 'framer-motion';
import { WhatsApp } from './BrandIcons';

export default function FloatingWhatsApp() {
  const whatsappUrl = 'https://wa.me/00919567774663';

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10">
        Chat with me on WhatsApp
        <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45 border-r border-t border-white/10"></div>
      </div>

      {/* Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#128C7E] transition-colors cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        {/* Subtle Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 duration-1000"></span>
        
        <WhatsApp className="w-7 h-7 relative z-10" />
      </a>
    </motion.div>
  );
}
