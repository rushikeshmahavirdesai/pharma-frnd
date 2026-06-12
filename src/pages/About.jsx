import { Link } from 'react-router-dom'
import { Target, Eye, Award, ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import { company } from '../data/company'

export default function About() {
  return (
    <>
      <SEO title="About Us" description={`Learn about ${company.name} — our mission, vision, leadership, and journey in pharmaceutical marketing.`} path="/about" />

      <PageHero
        label="About Us"
        title="Our Story"
        subtitle={company.shortDescription}
        image="/images/vectors/lab-research.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader label="Overview" title="Company Overview" align="left" />
              <p className="text-slate-600 leading-relaxed mb-4">{company.description}</p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Incorporated on {company.incorporated}, {company.legalName} (CIN: {company.cin}) is registered with the Registrar of Companies, Pune. Our registered office is located in Wagholi, Pune, strategically positioned to serve the growing healthcare market in Maharashtra and beyond.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-brand-50">
                  <span className="text-xs text-brand-600 font-semibold uppercase">Incorporated</span>
                  <p className="font-display font-bold text-navy-900">{company.incorporated}</p>
                </div>
                <div className="p-4 rounded-xl bg-brand-50">
                  <span className="text-xs text-brand-600 font-semibold uppercase">Status</span>
                  <p className="font-display font-bold text-navy-900">{company.status}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/vectors/hero-pharma.svg"
                alt="Zynbiotic Lifecare pharmaceutical excellence"
                className="w-full max-w-md mx-auto mb-6"
              />
              <div className="grid grid-cols-2 gap-4">
                {company.values.slice(0, 4).map((value) => (
                  <div key={value.title} className="card-premium p-5">
                    <h4 className="font-display font-bold text-navy-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-slate-500">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="card-premium p-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mb-6">
              <Target className="text-brand-600" size={28} />
            </div>
            <h2 className="font-display font-bold text-2xl mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">{company.mission}</p>
          </div>
          <div className="card-premium p-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mb-6">
              <Eye className="text-brand-600" size={28} />
            </div>
            <h2 className="font-display font-bold text-2xl mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">{company.vision}</p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Values" title="Core Values" subtitle="The principles that guide everything we do." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.values.map((value) => (
              <div key={value.title} className="card-premium p-6 border-l-4 border-brand-500">
                <h3 className="font-display font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-slate-500">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Leadership" title="Our Leadership Team" subtitle="Meet the visionaries driving Zynbiotic Lifecare forward." />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {company.leadership.map((leader) => (
              <div key={leader.name} className="card-premium p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-display font-bold text-2xl">
                    {leader.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl">{leader.name}</h3>
                <p className="text-brand-600 font-medium mb-3">{leader.role}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{leader.bio}</p>
                <p className="text-xs text-slate-400 mt-3">Since {leader.since}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="Journey" title="Our Timeline" subtitle="Key milestones in our growth story." />
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-200 md:-translate-x-px" />
            {company.timeline.map((event, i) => (
              <div key={i} className={`relative flex items-center gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                  <div className="card-premium p-5 inline-block">
                    <span className="text-brand-600 font-bold text-sm">{event.year}</span>
                    <h4 className="font-display font-bold text-lg">{event.title}</h4>
                    <p className="text-sm text-slate-500">{event.description}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-brand-500 border-4 border-white shadow md:-translate-x-1.5" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Certifications" title="Industry Certifications" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.certifications.map((cert) => (
              <div key={cert.name} className="card-premium p-6 flex gap-4">
                <Award className="text-brand-500 shrink-0" size={28} />
                <div>
                  <h4 className="font-semibold text-navy-900 mb-1">{cert.name}</h4>
                  <p className="text-sm text-slate-500">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-4">Partner With Industry Experts</h2>
          <p className="section-subtitle mx-auto mb-8">Discover how our pharmaceutical marketing expertise can accelerate your brand growth.</p>
          <Link to="/contact" className="btn-primary">
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </AnimatedSection>
    </>
  )
}
