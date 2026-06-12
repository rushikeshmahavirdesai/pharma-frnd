import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'

export default function FAQ({ items, title = 'Frequently Asked Questions', subtitle }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <AnimatedSection className="section-padding bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <SectionHeader label="FAQ" title={title} subtitle={subtitle} />
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="card-premium overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
              >
                {item.question}
                <ChevronDown
                  size={20}
                  className={`shrink-0 ml-4 text-brand-600 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-slate-600 leading-relaxed">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
