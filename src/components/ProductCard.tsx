import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { CONTACT_INFO } from '../constants';
import { FC } from 'react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const whatsappMsg = encodeURIComponent(`Hi Bismillah Fabrics! I want to order this product: ${product.name} (Code: ${product.id}) for Rs. ${product.price}. Please let me know the availability.`);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-brand-gold-soft border border-brand-gold/10 aspect-[3/4]">
        <motion.img
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-brand-black/90 backdrop-blur-sm text-brand-white text-[9px] uppercase tracking-ultra font-bold px-3 py-1">
            {product.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 z-10 text-[10px] uppercase tracking-widest font-black text-brand-gold-dark opacity-0 group-hover:opacity-100 transition-opacity">
          View Details
        </div>
      </Link>
      
      <div className="mt-6 space-y-2">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-sm uppercase tracking-[0.15em] text-gray-500 group-hover:text-brand-gold transition-colors">{product.name}</h3>
        </Link>
        <div className="flex justify-between items-center">
          <p className="text-xl font-serif italic text-brand-gold">PKR {product.price.toLocaleString()}</p>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.2em] font-black border-b border-brand-black pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-all"
          >
            Order
          </a>
        </div>
      </div>
    </motion.div>
  );
};
