import { MessageCircle } from 'lucide-react'

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/YOURNUMBER?text=Hi%20Sahana%20Flowers!%20I%27d%20love%20to%20know%20more%20about%20your%20handmade%20bouquets%20and%20keychains%20%F0%9F%8C%B8"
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
