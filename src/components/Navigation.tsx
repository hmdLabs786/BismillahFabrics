import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const leftLinks = [
    { name: 'Collections', path: '/shop' },
    { name: 'Our Story', path: '/about' },
  ];

  const rightLinks = [
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="w-full py-6 px-4 md:px-12 flex justify-between items-center border-b border-brand-gold/20 bg-brand-beige sticky top-0 z-50">
      {/* Desktop Left Nav */}
      <div className="hidden md:flex gap-8 text-[11px] tracking-[0.2em] font-medium uppercase">
        {leftLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path} 
            className={`hover:text-brand-gold transition-colors ${location.pathname === link.path ? 'text-brand-gold' : 'text-brand-black'}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Centered Logo */}
      <Link to="/" className="flex flex-col items-center">
        <div className="text-2xl md:text-3xl font-serif flex items-center gap-2">
          <span className="text-brand-gold italic font-bold">B</span>
          <span className="font-light tracking-tighter">BISMILLAH FABRICS</span>
        </div>
        <span className="text-[8px] md:text-[9px] tracking-[0.4em] text-brand-gold uppercase -mt-1 md:ml-6">
          Liaquatabad • Karachi
        </span>
      </Link>

      {/* Desktop Right Nav */}
      <div className="hidden md:flex gap-8 items-center text-[11px] tracking-[0.2em] font-medium uppercase">
        {rightLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path} 
            className={`hover:text-brand-gold transition-colors ${location.pathname === link.path ? 'text-brand-gold' : 'text-brand-black'}`}
          >
            {link.name}
          </Link>
        ))}
        <a 
          href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-brand-black text-brand-white px-4 py-1.5 rounded-full text-[10px] flex items-center gap-2 hover:bg-brand-gold hover:text-brand-black transition-all"
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Order via WhatsApp
        </a>
      </div>

      {/* Mobile Nav Toggle */}
      <div className="md:hidden flex items-center">
        <button 
          onClick={toggleMenu} 
          className="text-brand-black p-2 focus:outline-none z-50 relative"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 w-full h-screen bg-brand-beige z-40 flex flex-col items-center justify-center space-y-8"
          >
            <div className="flex flex-col items-center space-y-8">
              {[...leftLinks, ...rightLinks].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-serif text-brand-black hover:text-brand-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
                onClick={() => setIsOpen(false)}
                className="bg-brand-black text-brand-white px-12 py-4 rounded-full text-xs uppercase tracking-widest font-black shadow-xl"
              >
                Connect on WhatsApp
              </a>
            </div>
            
            <div className="absolute bottom-12 text-[10px] tracking-ultra text-brand-gold opacity-50 uppercase">
              Bismillah Fabrics • Karachi
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  const collections = ['Lawn Collection', 'Kurti Line', 'Formal Wear', 'Wedding Essentials'];
  
  return (
    <footer className="w-full bg-white py-6 px-4 md:px-12 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-center w-full">
        <div className="flex-1 flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 text-[10px] uppercase tracking-[0.15em] text-gray-400 font-bold">
          {collections.map(item => (
            <span key={item} className="hover:text-brand-gold cursor-default transition-colors">{item}</span>
          ))}
        </div>
        <div className="flex gap-4">
          <div className="h-4 w-4 rounded-full bg-brand-black"></div>
          <div className="h-4 w-4 rounded-full bg-brand-gold"></div>
          <div className="h-4 w-4 rounded-full bg-brand-beige border border-gray-200"></div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto text-center mt-6 text-[8px] uppercase tracking-widest text-gray-300">
        © {new Date().getFullYear()} Bismillah Fabrics • Liaquatabad Karachi
      </div>
    </footer>
  );
};
