import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_CATEGORIES } from '../constants/categories';
import { useNavigate } from 'react-router-dom';
import { GOOGLE_APPS_SCRIPT_URL } from '../config/api';

export default function BrandApplication() {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const categoryVal = formData.get('industry') as string;
    const subcategoryVal = formData.get('subcategory') as string;
    
    // Combine category and subcategory
    const combinedNiche = subcategoryVal ? `${categoryVal} - ${subcategoryVal}` : categoryVal;

    const data = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phoneNumber: formData.get('phone'),
      accountType: 'Brand',
      category: combinedNiche,
      socialLinks: formData.get('website') || formData.get('companyName'),
      followersCount: 'N/A',
      country: formData.get('country'),
      message: `Goal: ${formData.get('goal')} | Budget: ${formData.get('budget')}\nDetails: ${formData.get('details')}`
    };

    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (result.success) {
        setIsSubmitted(true);
      } else {
        setError(result.message || 'Failed to submit application. Please check your config.');
      }
    } catch (err) {
      console.error(err);
      setError('A network error occurred. Ensure your GOOGLE_APPS_SCRIPT_URL is correctly set up in src/config/api.ts');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-grow bg-white dark:bg-[#050B14] py-16 md:py-24 text-gray-900 dark:text-white relative h-full">
      <div className="absolute inset-0 bg-[#2563EB]/5 mix-blend-screen opacity-50 pointer-events-none" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="bg-white dark:bg-[#111827] p-8 md:p-12 text-center border border-gray-200 dark:border-white/10 shadow-xl rounded-2xl"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Application Received.</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Our team will be in touch shortly to discuss your campaign.</p>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
            className="bg-white/90 dark:bg-[#111827]/80 backdrop-blur-md p-6 sm:p-8 md:p-12 border border-gray-200 dark:border-white/10 shadow-2xl rounded-2xl"
          >
            <button 
              onClick={() => navigate(-1)} 
              className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors mb-8"
              type="button"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </button>
            <div className="mb-10 text-center">
              <h1 className="text-2xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900 dark:text-white">
                Start Your <span className="text-[#2563EB]">Campaign</span>
              </h1>
              <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400 font-normal">
                Tell us about your brand and what you want to achieve.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Work Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    placeholder="Your Brand"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company Website
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    required
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Industry / Category
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    required
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedSubcategory('');
                    }}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white"
                  >
                    <option value="">Select an industry</option>
                    {Object.keys(BRAND_CATEGORIES).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="subcategory" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Sub-Category
                  </label>
                  <select
                    id="subcategory"
                    name="subcategory"
                    required
                    value={selectedSubcategory}
                    onChange={(e) => setSelectedSubcategory(e.target.value)}
                    disabled={!selectedCategory || !BRAND_CATEGORIES[selectedCategory] || BRAND_CATEGORIES[selectedCategory].length === 0}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select a sub-category</option>
                    {selectedCategory && BRAND_CATEGORIES[selectedCategory]?.map(subCat => (
                      <option key={subCat} value={subCat}>{subCat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Estimated Monthly Budget (USD)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white"
                  >
                    <option value="">Select a range</option>
                    <option value="under_5k">Under $5,000</option>
                    <option value="5k_20k">$5,000 - $20,000</option>
                    <option value="20k_50k">$20,000 - $50,000</option>
                    <option value="over_50k">Over $50,000</option>
                    <option value="undecided">To be decided</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="goal" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Primary Campaign Goal
                  </label>
                  <select
                    id="goal"
                    name="goal"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white"
                  >
                    <option value="">Select a goal</option>
                    <option value="brand_awareness">Brand Awareness</option>
                    <option value="conversions">Sales & Conversions</option>
                    <option value="content_creation">UGC / Content Creation</option>
                    <option value="app_installs">App Installs</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="details" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Campaign Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Tell us a bit about your brand and what you are looking for..."
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-lg transition-colors outline-none resize-none text-gray-900 dark:text-white placeholder-gray-600"
                ></textarea>
              </div>

              {error && (
                <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-900/50 dark:text-red-400">
                  {error}
                </div>
              )}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded-lg shadow-lg hover:shadow-[#2563EB]/40 transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </main>
  );
}
