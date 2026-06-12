import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Shield, Award, Users, TrendingUp, CheckCircle, ArrowRight,
  Microscope, Factory, HeartPulse, Globe,
} from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import TestimonialSlider from '../components/TestimonialSlider'
import ContactForm from '../components/ContactForm'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { company } from '../data/company'
import { products } from '../data/products'
import { useState } from 'react'

const whyChooseUs = [
  { icon: Shield, title: 'Regulatory Compliance', description: 'Full adherence to CDSCO, WHO-GMP, and Schedule M standards across all operations.' },
  { icon: Award, title: 'Quality Assurance', description: 'Rigorous quality checks at every stage from sourcing to final delivery.' },
  { icon: Users, title: 'Expert Team', description: 'Experienced professionals in pharma marketing, distribution, and healthcare.' },
  { icon: TrendingUp, title: 'Growth Partner', description: 'Strategic support to help brands expand market reach and visibility.' },
]

const qualityPoints = [
  'WHO-GMP certified manufacturing partners',
  'Cold-chain logistics for temperature-sensitive products',
  'Batch-wise quality documentation and traceability',
  'Regular audits and compliance monitoring',
]

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <>
      <SEO path="/" />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-300/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-brand-200 text-sm font-medium mb-6">
                <HeartPulse size={16} />
                Pharmaceutical Marketing Excellence
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                {company.tagline}
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                {company.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary">
                  Explore Products <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <img
                src="/images/vectors/hero-pharma.svg"
                alt="Pharmaceutical healthcare illustration"
                className="w-full max-w-lg mx-auto drop-shadow-2xl"
              />
              <div className="absolute -bottom-4 left-0 right-0 grid grid-cols-2 gap-3 px-4">
                {company.stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="glass rounded-xl p-4 text-center backdrop-blur-xl">
                    <div className="text-2xl font-display font-bold text-brand-600">{stat.value}</div>
                    <div className="text-xs text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label="About Us"
                title={`Welcome to ${company.name}`}
                subtitle={company.shortDescription}
                align="left"
              />
              <p className="text-slate-600 leading-relaxed mb-6">{company.description}</p>
              <Link to="/about" className="btn-primary">
                Learn More <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="/images/vectors/lab-research.svg"
                alt="Laboratory research and development"
                className="w-full max-w-md mx-auto"
              />
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { icon: Microscope, label: 'R&D Focused' },
                  { icon: Factory, label: 'GMP Certified' },
                  { icon: Globe, label: 'Pan-India Reach' },
                  { icon: HeartPulse, label: 'Patient Centric' },
                ].map((item) => (
                  <div key={item.label} className="card-premium p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                      <item.icon className="text-brand-600" size={20} />
                    </div>
                    <span className="font-semibold text-navy-900 text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Us */}
      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Why Choose Us" title="Your Trusted Pharma Partner" subtitle="We combine industry expertise with unwavering commitment to quality and compliance." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card-premium p-6 group">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors">
                  <item.icon className="text-brand-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Product Catalog Banner */}
      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <img
              src="/images/products/catalog.jpeg"
              alt="Zynbiotic Lifecare product catalog"
              className="rounded-2xl shadow-premium w-full"
            />
            <div>
              <SectionHeader label="Portfolio" title="Our Pharmaceutical Range" subtitle="A comprehensive portfolio of tablets, capsules, and syrups across multiple therapeutic segments." align="left" />
              <Link to="/products" className="btn-primary">
                View All Products <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Featured Products */}
      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Products" title="Featured Products" subtitle="Discover our range of high-quality pharmaceutical formulations." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/products" className="btn-outline">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Quality Assurance */}
      <AnimatedSection className="section-padding bg-gradient-to-br from-brand-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                {company.certifications.slice(0, 4).map((cert) => (
                  <div key={cert.name} className="card-premium p-5">
                    <Award className="text-brand-500 mb-3" size={28} />
                    <h4 className="font-semibold text-sm text-navy-900 mb-1">{cert.name}</h4>
                    <p className="text-xs text-slate-500">{cert.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader label="Quality" title="Quality Assurance" subtitle="Our commitment to quality is embedded in every process." align="left" />
              <ul className="space-y-3">
                {qualityPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="text-brand-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-slate-600">{point}</span>
                  </li>
                ))}
              </ul>
              <Link to="/quality" className="btn-primary mt-6 inline-flex">
                Our Quality Standards <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection className="section-padding bg-navy-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {company.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-bold text-brand-400 mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="rounded-3xl bg-hero-gradient p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <h2 className="relative font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="relative text-slate-300 mb-8 max-w-xl mx-auto">
              Join hundreds of healthcare professionals who trust Zynbiotic Lifecare for quality pharmaceutical products and services.
            </p>
            <Link to="/contact" className="relative btn-primary bg-white text-brand-700 hover:bg-brand-50 shadow-none">
              Get Started Today <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <TestimonialSlider testimonials={company.testimonials} />

      {/* Contact Preview */}
      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Contact" title="Get in Touch" subtitle="Have questions? We'd love to hear from you." />
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card-premium p-8">
              <ContactForm variant="compact" />
            </div>
            <div className="space-y-6">
              <div className="card-premium p-6">
                <h3 className="font-display font-bold text-lg mb-4">Office Location</h3>
                <p className="text-slate-600">{company.address.full}</p>
              </div>
              <div className="card-premium p-6">
                <h3 className="font-display font-bold text-lg mb-4">Contact Details</h3>
                <p className="text-slate-600 mb-2">Phone: {company.contact.phone}</p>
                <p className="text-slate-600">Email: {company.contact.email}</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  )
}
