import { motion } from 'framer-motion'

export default function PageHero({ label, title, subtitle, image }) {
  return (
    <section className="relative pt-32 pb-16 bg-hero-gradient overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'url(/images/vectors/pattern-dots.svg)' }}
      />
      <div className="absolute top-10 right-0 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-300/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid items-center gap-8 ${image ? 'lg:grid-cols-2' : ''}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={image ? 'text-left' : 'text-center'}
          >
            <span className="text-brand-300 text-sm font-semibold tracking-widest uppercase">{label}</span>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">{title}</h1>
            <p className={`text-slate-300 text-lg ${image ? 'max-w-xl' : 'max-w-2xl mx-auto'}`}>{subtitle}</p>
          </motion.div>

          {image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <img src={image} alt="" className="w-full max-w-md drop-shadow-2xl" aria-hidden="true" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
