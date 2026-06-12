import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeader from '../components/SectionHeader'
import ContactForm from '../components/ContactForm'
import FAQ from '../components/FAQ'
import { company } from '../data/company'

const contactInfo = [
  { icon: Phone, label: 'Phone', value: company.contact.phone, href: `tel:${company.contact.phone.replace(/\s/g, '')}` },
  { icon: Phone, label: 'Alternate', value: company.contact.phoneAlt, href: `tel:${company.contact.phoneAlt.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: company.contact.email, href: `mailto:${company.contact.email}` },
  { icon: Mail, label: 'Sales', value: company.contact.emailSales, href: `mailto:${company.contact.emailSales}` },
]

export default function Contact() {
  const mapQuery = encodeURIComponent(company.address.full)
  const mapSrc = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <>
      <SEO title="Contact Us" description={`Contact ${company.name}. Visit us at ${company.address.city}, call ${company.contact.phone}, or send us an inquiry.`} path="/contact" />

      <PageHero
        label="Contact"
        title="Get in Touch"
        subtitle="We're here to answer your questions and discuss partnership opportunities."
        image="/images/vectors/distribution.svg"
      />

      <AnimatedSection className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="card-premium p-6 flex items-start gap-4 hover:border-brand-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center group-hover:bg-brand-600 transition-colors">
                  <item.icon className="text-brand-600 group-hover:text-white transition-colors" size={22} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</span>
                  <p className="font-semibold text-navy-900">{item.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card-premium p-8">
              <SectionHeader label="Message" title="Send Us a Message" align="left" />
              <ContactForm />
            </div>

            <div className="space-y-6">
              <div className="card-premium p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-500 shrink-0 mt-1" size={22} />
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">Office Address</h3>
                    <p className="text-slate-600 leading-relaxed">{company.address.full}</p>
                  </div>
                </div>
              </div>

              <div className="card-premium p-6">
                <div className="flex items-start gap-4">
                  <Clock className="text-brand-500 shrink-0 mt-1" size={22} />
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">Business Hours</h3>
                    <p className="text-slate-600">Monday – Saturday: 9:00 AM – 6:00 PM</p>
                    <p className="text-slate-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-card h-64 lg:h-auto lg:flex-1 min-h-[250px]">
                <iframe
                  title="Zynbiotic Lifecare Office Location"
                  src={mapSrc}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <FAQ items={company.faqs} />
    </>
  )
}
