import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowRight, CheckCircle } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import FAQ from '../components/FAQ'
import { company } from '../data/company'

const serviceFeatures = [
  'Dedicated account management',
  'Market analysis and strategy',
  'Medical representative training',
  'Digital marketing support',
  'Inventory management solutions',
  'Regulatory documentation assistance',
]

export default function Services() {
  return (
    <>
      <SEO title="Services" description="Comprehensive pharmaceutical marketing, distribution, and healthcare partnership services by Zynbiotic Lifecare." path="/services" />

      <PageHero
        label="Services"
        title="Our Services"
        subtitle="End-to-end pharmaceutical marketing and distribution solutions tailored to your needs."
        image="/images/vectors/distribution.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {company.services.map((service, i) => {
              const Icon = Icons[service.icon] || Icons.Star
              return (
                <div key={service.id} className="card-premium p-8 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label="Why Our Services"
                title="Comprehensive Support"
                subtitle="We provide more than just distribution — we're your strategic healthcare partner."
                align="left"
              />
              <ul className="space-y-3">
                {serviceFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="text-brand-500 shrink-0" size={20} />
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-premium p-8 bg-gradient-to-br from-brand-50 to-white">
              <h3 className="font-display font-bold text-2xl mb-4">Ready to Get Started?</h3>
              <p className="text-slate-600 mb-6">
                Contact our team to discuss how our services can support your pharmaceutical brand or healthcare institution.
              </p>
              <Link to="/contact" className="btn-primary">
                Request a Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <FAQ items={company.faqs} subtitle="Common questions about our services and partnerships." />
    </>
  )
}
