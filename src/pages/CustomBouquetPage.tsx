import { useState } from 'react'
import { Sparkles, MessageCircle, Flower2, CheckCircle2 } from 'lucide-react'
import { openWhatsApp, buildCustomBouquetMessage } from '../utils/whatsapp'
import { CustomBouquet } from '../types'

const flowerTypes  = ['Roses', 'Tulips', 'Sunflowers', 'Daisies', 'Mixed Flowers', 'Other Handmade Flowers']
const flowerColors = ['Pink', 'Red', 'White', 'Purple', 'Yellow', 'Blue', 'Peach', 'Mixed Colors']
const sizes = [
  { key: 'Small',   desc: 'Sweet mini gift',      price: '₹299 – ₹499' },
  { key: 'Medium',  desc: 'Classic bouquet',       price: '₹499 – ₹799' },
  { key: 'Large',   desc: 'Statement piece',       price: '₹799 – ₹1,199' },
  { key: 'Premium', desc: 'Luxury arrangement',    price: '₹1,199+' },
]
const wrappings = ['Korean Wrapping', 'Transparent Wrapping', 'Matte Wrapping', 'Luxury Gift Wrapping']
const ribbons   = ['Satin Ribbon', 'Bow Ribbon', 'Pearl Ribbon', 'Custom Ribbon']

const colorDots: Record<string, string> = {
  Pink: '#F5A0C0', Red: '#E05252', White: '#F0F0F0', Purple: '#9B72CF',
  Yellow: '#F5D35E', Blue: '#6EB5FF', Peach: '#FFAA80',
  'Mixed Colors': 'linear-gradient(135deg,#F5A0C0,#FFD700,#6EB5FF)',
}

function StepCard({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-7 shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-full bg-[#D99BAE] text-white flex items-center justify-center
                        font-serif font-bold text-lg flex-shrink-0 shadow-[0_2px_8px_rgba(217,155,174,0.4)]">
          {number}
        </div>
        <h2 className="font-serif text-lg text-[#493A36] font-bold">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Chips({
  options, value, onChange,
}: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(value === opt ? '' : opt)}
          className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
            value === opt
              ? 'border-[#D99BAE] bg-[#D99BAE] text-white shadow-md'
              : 'border-[#E8D5C4] text-[#493A36] hover:border-[#D99BAE] hover:bg-[#FFF0F5]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export default function CustomBouquetPage() {
  const [bouquet, setBouquet] = useState<CustomBouquet>({
    flowerType: '', flowerColor: '', size: '',
    wrapping: '', ribbon: '',
    greetingCard: false, personalizedMessage: '',
    decorativeAccessories: false, specialInstructions: '',
  })
  const [name, setName]       = useState('')
  const [phone, setPhone]     = useState('')
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof CustomBouquet, value: string | boolean) =>
    setBouquet(prev => ({ ...prev, [key]: value }))

  const completedSteps = [
    bouquet.flowerType, bouquet.flowerColor, bouquet.size,
    bouquet.wrapping, bouquet.ribbon,
  ].filter(Boolean).length

  const handleSend = () => {
    if (!name.trim() || !phone.trim()) {
      alert('Please enter your name and WhatsApp number before sending.')
      return
    }
    if (completedSteps < 3) {
      alert('Please choose at least flower type, color and size.')
      return
    }
    openWhatsApp(buildCustomBouquetMessage(bouquet, name, phone))
    setSubmitted(true)
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* ── Hero ─────────────────────────────────── */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=1600&q=80"
            alt="Custom bouquet"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#493A36]/75" />
        </div>
        <div className="relative z-10 text-center px-5 max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full
                          bg-[#D99BAE]/30 backdrop-blur-sm mb-5">
            <Flower2 size={28} className="text-[#D99BAE]" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-bold mb-4">
            Create Your<br />
            <em className="text-[#D99BAE] not-italic">Dream Bouquet</em>
          </h1>
          <p className="text-white/75 text-base leading-relaxed">
            Tell us exactly what you envision — we'll handcraft it with love.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Builder Steps ─────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            <StepCard number={1} title="Choose Your Flowers">
              <Chips options={flowerTypes} value={bouquet.flowerType} onChange={v => set('flowerType', v)} />
            </StepCard>

            <StepCard number={2} title="Pick Your Color">
              <div className="flex flex-wrap gap-2.5">
                {flowerColors.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => set('flowerColor', bouquet.flowerColor === c ? '' : c)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
                                border-2 transition-all duration-200 ${
                      bouquet.flowerColor === c
                        ? 'border-[#D99BAE] bg-[#D99BAE] text-white shadow-md'
                        : 'border-[#E8D5C4] text-[#493A36] hover:border-[#D99BAE] hover:bg-[#FFF0F5]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/10 flex-shrink-0"
                      style={{ background: colorDots[c] ?? '#D99BAE' }}
                    />
                    {c}
                  </button>
                ))}
              </div>
            </StepCard>

            <StepCard number={3} title="Choose Size">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {sizes.map(s => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => set('size', bouquet.size === s.key ? '' : s.key)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                      bouquet.size === s.key
                        ? 'border-[#D99BAE] bg-[#FFF0F5] shadow-md'
                        : 'border-[#E8D5C4] hover:border-[#D99BAE]'
                    }`}
                  >
                    <p className="font-bold text-[#493A36] text-sm">{s.key}</p>
                    <p className="text-xs text-[#A8B5A0] mt-1 leading-tight">{s.desc}</p>
                    <p className="text-xs text-[#D99BAE] font-bold mt-1.5">{s.price}</p>
                  </button>
                ))}
              </div>
            </StepCard>

            <StepCard number={4} title="Wrapping Style">
              <Chips options={wrappings} value={bouquet.wrapping} onChange={v => set('wrapping', v)} />
            </StepCard>

            <StepCard number={5} title="Ribbon Style">
              <Chips options={ribbons} value={bouquet.ribbon} onChange={v => set('ribbon', v)} />
            </StepCard>

            <StepCard number={6} title="Extra Touches">
              <div className="space-y-5">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={bouquet.greetingCard}
                    onChange={e => set('greetingCard', e.target.checked)}
                    className="mt-0.5 w-5 h-5 accent-[#D99BAE] rounded flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-[#493A36] text-sm group-hover:text-[#D99BAE] transition-colors">
                      Add Greeting Card 💌
                    </p>
                    <p className="text-xs text-[#A8B5A0] mt-0.5">Include a beautiful handwritten card</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={bouquet.decorativeAccessories}
                    onChange={e => set('decorativeAccessories', e.target.checked)}
                    className="mt-0.5 w-5 h-5 accent-[#D99BAE] rounded flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-[#493A36] text-sm group-hover:text-[#D99BAE] transition-colors">
                      Decorative Accessories ✨
                    </p>
                    <p className="text-xs text-[#A8B5A0] mt-0.5">Pearl pins, butterflies, stars and more</p>
                  </div>
                </label>

                {bouquet.greetingCard && (
                  <div>
                    <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                      Personalized Message for Card
                    </label>
                    <input
                      type="text"
                      value={bouquet.personalizedMessage}
                      onChange={e => set('personalizedMessage', e.target.value)}
                      placeholder="e.g. With love, always – Mom 💕"
                      className="input-field"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                    Special Instructions
                  </label>
                  <textarea
                    value={bouquet.specialInstructions}
                    onChange={e => set('specialInstructions', e.target.value)}
                    placeholder="Any specific design requests, color combinations, theme ideas, occasion details..."
                    rows={4}
                    className="input-field resize-none"
                  />
                </div>
              </div>
            </StepCard>

            <StepCard number={7} title="Your Contact Details">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                    Your Name <span className="text-[#D99BAE]">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
                    WhatsApp Number <span className="text-[#D99BAE]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="input-field"
                  />
                </div>
              </div>
            </StepCard>
          </div>

          {/* ── Live Order Summary ─────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(73,58,54,0.12)] border border-[#F5EEE8]">

                <div className="flex items-center gap-2 mb-5">
                  <Sparkles size={17} className="text-[#D99BAE]" />
                  <h3 className="font-serif text-lg text-[#493A36] font-bold">Your Custom Order</h3>
                </div>

                {/* Progress bar */}
                <div className="mb-5">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A8B5A0] font-medium">Progress</span>
                    <span className="text-[#D99BAE] font-bold">{completedSteps}/5</span>
                  </div>
                  <div className="w-full bg-[#F5EEE8] rounded-full h-2">
                    <div
                      className="bg-[#D99BAE] h-2 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${(completedSteps / 5) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Selections */}
                <div className="space-y-2.5 text-sm mb-5 min-h-[100px]">
                  {[
                    { label: 'Flowers',     value: bouquet.flowerType },
                    { label: 'Color',       value: bouquet.flowerColor },
                    { label: 'Size',        value: bouquet.size },
                    { label: 'Wrapping',    value: bouquet.wrapping },
                    { label: 'Ribbon',      value: bouquet.ribbon },
                    { label: 'Greeting Card', value: bouquet.greetingCard ? '✓ Yes' : '' },
                    { label: 'Accessories', value: bouquet.decorativeAccessories ? '✓ Yes' : '' },
                  ].map(row => row.value && (
                    <div key={row.label} className="flex justify-between gap-2">
                      <span className="text-[#A8B5A0]">{row.label}</span>
                      <span className="text-[#493A36] font-semibold text-right max-w-[55%] leading-tight">
                        {row.value}
                      </span>
                    </div>
                  ))}

                  {completedSteps === 0 && (
                    <p className="text-[#C4AFA8] text-xs italic text-center pt-4">
                      Start selecting options above to see your summary here 🌸
                    </p>
                  )}
                </div>

                {/* Price note */}
                <div className="bg-[#FFF0F5] border border-[#F5DCE3] rounded-2xl p-4 mb-5">
                  <p className="text-xs font-bold text-[#D99BAE] mb-1">📋 Pricing Note</p>
                  <p className="text-xs text-[#8A7570] leading-relaxed">
                    Custom pricing is confirmed after reviewing your requirements.
                    We'll send you a quote on WhatsApp within a few hours.
                  </p>
                </div>

                {/* Send button */}
                {submitted ? (
                  <div className="text-center py-2">
                    <CheckCircle2 size={32} className="text-[#A8B5A0] mx-auto mb-2" />
                    <p className="text-sm font-semibold text-[#493A36] mb-1">Request Sent!</p>
                    <p className="text-xs text-[#A8B5A0]">We'll reply on WhatsApp shortly 🌸</p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleSend}
                    className="btn-green w-full py-4 justify-center rounded-2xl"
                  >
                    <MessageCircle size={18} />
                    Send Request on WhatsApp
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
