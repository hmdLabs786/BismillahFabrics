import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CONTACT_INFO } from '../constants';

const Home = () => {
  const newArrivals = PRODUCTS.slice(0, 2);

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero & New Arrivals Split Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-brand-gold/10 flex-1">
        
        {/* Left Hero Section (7/12) */}
        <div className="lg:col-span-7 p-8 md:p-20 flex flex-col justify-center relative overflow-hidden bg-brand-beige min-h-[600px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.05, scale: 1 }}
            className="absolute top-10 left-10 text-[120px] md:text-[200px] font-serif text-brand-black leading-none select-none z-0 pointer-events-none"
          >
            Lawn
          </motion.div>
          
          <div className="z-10 relative">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand-gold italic font-serif text-xl mb-4"
            >
              The Summer '26 Edit
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-serif font-light leading-[0.95] mb-8"
            >
              Premium<br/>
              <span className="italic">Silk & Lawn</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="max-w-md text-sm text-gray-500 leading-relaxed mb-10 tracking-wide"
            >
              Handpicked fabrics from the heart of Liaquatabad. Quality that speaks for itself, designed for the modern woman of Karachi.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-8"
            >
              <Link 
                to="/shop" 
                className="px-12 py-5 bg-brand-black text-brand-white text-[12px] tracking-[0.2em] uppercase hover:bg-brand-gold hover:text-brand-black transition-all flex items-center group"
              >
                Shop Collection
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="text-3xl font-serif italic text-brand-gold flex items-baseline gap-2">
                PKR 1,800 
                <span className="text-[10px] text-gray-400 not-italic uppercase tracking-widest block">Starting From</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right New Arrivals Section (5/12) */}
        <div className="lg:col-span-5 bg-brand-black p-8 md:p-12 text-brand-white flex flex-col justify-between">
          <div>
            <h3 className="text-[11px] tracking-[0.3em] uppercase text-brand-gold mb-12 font-semibold">New Arrivals '26</h3>
            
            <div className="space-y-12">
              {newArrivals.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/product/${product.id}`} className="flex gap-6 group cursor-pointer">
                    <div className="w-24 md:w-32 h-32 md:h-44 bg-[#2a2a2a] border border-white/10 relative overflow-hidden flex-shrink-0">
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-gold/5 group-hover:bg-transparent transition-colors"></div>
                      <div className="absolute bottom-2 right-2 text-[10px] font-serif italic text-brand-gold">{product.category}</div>
                    </div>
                    <div className="flex flex-col justify-center space-y-2">
                      <p className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-brand-gold transition-colors">{product.name}</p>
                      <p className="text-xl md:text-2xl font-serif italic text-brand-gold">PKR {product.price.toLocaleString()}</p>
                      <div className="mt-2 text-[10px] flex gap-2">
                        {product.sizes.map(size => (
                          <span key={size} className="border border-white/20 px-2 py-0.5">{size}</span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="border-t border-white/10 pt-10 mt-12">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-3">Visit Us In Person</p>
            <p className="text-lg font-serif mb-1">{CONTACT_INFO.address}</p>
            <p className="text-xs text-brand-gold tracking-widest uppercase">Karachi, Pakistan</p>
            <div className="flex items-center gap-6 mt-8 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
               <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span> Cash on Delivery</span>
               <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span> 7 Day Exchange</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections Gallery */}
      <section className="py-24 px-4 md:px-20 bg-brand-beige">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-2">
            <span className="text-brand-gold font-serif italic text-lg opacity-70">Curated Archives</span>
            <h2 className="text-5xl font-serif font-light tracking-tighter">Season Essentials</h2>
          </div>
          <Link to="/shop" className="text-[10px] uppercase tracking-[0.2em] font-black border-b border-brand-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
            Explore All Categories
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           {[
             { name: 'Pure Lawn', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800&h=1000', cat: 'Lawn' },
             { name: 'Formal Silks', img: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800&h=1000', cat: 'Formal' },
             { name: 'Daily Kurtis', img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800&h=1000', cat: 'Kurti' },
           ].map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               viewport={{ once: true }}
               className="group cursor-pointer relative"
             >
               <div className="aspect-[3/4] overflow-hidden bg-brand-gold-soft transition-all duration-1000 relative">
                 <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-brand-black/5 group-hover:bg-transparent transition-colors" />
               </div>
               <div className="mt-8 flex justify-between items-baseline border-t border-brand-gold/10 pt-4">
                  <h3 className="text-2xl font-serif italic text-brand-black group-hover:text-brand-gold transition-colors">{item.name}</h3>
                  <span className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-gold">View Collection</span>
               </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="bg-brand-black text-brand-white py-32 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-3xl mx-auto space-y-10 relative z-10">
          <p className="text-brand-gold font-serif italic text-2xl animate-pulse">EST. 1998</p>
          <h2 className="text-4xl md:text-6xl font-serif font-light leading-tight">
            Preserving the <span className="italic">heritage</span> of Karachi’s textile art, one thread at a time.
          </h2>
          <div className="w-24 h-[1px] bg-brand-gold/40 mx-auto" />
          <p className="text-gray-500 font-light text-sm tracking-widest uppercase px-8">
            Experience the fusion of tradition and contemporary fashion trends from Liaquatabad.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
