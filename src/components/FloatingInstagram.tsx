import React from 'react';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

export default function FloatingInstagram() {
  return (
    <motion.a
      href="https://www.instagram.com/korviongroup.official?igsh=MTBjajgxd3Nqdnl2MQ=="
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-[55] flex items-center gap-2 px-3 py-2 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-white/10 group"
      aria-label="Follow us on Instagram"
    >
      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
        <Instagram size={14} />
      </div>
      <span className="text-sm font-bold pr-1">Follow</span>
    </motion.a>
  );
}
