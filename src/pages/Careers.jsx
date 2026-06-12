import { useState } from 'react'
import { MapPin, Briefcase, Building2, Send, CheckCircle } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import { company } from '../data/company'

export default function Careers() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', position: '', experience: '', message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', phone: '', position: '', experience: '', message: '' })
  }

  return (
    <>
      <SEO title="Careers" description="Join Zynbiotic Lifecare. Explore current openings and build your career in pharmaceutical marketing and healthcare." path="/careers" />

      <PageHero
        label="Careers"
        title="Join Our Team"
        subtitle="Build a rewarding career in pharmaceutical marketing with a growing, dynamic team."
        image="/images/vectors/hero-pharma.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Openings" title="Current Openings" subtitle="Explore opportunities to grow with Zynbiotic Lifecare." />
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {company.openings.map((job) => (
              <div key={job.title} className="card-premium p-6 group hover:border-brand-200">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display font-bold text-lg group-hover:text-brand-600 transition-colors">{job.title}</h3>
                  <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold">{job.type}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><MapPin size={16} /> {job.location}</span>
                  <span className="flex items-center gap-1.5"><Building2 size={16} /> {job.department}</span>
                  <span className="flex items-center gap-1.5"><Briefcase size={16} /> {job.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader label="Benefits" title="Employee Benefits" align="left" />
            <ul className="space-y-3">
              {company.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 p-3 rounded-xl bg-white">
                  <CheckCircle className="text-brand-500 shrink-0" size={20} />
                  <span className="text-slate-600">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader label="Culture" title="Company Culture" align="left" />
            <div className="card-premium p-8">
              <p className="text-slate-600 leading-relaxed mb-4">
                At Zynbiotic Lifecare, we foster a culture of innovation, integrity, and collaboration. Our team is passionate about making a difference in healthcare and believes in empowering every member to grow professionally.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We value diversity, encourage continuous learning, and celebrate achievements together. Join us in our mission to advance healthcare across India.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="max-w-2xl mx-auto">
          <SectionHeader label="Apply" title="Application Form" subtitle="Submit your application and we'll be in touch." />
          <div className="card-premium p-8">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="text-brand-500 mx-auto mb-4" size={48} />
                <h3 className="font-display font-bold text-xl mb-2">Application Submitted!</h3>
                <p className="text-slate-600">Thank you for your interest. Our HR team will review your application.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
                  <input type="email" placeholder="Email *" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
                  <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
                  <input type="text" placeholder="Position Applied For *" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
                </div>
                <input type="text" placeholder="Years of Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
                <textarea placeholder="Cover Letter / Additional Information" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none resize-none" />
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send size={18} /> Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}
