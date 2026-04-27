import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisitedBefore");
    const savedName = localStorage.getItem("userName");

    if (!hasVisited) {
      setIsOpen(true);
    } else if (savedName) {
      setSubmittedName(savedName);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("userName", name.trim());
      localStorage.setItem("hasVisitedBefore", "true");
      setSubmittedName(name.trim());
      setIsOpen(false);
    }
  };

  const handleClose = () => {
    localStorage.setItem("hasVisitedBefore", "true");
    setIsOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-[#111827] rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-sm relative border border-gray-200 dark:border-white/10"
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-white"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white mt-2">
                Welcome! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
                What should we call you?
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  autoFocus
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 rounded-lg outline-none focus:border-[#2563EB] text-gray-900 dark:text-white placeholder-gray-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!name.trim()}
                  className="w-full px-4 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Continue
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && submittedName && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-24 left-1/2 z-[90] bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 shadow-lg"
          >
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Welcome, <span className="font-bold text-[#2563EB]">{submittedName}</span>! 🎉
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
