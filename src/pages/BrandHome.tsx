import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, BarChart, Users, Target, ShieldCheck, Zap } from 'lucide-react';
import CollaborationSection from '../components/CollaborationSection';

const growthIdeas = [
  {
    icon: Target,
    title: "Micro-Influencer Strategy",
    desc: "Leverage niche creators with high engagement rates for better ROI than generic celebrity endorsements."
  },
  {
    icon: BarChart,
    title: "Performance Tracking",
    desc: "Implement pixel tracking and unique promo codes to measure direct conversions and optimize ad spend."
  },
  {
    icon: Users,
    title: "UGC Whitelisting",
    desc: "Amplify top-performing creator content through paid social to drive lower CAC and higher trust."
  }
];

const features = [
  {
    title: "Data-Driven Matching",
    desc: "Our algorithm finds creators whose audience perfectly matches your ICP."
  },
  {
    title: "Campaign Management",
    desc: "End-to-end support from brief creation to content approval and payout."
  },
  {
    title: "ROI Analytics",
    desc: "Real-time dashboard showing views, clicks, and conversions."
  }
];

export default function BrandHome() {
  return (
    <main className="flex-grow bg-white dark:bg-[#0B0F19] text-gray-900 dark:text-white pb-20">

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop')] opacity-5 bg-cover bg-center mix-blend-screen" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-[#6366F1]/10 text-[#6366F1] rounded-full text-sm font-medium mb-6 mx-auto md:mx-0"
            >
              <Zap size={14} />
              <span>Scale your brand with authentic creators</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]"
            >
              Turn <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#A855F7]">Influence</span> <br className="hidden md:block" /> Into Revenue.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed"
            >
              We provide the tools, talent, and strategies you need to launch high-converting influencer campaigns without the headache.
            </motion.p>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-20 md:py-32 bg-gray-50/50 dark:bg-[#111827]/50 border-y border-gray-200/50 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Built for Growth</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Everything you need to successfully run influencer marketing at scale.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white dark:bg-[#1A2234] rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-[#6366F1]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#6366F1] transition-colors duration-300">
                  <ShieldCheck className="text-[#6366F1] group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND GROWTH IDEAS (NEW) */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Brand Growth Ideas</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">Tactics top brands use to maximize their influencer marketing ROI.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {growthIdeas.map((idea, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-to-b from-gray-50 to-white dark:from-[#111827] dark:to-[#0B0F19] border border-gray-200 dark:border-white/10 relative overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#A855F7]/5 rounded-full blur-[40px] group-hover:bg-[#A855F7]/10 transition-colors" />
                <idea.icon className="w-10 h-10 text-[#A855F7] mb-6 group-hover:scale-110 transition-transform origin-left relative z-10" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-3 relative z-10">{idea.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm relative z-10">{idea.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}