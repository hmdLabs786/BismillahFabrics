import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, ArrowLeft, Check, Ruler, Truck, ShieldCheck, Palette, Star, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PRODUCTS, CONTACT_INFO, REVIEWS } from '../constants';
import { SizeChart } from '../components/SizeChart';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState<string | undefined>(undefined);
  const [showSizeChart, setShowSizeChart] = useState(false);

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-3xl font-serif italic text-gray-400">Product not found.</h2>
        <Link to="/shop" className="bg-brand-black text-brand-white px-8 py-3 text-xs uppercase tracking-widest font-bold">
          Back to Shop
        </Link>
      </div>
    );
  }

  const whatsappMsg = encodeURIComponent(
    `Hi Bismillah Fabrics!\n\nI'm interested in ordering:\n*Product:* ${product.name}\n*Code:* ${product.id}\n*Category:* ${product.category}\n*Size:* ${selectedSize || 'Not specified'}\n*Color:* ${selectedColor || 'Not specified'}\n*Price:* Rs. ${product.price}\n\nPlease let me know if this is available. Thanks!`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <AnimatePresence>
        {showSizeChart && <SizeChart onClose={() => setShowSizeChart(false)} />}
      </AnimatePresence>

      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-brand-gold transition-colors mb-12"
      >
        <ArrowLeft size={12} />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 mb-24">
        {/* Images Area */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Thumbnails */}
          <div className="md:col-span-2 order-2 md:order-1 flex md:flex-col space-x-4 md:space-x-0 md:space-y-4">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setMainImage(img)}
                className={`flex-shrink-0 w-20 md:w-full aspect-[3/4] border-b-4 transition-all overflow-hidden bg-brand-beige group relative ${
                  mainImage === img ? 'border-brand-gold' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} ${i}`} 
                  className="w-full h-full object-cover grayscale-0 transition-transform duration-500 group-hover:scale-125" 
                  referrerPolicy="no-referrer" 
                />
              </button>
            ))}
          </div>
          
          {/* Main Image */}
          <div className="md:col-span-10 order-1 md:order-2 bg-brand-gold-soft relative overflow-hidden group cursor-zoom-in">
            <div className="w-full aspect-[3/4] overflow-hidden">
               <motion.img
                 key={mainImage || 'main'}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ duration: 0.6 }}
                 whileHover={{ scale: 1.2 }}
                 src={mainImage}
                 alt={product.name}
                 className="w-full h-full object-cover origin-center transition-transform duration-700 ease-out grayscale-0"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="absolute top-6 left-6 -rotate-12 pointer-events-none">
               <span className="bg-brand-gold text-brand-white px-4 py-1 text-[10px] uppercase font-black tracking-widest shadow-xl">
                 Premium Edition
               </span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <div className="space-y-2">
               <span className="text-brand-gold font-serif italic text-xl tracking-widest block uppercase">
                 {product.category} Collection
               </span>
               <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tighter leading-tight">
                 {product.name}
               </h1>
            </div>
            <div className="flex items-baseline gap-4">
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={12} className="fill-brand-gold text-brand-gold" />
                ))}
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-2">(4.8 / 5 Rating)</span>
              </div>
              <div className="flex items-baseline gap-4 w-full">
                <p className="text-4xl font-serif italic text-brand-gold">
                  PKR {product.price.toLocaleString()}
                </p>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest line-through">
                  PKR {(product.price * 1.3).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-gray-500 font-light leading-relaxed tracking-wide text-sm">
              {product.longDescription}
            </p>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-black p-4 bg-brand-beige inline-flex">
              <span className="text-gray-400">Authentic Fabric:</span>
              <span className="text-brand-black">{product.fabric}</span>
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-6">
             <div className="flex items-center gap-2">
                <Palette size={14} className="text-brand-gold" />
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-black">Select shade</h3>
             </div>
             <div className="flex flex-wrap gap-3">
               {product.colors.map((color) => (
                 <button
                   key={color}
                   onClick={() => setSelectedColor(color)}
                   className={`px-6 py-3 border text-[10px] uppercase tracking-widest font-black transition-all ${
                     selectedColor === color
                       ? 'bg-brand-black text-brand-white border-brand-black shadow-lg translate-y-[-2px]'
                       : 'bg-white text-gray-400 border-gray-100 hover:border-brand-gold'
                   }`}
                 >
                   {color}
                 </button>
               ))}
             </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
               <div className="flex items-center gap-2">
                  <Check size={14} className="text-brand-gold" />
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-black">Choose Size</h3>
               </div>
              <button 
                onClick={() => setShowSizeChart(true)}
                className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-black text-brand-gold hover:text-brand-black transition-all border-b border-brand-gold pb-1"
              >
                <Ruler size={12} />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-4">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 flex items-center justify-center border text-[12px] font-black transition-all relative ${
                    selectedSize === size
                      ? 'bg-brand-black text-brand-white border-brand-black shadow-xl'
                      : 'bg-brand-beige border-transparent text-gray-500 hover:border-brand-gold'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-6 pt-6">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center space-y-2 w-full bg-brand-black text-brand-white hover:bg-brand-gold hover:text-brand-black transition-all py-8 group shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center space-x-4 relative z-10">
                <ShoppingCart size={20} />
                <span className="text-sm uppercase tracking-[0.3em] font-black">Secure Order via WhatsApp</span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.1em] opacity-40 relative z-10 group-hover:opacity-100">Send code and details instantly</span>
              <div className="absolute inset-0 bg-brand-white/5 translate-y-full hover:translate-y-0 transition-transform duration-500" />
            </a>
            
            <div className="flex justify-between text-[9px] text-gray-400 uppercase tracking-[0.25em] font-black italic">
               <span>• Cash on Delivery</span>
               <span>• 7 Day Exchange</span>
               <span>• Nationwide Shipping</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-brand-gold/10">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-brand-gold-dark">
                <Truck size={16} strokeWidth={1} />
                <span className="text-[10px] uppercase font-black tracking-widest">Delivery</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed font-light italic">Standard 3-5 day nationwide shipping across Pakistan.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-brand-gold-dark">
                <ShieldCheck size={16} strokeWidth={1} />
                <span className="text-[10px] uppercase font-black tracking-widest">Quality</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed font-light italic">Hand-inspected premium fabrics from Liaquatabad.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="pt-24 border-t border-brand-gold/10">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
             <span className="text-brand-gold font-serif italic text-lg tracking-widest block uppercase">Voice of our Patrons</span>
             <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tighter uppercase underline decoration-brand-gold/20 underline-offset-8">Customer Reviews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {REVIEWS.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-brand-beige p-8 md:p-12 space-y-6 relative group"
              >
                <div className="absolute top-8 right-8 text-brand-gold/20">
                  <User size={40} strokeWidth={1} />
                </div>
                
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={`${i < review.rating ? 'fill-brand-gold text-brand-gold' : 'text-gray-200'} `} 
                    />
                  ))}
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600 font-light italic leading-relaxed text-lg tracking-wide">
                    "{review.comment}"
                  </p>
                  <div className="pt-4 flex justify-between items-baseline border-t border-brand-gold/10">
                    <h4 className="text-xs uppercase tracking-widest font-black text-brand-black">{review.userName}</h4>
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">{review.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-brand-black p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
             <div className="relative z-10 space-y-4">
                <h3 className="text-brand-white text-2xl font-serif font-light tracking-widest uppercase">Satisfied with your purchase?</h3>
                <p className="text-gray-400 text-xs font-light tracking-widest uppercase italic">Tell us about your experience on WhatsApp</p>
                <Link to="/contact" className="inline-block bg-brand-gold text-brand-black px-12 py-4 text-[10px] uppercase font-black tracking-widest hover:bg-brand-white transition-all shadow-xl">
                  Leave a Review
                </Link>
             </div>
             <div className="absolute inset-0 bg-brand-gold/5 blur-3xl rounded-full translate-y-1/2" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
