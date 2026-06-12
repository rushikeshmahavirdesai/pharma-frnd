import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import ContactForm from './ContactForm'
import { getProductImage } from '../utils/productImages'

export default function ProductModal({ product, onClose }) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-premium max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-52 bg-gradient-to-br from-brand-50 to-cyan-100 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url(/images/vectors/pattern-dots.svg)' }} />
              <img
                src={getProductImage(product)}
                alt={product.name}
                className="relative z-10 w-36 h-36 object-contain drop-shadow-lg"
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-slate-600 transition-colors z-20"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <span className="text-sm font-semibold text-brand-600 uppercase tracking-wider">{product.therapeutic}</span>
              <h2 className="font-display font-bold text-2xl text-navy-900 mt-1 mb-4">{product.name}</h2>
              <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-slate-50">
                  <span className="text-xs text-slate-500 block mb-1">Composition</span>
                  <span className="font-semibold text-navy-900 text-sm">{product.composition}</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50">
                  <span className="text-xs text-slate-500 block mb-1">Pack Size</span>
                  <span className="font-semibold text-navy-900 text-sm">{product.packSize}</span>
                </div>
              </div>

              <h3 className="font-display font-bold text-lg text-navy-900 mb-4">Product Inquiry</h3>
              <ContactForm variant="compact" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
