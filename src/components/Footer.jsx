import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram, Twitter } from 'lucide-react'
import { company } from '../data/company'

const footerLinks = {
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/careers', label: 'Careers' },
    { to: '/quality', label: 'Quality & Certifications' },
    { to: '/contact', label: 'Contact' },
  ],
  Services: [
    { to: '/services', label: 'Pharma Marketing' },
    { to: '/services', label: 'Distribution' },
    { to: '/services', label: 'Healthcare Partnerships' },
    { to: '/services', label: 'Regulatory Support' },
  ],
  Products: [
    { to: '/products', label: 'All Products' },
    { to: '/products?category=tablets', label: 'Tablets' },
    { to: '/products?category=capsules', label: 'Capsules' },
    { to: '/products?category=syrups', label: 'Syrups' },
  ],
}

const socialIcons = [
  { href: company.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: company.social.facebook, icon: Facebook, label: 'Facebook' },
  { href: company.social.instagram, icon: Instagram, label: 'Instagram' },
  { href: company.social.twitter, icon: Twitter, label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="max-w-7xl mx-auto section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src="/images/brand/logo.jpeg" alt={company.name} className="w-10 h-10 rounded-xl object-cover" />
              <span className="font-display font-bold text-xl text-white">{company.name}</span>
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed max-w-sm">{company.shortDescription}</p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${company.contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                <Phone size={16} className="text-brand-500 shrink-0" />
                {company.contact.phone}
              </a>
              <a href={`mailto:${company.contact.email}`} className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                <Mail size={16} className="text-brand-500 shrink-0" />
                {company.contact.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-500 shrink-0 mt-0.5" />
                {company.address.full}
              </p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm hover:text-brand-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {company.legalName}. All rights reserved. CIN: {company.cin}
          </p>
          <div className="flex items-center gap-3">
            {socialIcons.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg bg-white/5 hover:bg-brand-600/20 hover:text-brand-400 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
