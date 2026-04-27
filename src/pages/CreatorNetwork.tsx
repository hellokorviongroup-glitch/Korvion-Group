import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CREATOR_CATEGORIES } from '../constants/categories';
import { useNavigate } from 'react-router-dom';
import { GOOGLE_APPS_SCRIPT_URL } from '../config/api';

export default function CreatorNetwork() {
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
    const categoryVal = formData.get('category') as string;
    const subcategoryVal = formData.get('subcategory') as string;
    
    // Combine category and subcategory
    const combinedNiche = subcategoryVal ? `${categoryVal} - ${subcategoryVal}` : categoryVal;

    const data = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phoneNumber: formData.get('phone'),
      accountType: 'Creator',
      category: combinedNiche,
      socialLinks: formData.get('handle'),
      followersCount: formData.get('followers'),
      country: formData.get('country'),
      message: `Comp: ${formData.get('compensation')} | Rate: ${formData.get('minimumRate')}\nBio: ${formData.get('bio')}`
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
      <div className="absolute inset-0 bg-[#D97706]/5 mix-blend-screen opacity-50 pointer-events-none" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="bg-white dark:bg-[#111827] p-8 md:p-12 text-center border border-gray-200 dark:border-white/10 shadow-xl rounded-2xl"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Thank you.</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">We will contact you shortly.</p>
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
                Join <span className="text-[#D97706]">Creator Network</span>
              </h1>
              <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400 font-normal">
                Apply to become a part of our exclusive network of professional creators.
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
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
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
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="handle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Instagram / Social Handle
                  </label>
                  <input
                    type="text"
                    id="handle"
                    name="handle"
                    required
                    placeholder="@username"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="followers" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Followers Count
                  </label>
                  <input
                    type="text"
                    id="followers"
                    name="followers"
                    required
                    placeholder="e.g. 50k"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedSubcategory('');
                    }}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white"
                  >
                    <option value="">Select a category</option>
                    {Object.keys(CREATOR_CATEGORIES).map(cat => (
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
                    disabled={!selectedCategory || !CREATOR_CATEGORIES[selectedCategory] || CREATOR_CATEGORIES[selectedCategory].length === 0}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select a sub-category</option>
                    {selectedCategory && CREATOR_CATEGORIES[selectedCategory]?.map(subCat => (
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
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label htmlFor="compensation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Expected Compensation Structure
                  </label>
                  <select
                    id="compensation"
                    name="compensation"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none appearance-none cursor-pointer text-gray-900 dark:text-white"
                  >
                    <option value="">Select an option</option>
                    <option value="fixed_fee">Fixed Fee per Campaign</option>
                    <option value="commission">Performance / Affiliate Commission</option>
                    <option value="hybrid">Hybrid (Fixed + Commission)</option>
                    <option value="gifted">Gifted / Product Exchange</option>
                    <option value="negotiable">Open to Negotiation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="minimumRate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Minimum Rate Expectation (USD)
                  </label>
                  <input
                    type="text"
                    id="minimumRate"
                    name="minimumRate"
                    placeholder="e.g. $500 per post, or N/A"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none text-gray-900 dark:text-white placeholder-gray-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Short Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  rows={4}
                  required
                  placeholder="Tell us a bit about your content and audience..."
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706] rounded-lg transition-colors outline-none resize-none text-gray-900 dark:text-white placeholder-gray-600"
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
                  className="w-full flex justify-center py-4 bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-semibold rounded-lg shadow-lg shadow-[#D97706]/20 hover:shadow-[#D97706]/40 transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Apply Now'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </main>
  );
}
