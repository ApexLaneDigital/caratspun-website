'use client';

import { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ConciergePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello. I am the GoldenCraft AI Concierge. How may I assist you today in finding the perfect piece?' }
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
        className="fixed bottom-6 right-6 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors z-40"
        aria-label="Open AI Concierge"
      >
        <Sparkles size={20} className={isOpen ? 'animate-pulse text-[#C8A24A]' : ''} />
      </button>

      {/* Slide-out Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] bg-white border border-gray-200 shadow-xl rounded-lg flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gray-900 text-white p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#C8A24A]" />
                <h3 className="font-medium tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>AI Concierge</h3>
              </div>
              <button onClick={togglePanel} className="text-gray-400 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-3 text-sm rounded-md ${
                      msg.role === 'user' 
                        ? 'bg-[#C8A24A] text-white rounded-tr-none' 
                        : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-gray-200 shrink-0">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input 
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask for recommendations..."
                  className="flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-[#C8A24A] focus:ring-1 focus:ring-[#C8A24A] rounded-full px-4 py-2 text-sm outline-none transition-all"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="p-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 disabled:opacity-50 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Powered by Gemini AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
