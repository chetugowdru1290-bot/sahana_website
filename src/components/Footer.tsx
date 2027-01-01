import { Link } from 'react-router-dom'
import { Flower2, Instagram, MessageCircle, Heart, Key } from 'lucide-react'
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY, INSTAGRAM_URL, BUSINESS_EMAIL } from '../utils/whatsapp'

const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! 🌸 I\'d like to enquire about your handmade bouquets and keychains.')}`

const quickLinks = [
  { label: 'Home',           to: '/' },
  { label: 'Shop All',       to: '/shop' },
  { label: 'Bouquets 🌸',    to: '/shop?category=Handmade+Bouquets' },
  { label: 'Keychains 🔑',   to: '/shop?category=Handmade+Keychains' },
  { label: 'Custom Bouquet', to: '/custom-bouquet' },
  { label: 'Gallery',        to: '/gallery' },
]

const supportLinks = [
  { label: 'About Us',      to: '/about' },
  { label: 'Contact Us',    to: '/contact' },
  { label: 'FAQ',           to: '/faq' },
  { label: 'Ordering Info', to: '/contact' },
  { label: 'Delivery Info', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#493A36] text-[#EADCCB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* ── Brand ─────────────────────────── */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-full bg-[#D99BAE]/25 flex items-center justify-center
                              group-hover:bg-[#D99BAE]/40 transition-colors">
                <Flower2 size={17} className="text-[#D99BAE]" />
              </div>
              <div className="leading-none">
                <span className="font-serif font-bold text-[#F5DCE3] text-[18px] block leading-tight">Sahana</span>
                <span className="text-[9px] tracking-[0.22em] text-[#A8B5A0] uppercase font-semibold">Flowers</span>
              </div>
            </Link>

            <p className="text-sm text-[#EADCCB]/70 leading-relaxed mb-5 max-w-[220px]">
              Handcrafted with Love, Made to Last.<br />
              Every piece is a little work of art.
            </p>

            <div className="flex flex-col gap-1.5 mb-5">
              <div className="flex items-center gap-2 text-xs text-[#EADCCB]/60">
                <Flower2 size={11} className="text-[#D99BAE]" />
                Handmade Bouquets — 15 designs
              </div>
              <div className="flex items-center gap-2 text-xs text-[#EADCCB]/60">
                <Key size={11} className="text-[#A8B5A0]" />
                Handmade Keychains — 15 designs
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-2.5">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
                className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1db955] flex items-center justify-center
                           transition-colors shadow-sm"
              >
                <MessageCircle size={15} className="text-white" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram – @just_fluffora"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: 'linear-gradient(135deg,#f09433,#e6683c,#bc1888)' }}
              >
                <Instagram size={15} className="text-white" />
              </a>
            </div>
          </div>

          {/* ── Quick Links ────────────────────── */}
          <div>
            <h3 className="font-serif text-[#F5DCE3] font-bold text-base mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-[#EADCCB]/65 hover:text-[#D99BAE] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Support ────────────────────────── */}
          <div>
            <h3 className="font-serif text-[#F5DCE3] font-bold text-base mb-5">Support</h3>
            <ul className="space-y-2.5">
              {supportLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-[#EADCCB]/65 hover:text-[#D99BAE] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ────────────────────────── */}
          <div>
            <h3 className="font-serif text-[#F5DCE3] font-bold text-base mb-5">Get in Touch</h3>
            <div className="space-y-3 text-sm text-[#EADCCB]/65 mb-6">
              <p>
                📱 WhatsApp<br />
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                   className="text-[#D99BAE] font-semibold hover:underline">
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                📧 Email<br />
                <a href={`mailto:${BUSINESS_EMAIL}`}
                   className="text-[#D99BAE] font-semibold hover:underline">
                  {BUSINESS_EMAIL}
                </a>
              </p>
              <p>
                📸 Instagram<br />
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                   className="text-[#D99BAE] font-semibold hover:underline">
                  @just_fluffora
                </a>
              </p>
            </div>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1db955]
                         text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              <MessageCircle size={13} />
              Chat With Us
            </a>
          </div>
        </div>

        {/* ── Bottom bar ─────────────────────── */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3
                        text-xs text-[#EADCCB]/45">
          <p>© 2026 Sahana Flowers. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Handcrafted with
            <Heart size={11} className="text-[#D99BAE] fill-current mx-0.5" />
            by Sahana Flowers
          </p>
        </div>
      </div>
    </footer>
  )
}
