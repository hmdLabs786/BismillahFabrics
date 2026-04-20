import { FC } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface SizeChartProps {
  onClose: () => void;
}

export const SizeChart: FC<SizeChartProps> = ({ onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-brand-white w-full max-w-2xl p-8 md:p-12 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-brand-black transition-colors"
        >
          <X size={24} />
        </button>

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-brand-gold font-serif italic text-lg tracking-widest block">Accuracy First</span>
            <h2 className="text-4xl font-serif font-light tracking-tighter uppercase">Size Guide</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-4 text-[11px] uppercase tracking-widest font-black text-gray-400">Size</th>
                  <th className="py-4 text-[11px] uppercase tracking-widest font-black text-gray-400">Shoulder</th>
                  <th className="py-4 text-[11px] uppercase tracking-widest font-black text-gray-400">Chest</th>
                  <th className="py-4 text-[11px] uppercase tracking-widest font-black text-gray-400">Length</th>
                  <th className="py-4 text-[11px] uppercase tracking-widest font-black text-gray-400">Hips</th>
                </tr>
              </thead>
              <tbody className="text-sm font-light text-brand-black">
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-bold border-r border-gray-100 pr-4 italic font-serif">XS</td>
                  <td className="py-4 px-2">13.5"</td>
                  <td className="py-4 px-2">17"</td>
                  <td className="py-4 px-2">36"</td>
                  <td className="py-4 px-2">18.5"</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-bold border-r border-gray-100 pr-4 italic font-serif">S</td>
                  <td className="py-4 px-2">14.0"</td>
                  <td className="py-4 px-2">18"</td>
                  <td className="py-4 px-2">38"</td>
                  <td className="py-4 px-2">19.5"</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-bold border-r border-gray-100 pr-4 italic font-serif">M</td>
                  <td className="py-4 px-2">14.5"</td>
                  <td className="py-4 px-2">19"</td>
                  <td className="py-4 px-2">40"</td>
                  <td className="py-4 px-2">21.0"</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-bold border-r border-gray-100 pr-4 italic font-serif">L</td>
                  <td className="py-4 px-2">15.5"</td>
                  <td className="py-4 px-2">21"</td>
                  <td className="py-4 px-2">42"</td>
                  <td className="py-4 px-2">23.0"</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-bold border-r border-gray-100 pr-4 italic font-serif">XL</td>
                  <td className="py-4 px-2">16.5"</td>
                  <td className="py-4 px-2">23"</td>
                  <td className="py-4 px-2">44"</td>
                  <td className="py-4 px-2">25.0"</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-brand-beige p-6 space-y-3">
             <p className="text-[10px] uppercase font-black tracking-widest text-brand-gold">Measuring Tips</p>
             <p className="text-xs text-gray-500 italic leading-relaxed">
               All measurements are in inches. We recommend choosing a size that is at least 1-2 inches larger than your actual body measurements for a comfortable fit. For customized stitching, please contact us on WhatsApp.
             </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
