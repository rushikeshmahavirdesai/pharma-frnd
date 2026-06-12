import { MessageCircle } from 'lucide-react'
import { company } from '../data/company'

export default function WhatsAppButton() {
  const url = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    'Hello, I would like to inquire about your pharmaceutical products and services.'
  )}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20bd5a] transition-all hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline font-semibold text-sm">WhatsApp</span>
    </a>
  )
}
