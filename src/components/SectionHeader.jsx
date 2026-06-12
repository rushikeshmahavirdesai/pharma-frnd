import { motion } from 'framer-motion'

export default function SectionHeader({ label, title, subtitle, align = 'center', light = false }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <div className={`max-w-3xl mb-12 md:mb-16 ${alignClass}`}>
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`inline-block text-sm font-semibold tracking-widest uppercase mb-3 ${
            light ? 'text-brand-300' : 'text-brand-600'
          }`}
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`section-title mb-4 ${light ? 'text-white' : ''}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`section-subtitle ${align === 'left' ? '' : 'mx-auto'} ${light ? 'text-slate-300' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
