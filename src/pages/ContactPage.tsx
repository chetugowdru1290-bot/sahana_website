import { useState } from 'react'
import { MessageCircle, Instagram, Mail, Flower2, Send, Key } from 'lucide-react'
import { openWhatsApp, WHATSAPP_NUMBER, WHATSAPP_DISPLAY, INSTAGRAM_URL, BUSINESS_EMAIL } from '../utils/whatsapp'

const WA_ENQUIRY = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! 🌸 I\'d like to enquire about your handmade bouquets and keychains. Please help me.')}`

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg =
      `🌸 *SAHANA FLOWERS — ENQUIRY*\n\n` +
      `Name   : ${form.name}\n` +
      `Email  : ${form.email || 'N/A'}\n` +
      `Subject: ${form.subject}\n\n` +
      `Message:\n${form.message}\n\nThank you!`
    openWhatsApp(msg)
    setSent(true)
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* ── Hero ─────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#F5DCE3] via-[#FFF9F3] to-[#EADCCB] py-16 text-center px-5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-md mx-auto mb-5">
          <MessageCircle size={26} className="text-[#D99BAE]" />
        </div>
        <p className="section-label mb-3">Get in Touch</p>
        <h1 className="section-heading text-4xl md:text-5xl mb-4">
          Let's Create Something<br />
          <em className="text-[#D99BAE] not-italic">Beautiful Together.</em>
        </h1>
        <p className="text-[#8A7570] max-w-md mx-auto text-sm leading-relaxed">
          Have a question, custom order request, or just want to say hello?
          We'd love to hear from you!
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ── Contact Info ──────────────────────── */}
          <div>
            <h2 className="font-serif text-2xl text-[#493A36] font-bold mb-7">Reach Us</h2>

            <div className="space-y-4 mb-10">

              {/* WhatsApp */}
              <div className="flex items-start gap-4 bg-white rounded-3xl p-5
                              shadow-[0_2px_16px_rgba(73,58,54,0.08)]
                              hover:shadow-[0_6px_24px_rgba(73,58,54,0.12)] transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#493A36] text-sm mb-0.5">WhatsApp</p>
                  <p className="text-xs text-[#8A7570] mb-2 leading-relaxed">
                    Chat directly for orders, custom bouquet requests and enquiries
                  </p>
                  <a
                    href={WA_ENQUIRY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#25D366] font-bold hover:underline"
                  >
                    +91 {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4 bg-white rounded-3xl p-5
                              shadow-[0_2px_16px_rgba(73,58,54,0.08)]
                              hover:shadow-[0_6px_24px_rgba(73,58,54,0.12)] transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888]
                                flex items-center justify-center flex-shrink-0">
                  <Instagram size={22} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#493A36] text-sm mb-0.5">Instagram</p>
                  <p className="text-xs text-[#8A7570] mb-2 leading-relaxed">
                    Follow us for new designs, behind-the-scenes and flower inspiration
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D99BAE] font-bold hover:underline"
                  >
                    @just_fluffora
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 bg-white rounded-3xl p-5
                              shadow-[0_2px_16px_rgba(73,58,54,0.08)]
                              hover:shadow-[0_6px_24px_rgba(73,58,54,0.12)] transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#F5DCE3] flex items-center justify-center flex-shrink-0">
                  <Mail size={22} className="text-[#D99BAE]" />
                </div>
                <div>
                  <p className="font-bold text-[#493A36] text-sm mb-0.5">Email</p>
                  <p className="text-xs text-[#8A7570] mb-2 leading-relaxed">
                    For detailed enquiries, collaborations and business queries
                  </p>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="text-xs text-[#D99BAE] font-bold hover:underline"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            {/* What we make */}
            <div className="bg-white rounded-3xl p-5 shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
              <p className="text-xs text-[#A8B5A0] font-bold uppercase tracking-widest mb-3">We make</p>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Flower2 size={16} className="text-[#D99BAE]" />
                  <span className="text-sm font-semibold text-[#493A36]">Handmade Bouquets</span>
                </div>
                <div className="flex items-center gap-2">
                  <Key size={16} className="text-[#A8B5A0]" />
                  <span className="text-sm font-semibold text-[#493A36]">Handmade Keychains</span>
                </div>
              </div>
            </div>

            <a
              href={WA_ENQUIRY}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green mt-6"
            >
              <MessageCircle size={16} />
              Chat With Us on WhatsApp
            </a>
          </div>

          {/* ── Enquiry Form ──────────────────────── */}
          <div className="bg-white rounded-3xl p-7 shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
            <h2 className="font-serif text-2xl text-[#493A36] font-bold mb-6">Send an Enquiry</h2>

            {sent ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🌸</div>
                <h3 className="font-serif text-xl text-[#493A36] font-bold mb-2">Message Sent!</h3>
                <p className="text-[#8A7570] text-sm leading-relaxed max-w-xs mx-auto">
                  Your enquiry has been sent to us on WhatsApp. We'll reply very soon!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                      Name <span className="text-[#D99BAE]">*</span>
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                      Email <span className="text-[#A8B5A0] font-normal text-xs">(optional)</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                    Subject <span className="text-[#D99BAE]">*</span>
                  </label>
                  <select
                    required
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className="input-field cursor-pointer"
                  >
                    <option value="">Select a topic</option>
                    <option value="Bouquet Enquiry">Bouquet Enquiry</option>
                    <option value="Keychain Enquiry">Keychain Enquiry</option>
                    <option value="Custom Order">Custom Order Request</option>
                    <option value="Order Status">Order Status</option>
                    <option value="Pricing">Pricing Information</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                    Message <span className="text-[#D99BAE]">*</span>
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell us what you need..."
                    rows={5}
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full py-3.5 justify-center">
                  <Send size={15} /> Send via WhatsApp
                </button>

                <p className="text-xs text-[#A8B5A0] text-center">
                  Your message will be sent directly to us on WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
