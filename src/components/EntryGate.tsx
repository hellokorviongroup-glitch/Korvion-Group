import React from 'react';
import { motion } from 'motion/react';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';

export default function EntryGate({ children }: { children: React.ReactNode }) {
  const { userType, setUserType } = useUser();
  const { setTheme } = useTheme();

  if (userType) {
    return <>{children}</>;
  }

  const handleSelect = (type: 'creator' | 'brand') => {
    setUserType(type);
    setTheme(type === 'brand' ? 'light' : 'dark');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-50 dark:bg-[#050B14] p-4 text-gray-900 dark:text-white">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Who are you?</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Choose your path to continue</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <button
              onClick={() => handleSelect('creator')}
              className="w-full text-left group bg-white dark:bg-[#111827] p-8 rounded-2xl border-2 border-transparent hover:border-[#D97706] shadow-xl hover:shadow-[#D97706]/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-full bg-[#D97706]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-[#D97706]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-3">I'm a Creator</h2>
              <p className="text-gray-600 dark:text-gray-400">Apply to become a part of our exclusive network of professional creators.</p>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => handleSelect('brand')}
              className="w-full text-left group bg-white dark:bg-[#111827] p-8 rounded-2xl border-2 border-transparent hover:border-[#2563EB] shadow-xl hover:shadow-[#2563EB]/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-full bg-[#2563EB]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-3">I'm a Brand</h2>
              <p className="text-gray-600 dark:text-gray-400">Find creators and run high-performing campaigns.</p>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
