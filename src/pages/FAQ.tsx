import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 space-y-16">
      <div className="text-center space-y-6">
        <div className="flex justify-center text-brand-gold opacity-40"><HelpCircle size={64} strokeWidth={0.5} /></div>
        <h1 className="text-5xl md:text-9xl font-serif font-light tracking-tighter leading-none">Got <span className="text-brand-gold italic">Questions?</span></h1>
        <p className="text-gray-500 font-light leading-relaxed uppercase tracking-[0.3em] text-[10px]">Everything you need to know about Bismillah Fabrics</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <button
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-8 text-left outline-none"
            >
              <span className={`text-xl font-serif font-bold transition-colors ${activeIndex === idx ? 'text-brand-gold-dark' : 'text-brand-black'}`}>
                {faq.question}
              </span>
              <div className={`transition-transform duration-300 ${activeIndex === idx ? 'rotate-180 text-brand-gold-dark' : 'text-gray-400'}`}>
                {activeIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
              </div>
            </button>
            
            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="px-8 pb-8 text-gray-600 font-light leading-relaxed border-t border-gray-50 pt-6">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="bg-brand-black p-12 text-center space-y-8 rounded-sm">
        <h3 className="text-2xl font-serif text-brand-white italic">Still have questions?</h3>
        <p className="text-gray-400 text-sm font-light">Can't find what you're looking for? Reach out to our specialized support team.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/contact"
            className="bg-brand-white text-brand-black hover:bg-brand-gold transition-colors px-10 py-4 text-xs uppercase tracking-widest font-bold"
          >
            Contact Support
          </a>
          <a
            href="https://wa.me/923001234567"
            className="border border-brand-white/20 text-brand-white hover:bg-white/10 transition-colors px-10 py-4 text-xs uppercase tracking-widest font-bold"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
