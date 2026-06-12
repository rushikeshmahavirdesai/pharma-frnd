import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'
import { getProductImage } from '../utils/productImages'

export default function ProductCard({ product, onView }) {
  const image = getProductImage(product)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="card-premium group overflow-hidden"
    >
      <div className="relative h-48 bg-gradient-to-br from-brand-50 to-cyan-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'url(/images/vectors/pattern-dots.svg)' }} />
        <img
          src={image}
          alt={product.name}
          className={`relative z-10 group-hover:scale-105 transition-transform duration-500 drop-shadow-md ${
            image.includes('/products/')
              ? 'w-full h-full object-cover'
              : 'w-28 h-28 object-contain'
          }`}
        />
        {product.featured && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold z-20">
            Featured
          </span>
        )}
        <button
          onClick={() => onView(product)}
          className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 text-brand-600 opacity-0 group-hover:opacity-100 transition-all z-20 hover:bg-white shadow-lg"
          aria-label={`View ${product.name}`}
        >
          <Eye size={18} />
        </button>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-brand-600 uppercase tracking-wider">{product.therapeutic}</span>
        <h3 className="font-display font-bold text-lg text-navy-900 mt-1 mb-2">{product.name}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{product.packSize}</span>
          <button
            onClick={() => onView(product)}
            className="text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.article>
  )
}
