import { MessageCircle } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../utils/whatsapp'

const msg = encodeURIComponent(
  'Hi Sahana Flowers! 🌸 I\'d love to know more about your handmade bouquets and keychains. Please help me.',
)

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float group"
      aria-label="Chat on WhatsApp"
    >
      <div className="wa-btn">
        <MessageCircle size={26} className="text-white" />
      </div>
      <span className="wa-tooltip">Chat with us! 🌸</span>
    </a>
  )
}
