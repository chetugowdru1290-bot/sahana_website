import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Eye, Star, Key, Flower2 } from 'lucide-react'
import { Product } from '../types'
import { useCart } from '../context/CartContext'

interface Props {
  product: Product
}

const COLOR_MAP: Record<string, string> = {
  'Blush Pink': '#F5A0C0', Pink: '#F5A0C0', Red: '#E05252', White: '#F0F0F0',
  Purple: '#9B72CF', Yellow: '#F5D35E', Blue: '#6EB5FF', Peach: '#FFAA80',
  Lavender: '#B39DDB', Coral: '#FF8A80', 'Deep Red': '#C62828', Crimson: '#B71C1C',
  Golden: '#FFC107', Navy: '#1A237E', 'Sky Blue': '#82B1FF', Violet: '#7E57C2',
  Ivory: '#FFFFF0', Cream: '#FFF9F3', 'Rose Gold': '#B76E79', Pearlwhite: '#F8F8FF',
  'Pastel Pink': '#FFB6C1', Sunburst: '#FF9800', Burgundy: '#800020',
  'Deep Purple': '#5B2D8E', 'Dark Red': '#8B0000', 'Natural White': '#F9F5F0',
  'Sage Green': '#A8B5A0', 'Blush': '#F5DCE3',
}

function colorOf(c: string): string {
  if (c in COLOR_MAP) return COLOR_MAP[c]
  if (c.includes('&') || c.includes('+') || c.includes('Mix')) {
    return 'linear-gradient(135deg,#F5A0C0 0%,#B39DDB 50%,#F5D35E 100%)'
  }
  return '#D99BAE'
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const primaryColor = product.colors[0] ?? 'Pink'
  const isKeychain = product.categoryType === 'keychain'

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, 1, primaryColor)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="card group flex flex-col h-full">
      {/* ── Image ───────────────────────── */}
      <div className="relative product-img-wrap flex-shrink-0" style={{ height: 220 }}>
        <img
          src={product.image}
          alt={product.name}
          className="product-img w-full h-full object-cover"
          loading="lazy"
        />

        {/* Type chip */}
        <div className={`absolute top-3 left-3 z-10 flex items-center gap-1.5 ${isKeychain ? 'badge-keychain' : 'badge-bouquet'}`}>
          {isKeychain
            ? <Key size={9} strokeWidth={2.5} />
            : <Flower2 size={9} strokeWidth={2.5} />}
          {isKeychain ? 'Keychain' : 'Bouquet'}
        </div>

        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-3 right-3 z-10 ${product.badge === 'Best Seller' ? 'badge-bestseller' : 'badge-new'}`}>
            {product.badge === 'Best Seller' ? '★ Best Seller' : '✦ New'}
          </div>
        )}

        {/* Hover overlay — view details */}
        <div className="absolute inset-0 bg-[#493A36]/0 group-hover:bg-[#493A36]/25 transition-all duration-300 flex items-center justify-center">
          <Link
            to={`/product/${product.id}`}
            className="flex items-center gap-2 bg-white/95 text-[#493A36] text-xs font-semibold px-5 py-2.5 rounded-full shadow-lg
                       translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                       transition-all duration-300 hover:bg-[#F5DCE3]"
          >
            <Eye size={13} /> View Details
          </Link>
        </div>
      </div>

      {/* ── Body ────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 gap-2">

        {/* Name */}
        <h3 className="font-serif text-[#493A36] font-semibold text-[15px] leading-snug line-clamp-2 mt-0.5">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating != null && (
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => (
                <Star
                  key={i}
                  size={11}
                  className={i <= Math.round(product.rating!) ? 'star-fill' : 'star-empty'}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#493A36]">{product.rating}</span>
            <span className="text-[11px] text-[#A8B5A0]">({product.reviews})</span>
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-[#8A7570] leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Color dots */}
        <div className="flex items-center gap-1.5">
          {product.colors.slice(0, 5).map(c => (
            <span
              key={c}
              title={c}
              className="w-3.5 h-3.5 rounded-full border border-[#E8D5C4] flex-shrink-0"
              style={{ background: colorOf(c) }}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-[10px] text-[#A8B5A0] font-medium">+{product.colors.length - 5} more</span>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-[#F5EEE8] mt-1 pt-3">
          {/* Price + buttons */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-serif text-2xl font-bold text-[#D99BAE] leading-none">
              ₹{product.price.toLocaleString('en-IN')}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleAdd}
                title="Add to cart"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                  added
                    ? 'bg-[#A8B5A0] text-white scale-95'
                    : 'bg-[#F5DCE3] text-[#D99BAE] hover:bg-[#D99BAE] hover:text-white hover:scale-105'
                }`}
              >
                <ShoppingCart size={15} strokeWidth={added ? 3 : 2} />
              </button>

              <Link
                to={`/product/${product.id}`}
                className="btn-primary text-xs px-4 py-2 rounded-full"
              >
                Buy Now
              </Link>
            </div>
          </div>

          {added && (
            <p className="text-[11px] text-[#A8B5A0] text-center mt-2 animate-fade-in">
              ✓ Added to cart!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
