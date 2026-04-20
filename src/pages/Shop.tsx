import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['All', 'Lawn', 'Kurti', 'Formal', 'Casual'];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // Default: newest
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-brand-gold font-serif italic text-xl uppercase tracking-widest block">Collection</span>
        <h1 className="text-5xl md:text-8xl font-serif font-light tracking-tighter uppercase">Shop Catalog</h1>
        <div className="w-12 h-1 bg-brand-gold mx-auto my-6" />
      </div>

      {/* Filters & Controls */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center space-y-8 lg:space-y-0 border-b border-brand-gold/10 pb-12">
        {/* Categories */}
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-black transition-all border ${
                activeCategory === cat 
                  ? 'bg-brand-black text-brand-white border-brand-black shadow-lg translate-y-[-2px]' 
                  : 'bg-white text-gray-400 border-gray-100 hover:border-brand-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="relative group min-w-[280px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-gold transition-colors" size={14} />
            <input
              type="text"
              placeholder="Search through archive..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-brand-beige/30 border border-brand-gold/5 focus:border-brand-gold focus:bg-white px-12 py-3 text-[10px] uppercase tracking-widest font-black outline-none transition-all w-full"
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-brand-beige/30 border border-brand-gold/5 focus:border-brand-gold focus:bg-white px-8 py-3 text-[10px] uppercase tracking-widest font-black outline-none transition-all appearance-none pr-12 w-full sm:w-auto cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-low">Sort: Lowest Price</option>
              <option value="price-high">Sort: Highest Price</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="min-h-[400px]">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 space-y-4"
          >
            <Filter size={48} className="text-gray-200" />
            <h3 className="text-2xl font-serif text-gray-400 italic">No products found matching your criteria.</h3>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="text-brand-gold uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Shop;
