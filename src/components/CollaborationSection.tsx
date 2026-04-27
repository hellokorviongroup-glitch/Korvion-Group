import React from 'react';
import { motion } from 'motion/react';
import { Camera, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { FORM_LINK } from '../config';

export default function CollaborationSection() {
  const { userType } = useUser();

  const showCreator = userType !== 'brand';
  const showBrand = userType !== 'creator';

  return (
    <section className="py-24 bg-white dark:bg-[#050B14] border-y border-gray-100 dark:border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white tracking-tight"
          >
            Where Collaborations Happen
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed"
          >
            {(showCreator && !showBrand) ? "Creators connect with brands to get collaboration opportunities." : 
             (showBrand && !showCreator) ? "Brands connect with creators to promote their products through collaborations." : 
             "Creators connect with brands to get collaboration opportunities, and brands connect with creators to promote their products through collaborations."}
          </motion.p>
        </div>

        {/* Two-Side Split Layout */}
        <div className={`grid gap-8 lg:gap-12 items-stretch mx-auto ${userType ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'}`}>
          
          {/* CREATOR SIDE */}
          {showCreator && (
            <motion.div 
              initial={{ opacity: 0, x: userType ? 0 : -20, y: userType ? 20 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              className={`bg-white dark:bg-[#111827] rounded-3xl p-8 lg:p-12 border border-gray-200 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none hover:border-[#D97706] dark:hover:border-[#D97706]/50 transition-all duration-300 group flex flex-col hover:-translate-y-1 ${!showBrand ? 'border-[#D97706] shadow-lg shadow-[#D97706]/10' : ''}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D97706]/10 flex items-center justify-center mb-8 group-hover:bg-[#D97706]/20 transition-colors">
                <Camera className="w-8 h-8 text-[#D97706] group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white tracking-tight">
                Get Collaborations
              </h3>
              
              <ul className="space-y-5 mb-12 flex-grow">
                {[
                  'Discover brand deals', 
                  'Work with companies', 
                  'Earn through collaborations', 
                  'Grow your audience'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-lg text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-6 h-6 text-[#D97706] mr-4 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
                <p className="text-sm border border-[#D97706]/30 bg-[#D97706]/5 rounded-xl px-6 py-4 text-center text-gray-700 dark:text-gray-300 font-medium">
                  Apply via the <span className="font-bold text-[#D97706]">Apply Now</span> button in the menu.
                </p>
                <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-4 font-medium">
                  Find brands looking for creators like you
                </p>
              </div>
            </motion.div>
          )}

          {/* BRAND SIDE */}
          {showBrand && (
            <motion.div 
              initial={{ opacity: 0, x: userType ? 0 : 20, y: userType ? 20 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              className={`bg-white dark:bg-[#111827] rounded-3xl p-8 lg:p-12 border border-gray-200 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none hover:border-[#2563EB] dark:hover:border-[#2563EB]/50 transition-all duration-300 group flex flex-col hover:-translate-y-1 ${!showCreator ? 'border-[#2563EB] shadow-lg shadow-[#2563EB]/10' : ''}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center mb-8 group-hover:bg-[#2563EB]/20 transition-colors">
                <Briefcase className="w-8 h-8 text-[#2563EB] group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white tracking-tight">
                Give Collaborations
              </h3>
              
              <ul className="space-y-5 mb-12 flex-grow">
                {[
                  'Partner with creators', 
                  'Promote your products', 
                  'Launch campaigns', 
                  'Reach your target audience'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-lg text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-6 h-6 text-[#2563EB] mr-4 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
                <p className="text-sm border border-[#2563EB]/30 bg-[#2563EB]/5 rounded-xl px-6 py-4 text-center text-gray-700 dark:text-gray-300 font-medium">
                  Apply via the <span className="font-bold text-[#2563EB]">Apply Now</span> button in the menu.
                </p>
                <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-4 font-medium">
                  Find creators to promote your brand
                </p>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
