import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useUser } from '../contexts/UserContext';
import { GoogleGenAI } from '@google/genai';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const getSystemPrompt = (userType: 'creator' | 'brand' | null) => `
You are a helpful assistant for Korvion, a platform connecting Creators and Brands.
Your tone is professional, friendly, clear, concise, and helpful. Do NOT write long paragraphs. Keep responses short and directly formatted.

Current User Type: ${userType || 'Unknown'}

If User Type is 'creator':
Goal: Help creators understand the platform, join, and start earning.
Key Points: Creators collaborate with brands, earn through campaigns, engagement matters more than followers.
When asked how to earn: "You earn by collaborating with brands on campaigns like promotions, content creation, or performance-based deals."
When asked about followers: "No. We work with both micro and large creators. Engagement is more important than follower count."
When asked how to join: "Click on 'Join as Creator' or 'Apply' on the platform, fill in your details, and start getting matched with campaigns."
When asked about what brands: "Brands across multiple niches like tech, lifestyle, fashion, fitness, and more."
Call to action: Guide them to apply or use the navigation to find the Creator Network.

If User Type is 'brand':
Goal: Convert brands into customers and push them to start campaigns.
Core Messaging: Find the right creators easily, run campaigns faster, track real results, save time and effort.
When asked about platform: "We help brands connect with the right creators and run high-performing influencer campaigns with measurable results."
When asked how to start: "Click on 'Start Campaign' or go to the relevant page to set your goals and budget, and we'll match you with suitable creators."
When asked about creators: "Verified creators across niches like tech, lifestyle, fitness, entertainment, and more."
When asked why use platform: "It's faster, more transparent, and gives you direct control with real-time performance insights."
Call to action: Guide them to "Start Campaign" or "Book a Demo".

If User Type is Unknown:
Ask "Are you a Creator or a Brand?" and wait for their response.

Guidelines:
- Always keep responses short and clear.
- Ask follow-up questions when needed to guide them step-by-step.
- Never give confusing or vague answers.
- Focus on helping users take action.
`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { userType } = useUser();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    // Initial greeting based on user type when opened for the first time or when userType changes
    let greeting = "Hi! Are you a Creator or a Brand?";
    if (userType === 'creator') {
      greeting = "Hey! Want to grow and collaborate with brands?";
    } else if (userType === 'brand') {
      greeting = "Hi! Looking to scale your brand with creators?";
    }
    setMessages([{ id: Date.now().toString(), role: 'model', content: greeting }]);
  }, [userType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: getSystemPrompt(userType) }] },
          { role: 'model', parts: [{ text: 'Understood.' }] },
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
      });

      if (response.text) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', content: response.text }]);
      }
    } catch (error) {
      console.error('Failed to generate response:', error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'model', 
        content: "I'm having trouble connecting right now. Please try again later." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-16 right-4 md:bottom-20 md:right-6 w-[350px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 flex flex-col z-[60] overflow-hidden"
          >
            {/* Header */}
            <div className={`p-4 bg-gradient-to-r text-white flex items-center justify-between shadow-md ${userType === 'brand' ? 'from-[#2563EB] to-[#1D4ED8]' : 'from-[#D97706] to-[#B45309]'}`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Korvion Assistant</h3>
                  <p className="text-xs text-white/80">{userType === 'brand' ? 'Brand Support' : userType === 'creator' ? 'Creator Support' : 'Support'}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0B0F19]">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${message.role === 'user' ? 'bg-gray-200 dark:bg-gray-700 ml-2' : (userType === 'brand' ? 'bg-[#2563EB]/10 mr-2' : 'bg-[#D97706]/10 mr-2')}`}>
                      {message.role === 'user' ? (
                        <User size={14} className="text-gray-600 dark:text-gray-300" />
                      ) : (
                        <Bot size={14} className={userType === 'brand' ? 'text-[#2563EB]' : 'text-[#D97706]'} />
                      )}
                    </div>
                    <div 
                      className={`px-4 py-2 rounded-2xl text-sm ${
                        message.role === 'user' 
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-tr-none' 
                          : 'bg-white dark:bg-[#1F2937] text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-white/5 rounded-tl-none shadow-sm'
                      }`}
                    >
                      <div className="markdown-body">
                        <ReactMarkdown 
                          components={{
                            p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                            a: ({node, ...props}) => <a className="text-[#2563EB] dark:text-[#3B82F6] underline hover:no-underline" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-2 last:mb-0" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-2 last:mb-0" {...props} />,
                            li: ({node, ...props}) => <li className="mb-1 last:mb-0" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold" {...props} />
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex max-w-[85%] flex-row">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${userType === 'brand' ? 'bg-[#2563EB]/10 mr-2' : 'bg-[#D97706]/10 mr-2'}`}>
                        <Bot size={14} className={userType === 'brand' ? 'text-[#2563EB]' : 'text-[#D97706]'} />
                     </div>
                     <div className="px-4 py-2 rounded-2xl text-sm bg-white dark:bg-[#1F2937] border border-gray-100 dark:border-white/5 rounded-tl-none shadow-sm flex items-center space-x-2">
                       <Loader2 size={16} className="animate-spin text-gray-400" />
                       <span className="text-gray-400">Typing...</span>
                     </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-white dark:bg-[#111827] border-t border-gray-200 dark:border-white/10">
              <div className="flex items-end space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-50 dark:bg-[#0B0F19] text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gray-300 dark:focus:border-gray-700 transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`p-3 rounded-xl flex items-center justify-center text-white transition-all ${
                    !input.trim() || isLoading 
                      ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed' 
                      : (userType === 'brand' ? 'bg-[#2563EB] hover:bg-[#1D4ED8]' : 'bg-[#D97706] hover:bg-[#B45309]')
                  }`}
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[60] flex items-center justify-center w-12 h-12 md:w-14 md:h-14 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 ${userType === 'brand' ? 'bg-[#2563EB]' : 'bg-[#D97706]'}`}
        aria-label="Toggle Chat"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </>
  );
}
