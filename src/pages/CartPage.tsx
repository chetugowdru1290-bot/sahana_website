import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Flower2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity } = useCart()

  if (items.length === 0) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3] flex flex-col items-center justify-center gap-6 px-5">
        <div className="w-28 h-28 rounded-full bg-[#F5DCE3] flex items-center justify-center animate-bob">
          <Flower2 size={48} className="text-[#D99BAE]" />
        </div>
        <h2 className="font-serif text-3xl text-[#493A36] text-center font-bold">Your cart is empty</h2>
        <p className="text-[#8A7570] text-center max-w-xs text-sm leading-relaxed">
          Discover our beautiful handmade bouquets and keychains
          and add something special to your cart.
        </p>
        <Link to="/shop" className="btn-primary">
          <ShoppingBag size={16} /> Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12">

        {/* Header */}
        <div className="mb-10">
          <p className="section-label mb-2">Review Your Selection</p>
          <h1 className="section-heading text-3xl md:text-4xl">Shopping Cart</h1>
          <p className="text-[#8A7570] text-sm mt-1.5">
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Cart Items ───────────────────────── */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div
                key={`${item.product.id}-${item.selectedColor}`}
                className="bg-white rounded-3xl p-5 shadow-[0_2px_16px_rgba(73,58,54,0.08)] flex gap-4"
              >
                {/* Image */}
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 rounded-2xl object-cover"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className={`inline-block text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full mb-1.5 ${
                        item.product.categoryType === 'keychain'
                          ? 'bg-[#EADCCB] text-[#493A36]'
                          : 'bg-[#F5DCE3] text-[#D99BAE]'
                      }`}>
                        {item.product.categoryType === 'keychain' ? '🔑 Keychain' : '🌸 Bouquet'}
                      </span>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="font-serif font-bold text-[#493A36] text-sm hover:text-[#D99BAE]
                                   transition-colors line-clamp-2 block leading-snug"
                      >
                        {item.product.name}
                      </Link>
                      {item.selectedColor && (
                        <p className="text-xs text-[#8A7570] mt-1">
                          Color: <span className="font-semibold text-[#493A36]">{item.selectedColor}</span>
                        </p>
                      )}
                      {item.customMessage && (
                        <p className="text-xs text-[#A8B5A0] mt-0.5 italic">"{item.customMessage}"</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-[#C4AFA8] hover:text-red-400 transition-colors flex-shrink-0 p-1"
                      aria-label="Remove"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Qty */}
                    <div className="flex items-center gap-0 border-2 border-[#E8D5C4] rounded-full overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F5DCE3]
                                   transition-colors text-[#493A36]"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-[#493A36]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F5DCE3]
                                   transition-colors text-[#493A36]"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-serif font-bold text-[#D99BAE] text-xl leading-none">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-[#A8B5A0] mt-0.5">₹{item.product.price} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm text-[#D99BAE] hover:text-[#c4849a]
                         font-semibold transition-colors mt-2"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* ── Order Summary ─────────────────────── */}
          <div>
            <div className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)] sticky top-24">
              <h2 className="font-serif text-lg text-[#493A36] font-bold mb-5">Order Summary</h2>

              <div className="space-y-2.5 mb-5">
                {items.map(item => (
                  <div
                    key={`sum-${item.product.id}-${item.selectedColor}`}
                    className="flex justify-between gap-2"
                  >
                    <span className="text-sm text-[#8A7570] truncate max-w-[65%]">
                      {item.product.name}
                      <span className="text-[#C4AFA8]"> ×{item.quantity}</span>
                    </span>
                    <span className="text-sm font-semibold text-[#493A36] flex-shrink-0">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-[#F5EEE8] pt-4 mb-6">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-[#8A7570] font-medium">Total</span>
                  <span className="font-serif text-2xl font-bold text-[#D99BAE]">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-xs text-[#A8B5A0] italic">
                  🚚 Delivery charges confirmed via WhatsApp
                </p>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full py-3.5 justify-center"
              >
                Checkout <ArrowRight size={15} />
              </Link>

              <p className="text-[11px] text-[#A8B5A0] text-center mt-3 leading-relaxed">
                Your order is confirmed through WhatsApp — fast and simple!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
