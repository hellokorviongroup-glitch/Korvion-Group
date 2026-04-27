import React from 'react';
import { motion } from 'motion/react';

const brands = [
  { name: 'Flipkart', logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Flipkart_logo.svg' },
  { name: 'TATA CLiQ', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Tata_logo.png' },
  { name: 'boAt', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/BoAt_logo.svg' },
  { name: 'SAMSUNG', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { name: 'GO COLORS!', logo: '' },
  { name: 'Samsonite', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Samsonite_logo.svg' },
  { name: 'snapdeal', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Snapdeal_Logo.png' },
  { name: 'sebamed', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Sebamed-logo.png' },
  { name: 'ITC Limited', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/ITC_Limited_Logo.svg' },
  { name: 'PUMA', logo: 'https://upload.wikimedia.org/wikipedia/en/1/12/Puma_logo.svg' },
];

export default function BrandMarquee() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#050B14] overflow-hidden border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-3xl md:text-5xl font-light text-center text-gray-900 dark:text-white">
          Driving <span className="text-[#D97706] font-medium">Business Impact</span>
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden group">
        {/* Left fade gradient */}
        <div className="absolute top-0 left-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-white dark:from-[#050B14] to-transparent z-10 pointer-events-none" />
        
        {/* Right fade gradient */}
        <div className="absolute top-0 right-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-white dark:from-[#050B14] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap py-4">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div 
              key={i} 
              className="flex-none mx-8 md:mx-16 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 w-32 md:w-40"
            >
              {brand.logo ? (
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-h-12 w-auto object-contain dark:invert dark:opacity-80" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextElementSibling) {
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
                    }
                  }}
                />
              ) : null}
              <span 
                className={`font-bold text-xl md:text-2xl text-gray-800 dark:text-gray-200 tracking-tight ${brand.logo ? 'hidden' : 'block'}`}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
