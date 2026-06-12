import { Link } from 'react-router-dom'
import { Shield, FlaskConical, FileCheck, Microscope, ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import { company } from '../data/company'

const qualityPolicy = [
  'Commitment to manufacturing excellence through certified partners',
  'Continuous improvement in quality management systems',
  'Employee training on GMP and regulatory requirements',
  'Customer-focused approach to product quality and service',
  'Transparent documentation and batch traceability',
]

const complianceSteps = [
  { step: '01', title: 'Vendor Qualification', description: 'Thorough assessment of manufacturing partners for GMP compliance and quality standards.' },
  { step: '02', title: 'Product Evaluation', description: 'Rigorous testing and documentation review before adding products to our portfolio.' },
  { step: '03', title: 'Storage & Handling', description: 'Temperature-controlled warehousing with proper segregation and inventory management.' },
  { step: '04', title: 'Distribution Audit', description: 'Regular monitoring of distribution channels to ensure product integrity.' },
  { step: '05', title: 'Post-Market Surveillance', description: 'Ongoing monitoring of product performance and adverse event reporting.' },
]

const rdFocus = [
  'Collaboration with research institutions',
  'New formulation development support',
  'Bioequivalence study facilitation',
  'Clinical trial coordination',
  'Intellectual property guidance',
]

export default function Quality() {
  return (
    <>
      <SEO title="Quality & Certifications" description="Learn about Zynbiotic Lifecare's quality policy, certifications, manufacturing standards, and compliance processes." path="/quality" />

      <PageHero
        label="Quality"
        title="Quality & Certifications"
        subtitle="Uncompromising quality standards at every step of the pharmaceutical value chain."
        image="/images/vectors/lab-research.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader label="Policy" title="Quality Policy" align="left" />
              <p className="text-slate-600 leading-relaxed mb-6">
                At Zynbiotic Lifecare, quality is not just a department — it is a culture embedded in every aspect of our operations. We are committed to delivering pharmaceutical products that meet the highest international standards.
              </p>
              <ul className="space-y-3">
                {qualityPolicy.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Shield className="text-brand-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {company.certifications.map((cert) => (
                <div key={cert.name} className="card-premium p-5">
                  <FileCheck className="text-brand-500 mb-3" size={24} />
                  <h4 className="font-semibold text-sm text-navy-900 mb-1">{cert.name}</h4>
                  <p className="text-xs text-slate-500">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Standards" title="Manufacturing Standards" subtitle="Our partners adhere to the most stringent global manufacturing standards." />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: FlaskConical, title: 'WHO-GMP', desc: 'World Health Organization Good Manufacturing Practices for all production facilities.' },
              { icon: Shield, title: 'Schedule M', desc: 'Compliance with Indian Schedule M requirements for pharmaceutical manufacturing.' },
              { icon: Microscope, title: 'ISO 9001:2015', desc: 'International quality management system certification for consistent excellence.' },
            ].map((item) => (
              <div key={item.title} className="card-premium p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-brand-600" size={32} />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="max-w-4xl mx-auto">
          <SectionHeader label="Process" title="Compliance Process" subtitle="A systematic approach to ensuring regulatory compliance." />
          <div className="space-y-4">
            {complianceSteps.map((item) => (
              <div key={item.step} className="card-premium p-6 flex gap-6 items-start">
                <span className="text-3xl font-display font-bold text-brand-200 shrink-0">{item.step}</span>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-gradient-to-br from-brand-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader label="R&D" title="Research & Development" subtitle="Supporting innovation in pharmaceutical healthcare." align="left" />
              <ul className="space-y-3">
                {rdFocus.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Microscope className="text-brand-500 shrink-0" size={18} />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-hero-gradient p-10 text-center">
              <h3 className="font-display font-bold text-2xl text-white mb-4">Quality You Can Trust</h3>
              <p className="text-slate-300 mb-6">Partner with a company that puts quality and compliance at the forefront.</p>
              <Link to="/contact" className="btn-primary bg-white text-brand-700 hover:bg-brand-50">
                Contact Us <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}
