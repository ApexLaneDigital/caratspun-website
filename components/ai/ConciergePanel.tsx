'use client';

import { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ConciergePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello. I am the Caratspun AI Concierge. How may I assist you today in finding the perfect piece?' }
  ]);
  const [input, setInput] = useState('');

  const togglePanel = () => setIsOpen(!isOpen);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI thinking and response
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { role: 'assistant', content: 'In a live environment, I would use Firebase AI Logic and the Gemini API to search our catalogue and provide personalized recommendations based on your request.' }
      ]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={togglePanel}
        className="fixed bottom-6 right-6 w-13 h-13 bg-gradient-to-br from-[#0D47A1] to-[#2196F3] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all z-40 border border-[#90CAF9]/50"
        aria-label="Open AI Concierge"
      >
      </button>

      {/* Slide-out Panel with Glassmorphism */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[360px] h-[480px] sm:h-[500px] bg-white/92 backdrop-blur-xl border border-[#90CAF9]/50 shadow-2xl rounded-xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0D47A1] via-[#0D47A1] to-[#0A3880] text-white p-4 flex items-center justify-between shrink-0 border-b border-[#90CAF9]/30 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#90CAF9]" />
                <h3 className="font-medium tracking-wide text-white" style={{ fontFamily: 'var(--font-display)' }}>Caratspun AI Concierge</h3>
              </div>
              <button onClick={togglePanel} className="text-white/80 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#E3F2FD]/25">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-3 text-sm rounded-lg ${
                      msg.role === 'user' 
                        ? 'bg-[#2196F3] text-white rounded-tr-none shadow-xs font-medium' 
                        : 'bg-white/90 backdrop-blur-md border border-[#90CAF9]/40 text-[#0D47A1] rounded-tl-none shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white/80 backdrop-blur-md border-t border-[#90CAF9]/30 shrink-0">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask for recommendations..."
                  className="flex-1 bg-white border border-[#90CAF9]/50 focus:border-[#2196F3] focus:ring-1 focus:ring-[#2196F3] rounded-full px-4 py-2 text-sm text-[#0D47A1] outline-none transition-all placeholder:text-[#546E7A]"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="p-2 bg-[#0D47A1] text-white rounded-full hover:bg-[#2196F3] disabled:opacity-50 transition-colors shadow-sm"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[10px] text-[#546E7A] uppercase tracking-widest font-medium">Powered by Gemini AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
