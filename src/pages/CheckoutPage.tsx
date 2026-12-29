import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, CheckCircle2, ShoppingBag, Flower2, Key } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { openWhatsApp, buildOrderMessage } from '../utils/whatsapp'
import { CheckoutForm } from '../types'

const empty: CheckoutForm = {
  fullName: '', whatsappNumber: '', email: '',
  address: '', city: '', pinCode: '',
  deliveryDate: '', specialInstructions: '',
}

function Field({
  label, required, error, children,
}: {
  label: string; required?: boolean; error?: string; children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#493A36] mb-1.5">
        {label}
        {required
          ? <span className="text-[#D99BAE] ml-0.5">*</span>
          : <span className="text-[#A8B5A0] font-normal text-xs ml-1">(optional)</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState<CheckoutForm>(empty)
  const [errors, setErrors] = useState<Partial<CheckoutForm>>({})
  const [submitted, setSubmitted] = useState(false)

  const set = (k: keyof CheckoutForm, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = (): boolean => {
    const e: Partial<CheckoutForm> = {}
    if (!form.fullName.trim())    e.fullName         = 'Please enter your full name'
    if (!/^[6-9]\d{9}$/.test(form.whatsappNumber))
                                   e.whatsappNumber   = 'Enter a valid 10-digit WhatsApp number'
    if (!form.address.trim())     e.address          = 'Please enter your delivery address'
    if (!form.city.trim())        e.city             = 'Please enter your city'
    if (!/^\d{6}$/.test(form.pinCode))
                                   e.pinCode          = 'Enter a valid 6-digit PIN code'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    openWhatsApp(buildOrderMessage(form, items))
    clearCart()
    setSubmitted(true)
  }

  /* ── Empty cart ─────────────────────────── */
  if (items.length === 0 && !submitted) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3] flex flex-col items-center justify-center gap-5 px-5 text-center">
        <div className="text-6xl animate-bob">🌸</div>
        <h2 className="font-serif text-2xl text-[#493A36]">Your cart is empty</h2>
        <p className="text-[#8A7570] text-sm">Add products before checking out.</p>
        <Link to="/shop" className="btn-primary"><ShoppingBag size={16} /> Go Shopping</Link>
      </div>
    )
  }

  /* ── Success ────────────────────────────── */
  if (submitted) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3] flex flex-col items-center justify-center gap-5 px-5 text-center">
        <div className="w-20 h-20 rounded-full bg-[#A8B5A0]/20 flex items-center justify-center">
          <CheckCircle2 size={44} className="text-[#A8B5A0]" />
        </div>
        <h2 className="font-serif text-3xl text-[#493A36] font-bold">Order Sent!</h2>
        <p className="text-[#8A7570] max-w-sm text-sm leading-relaxed">
          Your order details have been sent to Sahana Flowers on WhatsApp.
          We will confirm your order and delivery details shortly. 🌸
        </p>
        <div className="flex gap-3">
          <Link to="/" className="btn-secondary text-sm">Back to Home</Link>
          <Link to="/shop" className="btn-primary text-sm">Shop More</Link>
        </div>
      </div>
    )
  }

  /* ── Form ───────────────────────────────── */
  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12">

        <div className="mb-10">
          <p className="section-label mb-2">Almost There!</p>
          <h1 className="section-heading text-3xl md:text-4xl">Complete Your Order</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ── Form Fields ───────────────────── */}
            <div className="lg:col-span-2 space-y-5">

              {/* Customer */}
              <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
                <h2 className="font-serif text-lg text-[#493A36] font-bold mb-5">Your Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name" required error={errors.fullName}>
                    <input
                      value={form.fullName}
                      onChange={e => set('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={`input-field ${errors.fullName ? 'ring-2 ring-red-200 border-red-300' : ''}`}
                    />
                  </Field>
                  <Field label="WhatsApp Number" required error={errors.whatsappNumber}>
                    <input
                      type="tel"
                      value={form.whatsappNumber}
                      onChange={e => set('whatsappNumber', e.target.value)}
                      placeholder="10-digit number"
                      className={`input-field ${errors.whatsappNumber ? 'ring-2 ring-red-200 border-red-300' : ''}`}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Email Address">
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => set('email', e.target.value)}
                        placeholder="your@email.com"
                        className="input-field"
                      />
                    </Field>
                  </div>
                </div>
              </div>

              {/* Delivery */}
              <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)]">
                <h2 className="font-serif text-lg text-[#493A36] font-bold mb-5">Delivery Information</h2>
                <div className="space-y-4">
                  <Field label="Delivery Address" required error={errors.address}>
                    <textarea
                      value={form.address}
                      onChange={e => set('address', e.target.value)}
                      placeholder="House / Flat no., Street, Area..."
                      rows={3}
                      className={`input-field resize-none ${errors.address ? 'ring-2 ring-red-200 border-red-300' : ''}`}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="City" required error={errors.city}>
                      <input
                        value={form.city}
                        onChange={e => set('city', e.target.value)}
                        placeholder="City"
                        className={`input-field ${errors.city ? 'ring-2 ring-red-200 border-red-300' : ''}`}
                      />
                    </Field>
                    <Field label="PIN Code" required error={errors.pinCode}>
                      <input
                        value={form.pinCode}
                        onChange={e => set('pinCode', e.target.value)}
                        placeholder="6-digit PIN"
                        className={`input-field ${errors.pinCode ? 'ring-2 ring-red-200 border-red-300' : ''}`}
                      />
                    </Field>
                  </div>
                  <Field label="Preferred Delivery Date">
                    <input
                      type="date"
                      value={form.deliveryDate}
                      onChange={e => set('deliveryDate', e.target.value)}
                      className="input-field"
                    />
                  </Field>
                  <Field label="Special Instructions">
                    <textarea
                      value={form.specialInstructions}
                      onChange={e => set('specialInstructions', e.target.value)}
                      placeholder="Any special requests for your order..."
                      rows={3}
                      className="input-field resize-none"
                    />
                  </Field>
                </div>
              </div>
            </div>

            {/* ── Summary ───────────────────────── */}
            <div>
              <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)] sticky top-24">
                <h2 className="font-serif text-lg text-[#493A36] font-bold mb-5">Your Order</h2>

                <div className="space-y-3 mb-5 max-h-56 overflow-y-auto pr-1">
                  {items.map(item => (
                    <div key={`co-${item.product.id}-${item.selectedColor}`} className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1 mb-0.5">
                          {item.product.categoryType === 'keychain'
                            ? <Key size={9} className="text-[#A8B5A0]" />
                            : <Flower2 size={9} className="text-[#D99BAE]" />}
                          <p className="text-xs text-[#493A36] font-semibold leading-tight truncate">
                            {item.product.name}
                          </p>
                        </div>
                        <p className="text-[11px] text-[#A8B5A0]">{item.selectedColor} × {item.quantity}</p>
                        <p className="text-sm font-bold text-[#D99BAE]">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-dashed border-[#F5EEE8] pt-4 mb-5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#8A7570] font-medium">Total Amount</span>
                    <span className="font-serif text-2xl font-bold text-[#D99BAE]">
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs text-[#A8B5A0] mt-1 italic">
                    + delivery charges (confirmed on WhatsApp)
                  </p>
                </div>

                <button type="submit" className="btn-green w-full py-4 justify-center rounded-2xl">
                  <MessageCircle size={18} />
                  Confirm Order on WhatsApp
                </button>

                <p className="text-[11px] text-[#A8B5A0] text-center mt-3 leading-relaxed">
                  Your order details are sent directly to Sahana Flowers on WhatsApp for confirmation.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
