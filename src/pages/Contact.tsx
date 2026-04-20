import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-24">
      <div className="text-center space-y-6">
        <span className="text-brand-gold font-serif italic text-xl tracking-widest block">Contact Us</span>
        <h1 className="text-5xl md:text-9xl font-serif font-light tracking-tighter leading-none">Get In <span className="italic text-brand-gold">Touch</span></h1>
        <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed text-sm tracking-wide">
          Have questions about our collections or need help with an order? We're here to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Info Cards */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-8 bg-brand-beige border border-brand-gold/10 space-y-4">
              <div className="text-brand-gold-dark"><Phone size={32} strokeWidth={1} /></div>
              <h3 className="text-xs uppercase tracking-widest font-black">Call Us</h3>
              <p className="text-sm font-medium">{CONTACT_INFO.phone}</p>
            </div>
            <div className="p-8 bg-brand-beige border border-brand-gold/10 space-y-4">
              <div className="text-brand-gold-dark"><Mail size={32} strokeWidth={1} /></div>
              <h3 className="text-xs uppercase tracking-widest font-black">Email Us</h3>
              <p className="text-sm font-medium">{CONTACT_INFO.email}</p>
            </div>
            <div className="p-8 bg-brand-beige border border-brand-gold/10 space-y-4 col-span-1 sm:col-span-2">
              <div className="text-brand-gold-dark"><MapPin size={32} strokeWidth={1} /></div>
              <h3 className="text-xs uppercase tracking-widest font-black">Visit Our Store</h3>
              <p className="text-sm font-medium">{CONTACT_INFO.address}</p>
            </div>
          </div>

          <div className="p-10 border-2 border-brand-black space-y-6 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-brand-black/5"><MessageSquare size={120} /></div>
            <h3 className="text-3xl font-serif italic">Quick Help?</h3>
            <p className="text-gray-600 font-light">The fastest way to reach us is through WhatsApp. Our team is available 10AM - 10PM.</p>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              className="bg-brand-black text-brand-white hover:bg-brand-gold hover:text-brand-black transition-all px-10 py-5 text-sm uppercase tracking-widest font-bold inline-block"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-10 md:p-16 border border-gray-100 shadow-2xl space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif italic">Send a Message</h2>
            <div className="w-12 h-1 bg-brand-gold" />
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                <input type="text" className="w-full border-b border-gray-200 outline-none focus:border-brand-gold py-2 transition-colors font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Phone Number</label>
                <input type="tel" className="w-full border-b border-gray-200 outline-none focus:border-brand-gold py-2 transition-colors font-medium" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
              <input type="email" className="w-full border-b border-gray-200 outline-none focus:border-brand-gold py-2 transition-colors font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Your Message</label>
              <textarea rows={4} className="w-full border-b border-gray-200 outline-none focus:border-brand-gold py-2 transition-colors font-medium resize-none" />
            </div>
            <button className="flex items-center justify-center space-x-3 w-full bg-brand-black text-brand-white hover:bg-brand-gold hover:text-brand-black transition-all py-6 text-sm uppercase tracking-widest font-black">
              <Send size={18} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>

      {/* Map Embed Placeholder */}
      <div className="w-full h-[450px] bg-brand-beige border border-brand-gold/10 relative overflow-hidden group">
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
                 <MapPin size={48} className="text-brand-gold mx-auto" />
                 <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Liaquatabad, Karachi - Interactive Map View</p>
                 <p className="text-[10px] text-gray-400 mt-2">Find us near the main market square</p>
            </div>
        </div>
        {/* Real Google Maps Embed could go here if we had a specific lat/lng */}
        <div className="absolute inset-0 grayscale opacity-40 group-hover:opacity-60 transition-opacity">
            <img src="https://picsum.photos/seed/karachi-map/1200/450" alt="Map View" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
    </div>
  );
};

export default Contact;
