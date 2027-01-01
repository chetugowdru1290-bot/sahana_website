import { useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WHATSAPP_NUMBER } from '../utils/whatsapp'

const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! 🌸 I have a question about your products.')}`

const faqs = [
  {
    q: 'Are all products handmade?',
    a: 'Yes — every single bouquet and keychain at Sahana Flowers is 100% handcrafted. Our bouquets are made from premium satin fabric, yarn, paper and ribbon. Our keychains are made from crochet cotton, velvet, resin, beads and more. No factory-made products, ever.',
  },
  {
    q: 'What products do you sell?',
    a: 'We specialize in two categories: (1) Handmade Bouquets — 15 designs including satin roses, tulips, bridal arrangements, anniversary and birthday bouquets, and customized name bouquets. (2) Handmade Keychains — 15 designs including crochet flowers, velvet roses, resin pressed flowers, name initials, pom-poms, and more.',
  },
  {
    q: 'Can I customize my bouquet or keychain?',
    a: `Absolutely! Customization is our specialty. For bouquets, use our Custom Bouquet Builder to choose flower type, color, size, wrapping, ribbon, greeting card and accessories. For keychains and other personalized items, simply send us your requirements on WhatsApp and we'll create something unique just for you.`,
  },
  {
    q: 'How can I place an order?',
    a: 'Two easy ways: (1) Browse our Shop, add products to cart, fill in your details at Checkout — your order is sent directly to us on WhatsApp. (2) For custom orders, use our Custom Bouquet Builder or message us directly on WhatsApp with your requirements.',
  },
  {
    q: 'How long does it take to make a bouquet?',
    a: 'Standard bouquets usually take 2–4 working days. Custom, personalized or large bouquets may take 4–7 days depending on complexity. Keychains typically take 1–3 days. We will confirm the exact timeline when you place your order on WhatsApp.',
  },
  {
    q: 'Are these flowers suitable for gifting?',
    a: 'Our handmade creations are perfect gifts! They last forever without wilting, they are hypoallergenic, they never need watering, and they make beautiful keepsake gifts. Perfect for birthdays, anniversaries, weddings, Valentine\'s Day, Mother\'s Day, friendships and any occasion.',
  },
  {
    q: 'How can I contact Sahana Flowers?',
    a: 'The easiest way is WhatsApp — just click any "Chat on WhatsApp" button on the website. You can also fill in our Contact Form and we will respond via WhatsApp. We are also on Instagram.',
  },
  {
    q: 'How can I check delivery availability to my area?',
    a: 'Please send us your city and PIN code on WhatsApp and we will confirm delivery availability and estimated delivery charges for your location. Delivery timelines and charges are always confirmed before your order is finalized.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* ── Hero ─────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#F5DCE3] via-[#FFF9F3] to-[#EADCCB] py-16 text-center px-5">
        <div className="text-4xl mb-5">❓</div>
        <p className="section-label mb-3">Help Centre</p>
        <h1 className="section-heading text-4xl md:text-5xl mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-[#8A7570] max-w-md mx-auto text-sm leading-relaxed">
          Everything you need to know about Sahana Flowers,
          our handmade bouquets and keychains.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">

        {/* ── Accordion ─────────────────────────── */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`bg-white rounded-2xl overflow-hidden transition-all duration-300
                            ${isOpen
                              ? 'shadow-[0_6px_24px_rgba(73,58,54,0.12)]'
                              : 'shadow-[0_2px_12px_rgba(73,58,54,0.07)] hover:shadow-[0_4px_18px_rgba(73,58,54,0.11)]'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className={`font-semibold text-sm md:text-base transition-colors ${
                    isOpen ? 'text-[#D99BAE]' : 'text-[#493A36]'
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0
                                   transition-colors ${isOpen ? 'bg-[#D99BAE]' : 'bg-[#F5DCE3]'}`}>
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : 'text-[#D99BAE]'}`}
                    />
                  </div>
                </button>

                <div className={`accordion-body ${isOpen ? 'open' : ''}`}>
                  <div className="accordion-inner">
                    <div className="px-6 pb-5">
                      <div className="border-t border-[#F5EEE8] pt-4">
                        <p className="text-[#8A7570] text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Still have questions ──────────────── */}
        <div className="mt-12 bg-white rounded-3xl p-8 text-center shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
          <div className="text-3xl mb-4">🌸</div>
          <h3 className="font-serif text-xl text-[#493A36] font-bold mb-2">Still have questions?</h3>
          <p className="text-[#8A7570] text-sm mb-6 max-w-xs mx-auto leading-relaxed">
            We're always happy to help! Reach out to us directly on WhatsApp and we'll reply quickly.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green text-sm"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn-secondary text-sm">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
