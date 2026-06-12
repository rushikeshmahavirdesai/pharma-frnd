import { Helmet } from 'react-helmet-async'
import { company } from '../data/company'

export default function SEO({ title, description, path = '/' }) {
  const fullTitle = title ? `${title} | ${company.name}` : `${company.name} — ${company.tagline}`
  const desc = description || company.shortDescription
  const url = `https://zynbioticlifecare.com${path}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    alternateName: company.name,
    url,
    logo: `${url}favicon.svg`,
    description: company.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.line1,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.pincode,
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: company.contact.phone,
      email: company.contact.email,
      contactType: 'customer service',
    },
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content="pharmaceutical marketing, healthcare distribution, Zynbiotic Lifecare, Pune pharma company, medicine distribution India" />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={company.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  )
}
