import { motion } from 'motion/react';
import { CONTACT_INFO } from '../constants';

const About = () => {
  return (
    <div className="pb-20 space-y-24">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-brand-black">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt="Heritage Textiles"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/40" />
        </div>
        <div className="relative z-10 text-center space-y-6 max-w-3xl px-4">
          <span className="text-brand-gold font-serif italic text-2xl tracking-[0.2em] animate-pulse">Since 1995</span>
          <h1 className="text-5xl md:text-9xl font-serif font-light text-brand-white tracking-tighter leading-none">Our <span className="italic">Legacy</span></h1>
          <div className="w-24 h-[1px] bg-brand-gold/50 mx-auto" />
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center py-20">
        <div className="space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px]">The Heart of Liaquatabad</span>
            <h2 className="text-4xl md:text-6xl font-serif font-light tracking-tighter leading-tight">A Journey of <br /> <span className="text-brand-gold italic">Quality & Trust</span></h2>
          </div>
          <div className="space-y-6 text-gray-400 font-light text-lg leading-relaxed tracking-wide">
            <p>
              Bismillah Fabrics was founded in the bustling streets of Liaquatabad, Karachi, with a simple yet profound vision: to bring the finest fabrics to everyday fashion. 
            </p>
            <p>
              For over two decades, we have been more than just a clothing store. We are a destination for those who appreciate the touch of premium lawn, the shimmer of silk, and the durability of cotton. Our legacy is built on the trust of thousands of families in Karachi and beyond.
            </p>
          </div>
          <div className="pt-8">
            <div className="grid grid-cols-2 gap-8 border-t border-brand-gold/10 pt-12">
              <div>
                <p className="text-5xl font-serif italic text-brand-gold tracking-tighter font-light">25+</p>
                <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mt-2">Years of Craft</p>
              </div>
              <div>
                <p className="text-5xl font-serif italic text-brand-gold tracking-tighter font-light">50k+</p>
                <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mt-2">Loyal Patrons</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group order-1 lg:order-2">
          <div className="absolute inset-0 border border-brand-gold translate-x-4 translate-y-4 -z-10 transition-transform duration-700 group-hover:translate-x-0 group-hover:translate-y-0" />
          <img
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000&h=1200"
            alt="Artisanal Work"
            className="w-full aspect-[4/5] object-cover group-hover:scale-[1.02] transition-all duration-1000 shadow-xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-beige py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">What Defines Us</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Authenticity', desc: 'Real fabrics, true colors, and honest pricing. We believe in transparency with our clients.' },
              { title: 'Heritage', desc: 'Inspired by the rich textile history of Pakistan, specifically the urban flair of Karachi.' },
              { title: 'Innovation', desc: 'While we respect tradition, our cuts and designs embrace modern fashion trends.' }
            ].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-12 space-y-6 text-center shadow-sm border border-brand-gold/5"
              >
                <div className="text-brand-gold-dark font-serif italic text-3xl">0{i+1}</div>
                <h3 className="text-xl font-serif font-bold tracking-wide">{value.title}</h3>
                <p className="text-gray-500 font-light text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
