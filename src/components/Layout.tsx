import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar, Footer } from './Navigation';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-beige">
      <Navbar />
      <div className="flex-1 flex">
        {/* Left Branding Rail - Persistent */}
        <div className="hidden lg:flex w-20 border-r border-brand-gold/20 items-center justify-center bg-brand-beige">
          <div className="rotate-[-90deg] whitespace-nowrap text-[10px] tracking-[0.5em] text-brand-gold uppercase opacity-60 font-bold">
            Karachi Fashion Trends • Est. 1998
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <Footer />
    </div>
  );
};
