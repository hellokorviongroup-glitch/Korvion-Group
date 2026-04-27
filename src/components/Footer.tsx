import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Youtube, Twitter, Instagram, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { FORM_LINK } from '../config';

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-white/5 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* TOP META LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-4 tracking-tight">Top Creators in India</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">Automobile Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Comedy Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Education Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Finance Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Parenting Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Beauty Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Fitness Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Food Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Gaming Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Tech Influencers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Travel Influencers</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-4 tracking-tight">Influencer Products</h3>
            <ul className="space-y-2 text-sm text-gray-400 mb-8">
              <li><Link to="#" className="hover:text-white transition-colors">Influencer Dashboard</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Campaign Analytics</Link></li>
            </ul>
            
            <h3 className="text-white font-bold mb-4 tracking-tight">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">Brand Partnerships</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Creator Management</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Influencer Campaigns</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-4 tracking-tight">Live Campaigns</h3>
            <ul className="space-y-2 text-sm text-gray-400 mb-8">
              <li><Link to="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Guides</Link></li>
            </ul>

            <h3 className="text-white font-bold mb-4 tracking-tight">Useful Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="mailto:hello.korviongroup@gmail.com" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><Link to="#" className="hover:text-white transition-colors">Talent Management</Link></li>
              <li><a href={FORM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Join Our Creators Community</a></li>
              <li><Link to="#" className="hover:text-white transition-colors">Meet The Team</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Career at Korvion</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Terms and Conditions</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-4 tracking-tight">Follow Us</h3>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#0077b5] hover:border-transparent transition-all duration-300" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#1877f2] hover:border-transparent transition-all duration-300" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#ff0000] hover:border-transparent transition-all duration-300" aria-label="YouTube"><Youtube size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#1da1f2] hover:border-transparent transition-all duration-300" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="https://www.instagram.com/korviongroup.official?igsh=MTBjajgxd3Nqdnl2MQ==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent transition-all duration-300" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="https://whatsapp.com/channel/0029VbCP5Dm9hXF5EzRPak3R" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#25D366] hover:border-transparent transition-all duration-300" aria-label="WhatsApp"><MessageCircle size={18} /></a>
            </div>
            
            <div className="mt-10 mb-6">
              <Logo className="w-12 h-12" />
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
              We connect top-tier brands with emerging and established creators to build authentic, ROI-driven campaigns that dominate the digital space.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          {/* CATEGORY SEO LINKS */}
          <div className="space-y-8 text-[13px] text-gray-500">
            <div>
              <h4 className="text-white font-bold mb-2 text-[15px]">Fashion & Beauty</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Fashion Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Sustainable Fashion Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Skincare Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Indian Beauty Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Makeup Artist</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Hair Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Lifestyle Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Shoe Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Jewellery Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Male Fashion Influencers</Link>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-2 text-[15px]">Entertainment & Creators</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Cinema Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Music Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Meme Pages on Instagram</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Stand Up Comedians</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Dance Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Art Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Family Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Nano Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Macro Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Millennial Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Gen Z Influencers</Link>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-2 text-[15px]">Tech & Gaming</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Tech Coding Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Cybersecurity Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Digital Marketing Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Crypto Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Artificial Intelligence Influencers</Link>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-2 text-[15px]">Travel & Food</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Healthy Food Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Travel Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Coffee Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Cooking Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Motorcycle Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Vegan Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Couple Travel Influencers</Link>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-2 text-[15px]">Fitness & Sports</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Yoga Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Running Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Bodybuilding Influencers</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Male Fitness Models</Link>
                <Link to="#" className="hover:text-white underline decoration-white/10 hover:decoration-white transition-all">Female Bodybuilders</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p className="uppercase tracking-widest pl-1 py-1">
            &copy; {new Date().getFullYear()} Korvion Group. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
