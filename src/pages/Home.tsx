import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Share2, Package, Calendar, ArrowRightLeft, Box, Lightbulb, Plus, Minus, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CollaborationSection from '../components/CollaborationSection';
import BrandMarquee from '../components/BrandMarquee';
import { FORM_LINK } from '../config';


{/* HOW IT HELPS BRANDS SECTION - NEW! */}
function HowItHelpsSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const accordionItems = [
    {
      title: "Build Trust:",
      content: "Utilize the trusted relationship between influencers and their followers to position your product superior."
    },
    {
      title: "Attract, Engage, and Convert:",
      content: "Capture the attention of your target audience with compelling content, foster meaningful interactions, and drive high-quality leads that seamlessly convert into loyal customers."
    },
    {
      title: "Influencing Buying Decision:",
      content: "Empower consumers with authentic reviews and impactful endorsements that guide them through the purchasing funnel and validate their buying choices."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-[#0B0F19] border-t border-gray-200 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
            How Our <span className="text-[#D97706]">Influencer Marketing</span> Company Helps Brands?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-xs md:text-base leading-relaxed">
            Leveraging the talents of professional social media influencers and content creators, our influencer marketing experts collaborate with visionary strategists to develop imaginative, distinctive content that boasts exceptional shareability and engagement. Opt for the best influencer marketing services to elevate your brand's presence!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column (Accordion) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true, margin: "-100px" }} 
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }} 
            className="order-2 md:order-1"
          >
            <h3 className="text-xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 leading-snug">
              Our influencer marketing company devises a comprehensive strategy to:
            </h3>
            <div className="space-y-4">
              {accordionItems.map((item, index) => (
                <div 
                  key={index} 
                  className={`border rounded-lg transition-all duration-500 overflow-hidden ${
                    openIndex === index ? 'bg-white/5 border-[#D97706]' : 'bg-white dark:bg-[#111827] border-gray-200 dark:border-white/10'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                    className="flex items-center w-full p-4 text-left transition-colors hover:bg-white/5"
                  >
                    <span className="mr-4 text-[#D97706] shrink-0">
                      {openIndex === index ? <Minus className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} /> : <Plus className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />}
                    </span>
                    <span className={`text-sm md:text-lg font-medium transition-colors ${openIndex === index ? 'text-[#D97706]' : 'text-gray-700 dark:text-gray-300'}`}>
                      {item.title}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 pl-14 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column (Phones Illustration) */}
          <div className="order-1 md:order-2 relative flex justify-center items-center py-10">
            {/* Background elements to mimic the original illustration */}
            <div className="absolute inset-0 bg-yellow-400/10 rounded-full blur-3xl w-2/3 h-2/3 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />
            
            <motion.div 
              initial={{ y: 50, opacity: 0, rotate: -15 }} 
              whileInView={{ y: 0, opacity: 1, rotate: -5 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }} 
              className="relative z-10 w-36 sm:w-44 md:w-56 rounded-2xl md:rounded-3xl overflow-hidden border-[6px] md:border-8 border-[#1A1A1A] shadow-2xl mr-[-15%]"
            >
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" className="w-full h-auto object-cover aspect-[9/19]" alt="Growth analytics" />
            </motion.div>
            
            <motion.div 
              initial={{ y: 80, opacity: 0, rotate: 15 }} 
              whileInView={{ y: 0, opacity: 1, rotate: 5 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }} 
              className="relative z-20 w-40 sm:w-48 md:w-64 rounded-2xl md:rounded-[2rem] overflow-hidden border-[6px] md:border-8 border-[#1A1A1A] shadow-2xl mt-12 bg-black"
            >
              <img src="https://images.unsplash.com/photo-1516245834210-c4c142787335?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover aspect-[9/19] opacity-90" alt="Video influencer" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <PlayCircle className="w-16 h-16 text-white/50" />
              </div>
            </motion.div>

            {/* Decorative floaters */}
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="absolute top-0 right-10 text-3xl md:text-5xl">🤩</motion.div>
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }} className="absolute bottom-10 right-4 text-3xl md:text-5xl">❤️</motion.div>
            <motion.div animate={{ y: [0, -25, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-20 left-4 text-3xl md:text-4xl">💸</motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

{/* SERVICES OFFERED BY US SECTION - NEW! */}
function ServicesOfferedSection() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#050B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
            <span className="text-[#D97706]">Influencer Marketing Services</span> Offered By Us
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-xs md:text-base leading-relaxed max-w-5xl">
            We are the top influencer marketing company in India that is most respected, as we offer complete 360-degree influencer marketing campaign solutions through India's top influencers on YouTube, Instagram, Snapchat, Facebook, Twitter, and LinkedIn. We utilize state-of-the-art technology & resources, and transformative, data-driven & hyper-targeted influencer marketing strategies to deliver the right communication and unparalleled value. Hire the top influencer marketing agency in India today!
          </p>
        </motion.div>

        {/* Tab-styled Dark Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white dark:bg-[#0D0518] rounded-2xl md:rounded-[2rem] p-8 md:p-12 text-gray-900 dark:text-white shadow-2xl relative overflow-hidden"
        >
          {/* Subtle dots pattern in background */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-[#0D0518] relative z-0">
                    <div className="w-full h-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">IG</div>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#FF0000] rounded-full flex items-center justify-center border-2 border-[#0D0518] shadow-lg relative z-10">
                    <PlayCircle className="text-gray-900 dark:text-white w-5 h-5 md:w-6 md:h-6" fill="white" strokeWidth={1} />
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0A66C2] rounded-full flex items-center justify-center border-2 border-[#0D0518] shadow-lg relative z-20 text-gray-900 dark:text-white font-bold text-xs">
                    IN
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                  Multi-Platform Influencer Marketing
                </h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm md:text-lg mb-10 max-w-md">
                Influence your potential customers across Instagram, YouTube, LinkedIn, Snapchat, and more. We connect you with every category of popular influencers—not just YouTubers!
              </p>
            </div>
            
            {/* Sample Image mock */}
            <div className="relative rounded-xl overflow-hidden border-4 border-gray-200 dark:border-white/10 shadow-2xl group">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1581456495146-65a71b2c8e52?q=80&w=1200&auto=format&fit=crop" 
                alt="Youtube Influencer" 
                className="w-full h-auto object-cover aspect-video group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex-grow bg-white dark:bg-[#050B14] text-gray-900 dark:text-white selection:bg-[#D97706] selection:text-gray-900 dark:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-40 md:pb-48 bg-white dark:bg-[#050B14]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744094-24638ea0b3b5?q=80&w=2670&auto=format&fit=crop')] opacity-5 bg-cover bg-center mix-blend-screen" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#D97706]/10 to-transparent blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-[1.15] mb-6"
            >
              Trusted Influencer<br className="hidden sm:block"/> Marketing Agency
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.2 }}
              className="w-24 h-1 bg-gradient-to-r from-[#FDE047] via-[#D97706] to-[#78350F] mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(217,119,6,0.5)]"
            />
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2, delay: 0.1 }}
              className="text-sm md:text-xl text-gray-600 dark:text-gray-400 font-normal leading-relaxed max-w-2xl mx-auto"
            >
              We connect brands with creators to deliver real results through strategic influencer campaigns, performance tracking, and long-term partnerships.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.2, delay: 0.3 }}
            className="mt-16 md:mt-24 max-w-5xl mx-auto rounded-xl md:rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-gray-200 dark:border-white/10 relative"
          >
            <div className="absolute inset-0 bg-black/40 z-10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent z-20" />
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop" 
              alt="Team working in modern office" 
              className="w-full h-auto object-cover aspect-[16/9] md:aspect-[21/9]"
            />
          </motion.div>
        </div>
      </section>

      <BrandMarquee />

      <CollaborationSection />

      {/* SERVICES SECTION */}
      <section id="services" className="py-16 md:py-32 bg-gray-50 dark:bg-[#0B0F19] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
          >
            <h2 className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">Our Services</h2>
            <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400">Three ways Korvion Group powers your brand's digital journey.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2, delay: 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }} 
              className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#D97706]/10 hover:border-white/20 group"
            >
              <div className="h-60 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-black/40 to-transparent z-10" />
                 <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2000&auto=format&fit=crop" alt="Influencer Campaigns" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-gray-900 dark:text-white z-20 flex items-center">
                    <span className="w-2 h-8 bg-[#D97706] rounded-full mr-3"></span>
                    Influencer Campaigns
                 </h3>
              </div>
              <div className="p-8">
                <ul className="space-y-4 text-[15px] text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#D97706] mr-3 shrink-0" />
                    <span>End-to-end campaign strategy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#D97706] mr-3 shrink-0" />
                    <span>Influencer selection & management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#D97706] mr-3 shrink-0" />
                    <span>Performance analytics</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }} 
              className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#D97706]/10 hover:border-white/20 group"
            >
              <div className="h-60 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-black/40 to-transparent z-10" />
                 <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop" alt="Creator Management" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-gray-900 dark:text-white z-20 flex items-center">
                    <span className="w-2 h-8 bg-gray-400 rounded-full mr-3"></span>
                    Creator Management
                 </h3>
              </div>
              <div className="p-8">
                <ul className="space-y-4 text-[15px] text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-3 shrink-0" />
                    <span>Creator onboarding</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-3 shrink-0" />
                    <span>Growth strategy support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-3 shrink-0" />
                    <span>Long-term strategic partnerships</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2, delay: 0.3 }}
              whileHover={{ y: -8, scale: 1.02 }} 
              className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#D97706]/10 hover:border-white/20 group"
            >
              <div className="h-60 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-black/40 to-transparent z-10" />
                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop" alt="Brand Partnerships" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-gray-900 dark:text-white z-20 flex items-center">
                    <span className="w-2 h-8 bg-[#FDE047] rounded-full mr-3"></span>
                    Brand Partnerships
                 </h3>
              </div>
              <div className="p-8">
                <ul className="space-y-4 text-[15px] text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#FDE047] mr-3 shrink-0" />
                    <span>Brand collaboration planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#FDE047] mr-3 shrink-0" />
                    <span>Negotiation & execution</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#FDE047] mr-3 shrink-0" />
                    <span>ROI-driven campaigns</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW SECTIONS ADDED HERE */}
      <HowItHelpsSection />
      <ServicesOfferedSection />

      {/* CREATOR GROWTH IDEAS (NEW) */}
      <section className="py-20 md:py-32 bg-gray-50 dark:bg-[#0B0F19] border-t border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Creator Growth Ideas</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">Proven strategies to skyrocket your following and double your brand deals.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Hook Optimization",
                desc: "Spend 80% of your scripting time on the first 3 seconds. High retention equals high reach."
              },
              {
                icon: "💰",
                title: "Retainer Pitching",
                desc: "Stop doing one-offs. Pitch brands a 3-month package with usage rights to double your revenue."
              },
              {
                icon: "📱",
                title: "Cross-Pollination",
                desc: "Repurpose your top-performing TikTok/Reel into a YouTube Short and a LinkedIn text post."
              }
            ].map((idea, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 relative overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-[40px] group-hover:bg-orange-500/10 transition-colors" />
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform origin-left">{idea.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white relative z-10">{idea.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm relative z-10">{idea.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACHES SECTION */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#050B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">Driving Impact Using Multiple Approaches</h2>
            <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400">Comprehensive strategies tailored for your brand's unique goals.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 text-center">
            {[
              { icon: Share2, title: "Reach & Frequency Campaigns" },
              { icon: Package, title: "Product Sampling" },
              { icon: Calendar, title: "Online Events, Offline Events" },
              { icon: ArrowRightLeft, title: "Affiliate and Conversion" },
              { icon: Box, title: "Unboxing" },
              { icon: Lightbulb, title: "Product Placement" },
            ].map((approach, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                className="flex flex-col items-center justify-start p-4 group"
              >
                <div className="w-16 h-16 rounded-full bg-white dark:bg-[#111827] shadow-xl border border-gray-200 dark:border-white/10 flex items-center justify-center mb-4 group-hover:-translate-y-2 group-hover:bg-white/5 transition-all duration-300 group-hover:border-[#D97706]/50 group-hover:shadow-[#D97706]/20">
                  <approach.icon className="w-8 h-8 text-[#D97706]" strokeWidth={1.5} />
                </div>
                <h3 className="text-[13px] sm:text-sm font-semibold text-gray-700 dark:text-gray-300 leading-tight group-hover:text-gray-900 dark:text-white transition-colors">{approach.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA & CONTACT SECTION */}
      <section className="py-16 md:py-32 bg-white dark:bg-[#050B14] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-[#D97706]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-[#D97706]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-3xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
          >
            Start Your Campaign with Korvion Group
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", delay: 0.1 }}
            className="text-sm md:text-xl text-gray-600 dark:text-gray-400 font-normal max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Ready to build impactful influencer campaigns that grow your brand? Get in touch with our team of experts today.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", delay: 0.15 }}
            className="text-sm md:text-base text-[#D97706] font-medium mb-12 flex items-center justify-center gap-2"
          >
            Have any doubts? <a href="https://www.instagram.com/korviongroup.official?igsh=MTBjajgxd3Nqdnl2MQ==" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-900 dark:text-white transition-colors">Ask in DM directly</a>
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
            className="w-full sm:w-auto inline-flex flex-col items-center bg-white/90 dark:bg-[#111827]/80 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl"
          >
            <a 
              href="mailto:hello.korviongroup@gmail.com" 
              className="group flex items-center justify-center w-full px-6 sm:px-10 py-5 bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-sm sm:text-lg font-bold rounded-xl text-white transition-all duration-300 shadow-lg shadow-[#D97706]/20 hover:shadow-[#D97706]/40 hover:-translate-y-1"
            >
              <svg className="w-6 h-6 mr-3 sm:mr-4 shrink-0 text-white/80 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="truncate">hello.korviongroup@gmail.com</span>
              <ArrowRight className="ml-3 sm:ml-4 w-6 h-6 shrink-0 text-white/50 group-hover:text-gray-900 dark:text-white transition-colors group-hover:translate-x-1" />
            </a>
            <p className="mt-8 text-xs sm:text-sm text-gray-500 dark:text-gray-400 uppercase tracking-widest font-semibold flex items-center text-center w-full">
              <span className="hidden sm:block flex-1 h-px bg-white/5 mr-4"></span>
              Business Inquiries & Partnerships
              <span className="hidden sm:block flex-1 h-px bg-white/5 ml-4"></span>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
