import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, MessageCircle, Star, ArrowLeft, Plus, Minus, Package, Flower2, Key } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { openWhatsApp } from '../utils/whatsapp'

const colorDots: Record<string, string> = {
  Pink: '#F5A0C0', Red: '#E05252', White: '#F5F5F5', Purple: '#9B72CF',
  Yellow: '#F5D35E', Blue: '#6EB5FF', Peach: '#FFAA80', Mixed: '#D4A5E0',
  Blush: '#F5DCE3', Ivory: '#FFFFF0', Lavender: '#B39DDB', Coral: '#FF8A80',
  'Deep Red': '#C62828', Crimson: '#B71C1C', Golden: '#FFC107', Navy: '#1A237E',
  'Sky Blue': '#82B1FF', Violet: '#7E57C2', 'Rose Gold': '#B76E79',
  Pastel: '#FFD1DC', 'Pastel Pink': '#FFB6C1', Custom: '#EADCCB',
  'Blush Pink': '#F5A0C0', Cream: '#FFF9F3', 'Pearl White': '#F8F8FF',
  Burgundy: '#800020', 'Deep Purple': '#5B2D8E', 'Sage Green': '#A8B5A0',
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addItem } = useCart()

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? '')
  const [qty, setQty] = useState(1)
  const [customMessage, setCustomMessage] = useState('')
  const [specialNotes, setSpecialNotes] = useState('')
  const [mainImage, setMainImage] = useState(product?.image ?? '')
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <div className="pt-28 min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🌸</div>
        <h2 className="font-serif text-2xl text-[#493A36]">Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const gallery = product.galleryImages ?? [product.image]

  const handleAddToCart = () => {
    addItem(product, qty, selectedColor, customMessage)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleWhatsAppOrder = () => {
    const msg = `🌸 SAHANA FLOWERS – PRODUCT ENQUIRY 🌸\n\nProduct: ${product.name}\nColor: ${selectedColor}\nQuantity: ${qty}\nPrice: ₹${product.price} × ${qty} = ₹${product.price * qty}\n${customMessage ? `Message: ${customMessage}` : ''}\n${specialNotes ? `Notes: ${specialNotes}` : ''}\n\nPlease help me place this order. Thank you! 🌺`
    openWhatsApp(msg)
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#A8B5A0] mb-8">
          <Link to="/" className="hover:text-[#D99BAE] transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#D99BAE] transition-colors font-medium">Shop</Link>
          <span>/</span>
          <span className="text-[#493A36] font-semibold truncate max-w-[200px]">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <div>
            <div className="rounded-3xl overflow-hidden aspect-square shadow-xl mb-4">
              <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      mainImage === img ? 'border-[#D99BAE] shadow-md' : 'border-[#EADCCB] hover:border-[#D99BAE]'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {product.badge && (
              <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3 ${
                product.badge === 'Best Seller' ? 'badge-bestseller' : 'badge-new'
              }`}>
                {product.badge === 'Best Seller' ? '★ Best Seller' : '✦ New Arrival'}
              </span>
            )}

            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
                product.categoryType === 'keychain' ? 'badge-keychain' : 'badge-bouquet'
              }`}>
                {product.categoryType === 'keychain' ? '🔑 Keychain' : '🌸 Bouquet'}
              </span>
              <span className="text-xs text-[#A8B5A0] font-medium">{product.category}</span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl text-[#493A36] font-bold mb-3 leading-tight">{product.name}</h1>

            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating!) ? 'star-fill' : 'star-empty'} />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#493A36]">{product.rating}</span>
                <span className="text-sm text-[#A8B5A0]">({product.reviews} reviews)</span>
              </div>
            )}

            <p className="font-serif text-4xl font-bold text-[#D99BAE] mb-5">
              ₹{product.price.toLocaleString('en-IN')}
            </p>

            <p className="text-[#8A7570] leading-relaxed mb-6 text-sm">{product.description}</p>

            {/* Color Selection */}
            <div className="mb-5">
              <p className="text-sm font-semibold text-[#493A36] mb-2">
                Color: <span className="font-normal text-[#A8B5A0]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border-2 transition-all ${
                      selectedColor === c
                        ? 'border-[#D99BAE] bg-[#F5DCE3] text-[#D99BAE]'
                        : 'border-[#EADCCB] text-[#493A36] hover:border-[#D99BAE]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#EADCCB]"
                      style={{ background: colorDots[c] ?? '#D99BAE' }}
                    />
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <p className="text-sm font-semibold text-[#493A36] mb-2">Quantity</p>
              <div className="inline-flex items-center border-2 border-[#EADCCB] rounded-full overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F5DCE3] transition-colors text-[#493A36]"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center font-semibold text-[#493A36]">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F5DCE3] transition-colors text-[#493A36]"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Custom Message */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[#493A36] mb-2">
                Greeting / Custom Message <span className="text-[#A8B5A0] font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={customMessage}
                onChange={e => setCustomMessage(e.target.value)}
                placeholder="e.g. Happy Birthday Priya! 🌸"
                className="input-field"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#493A36] mb-2">
                Special Customization Notes <span className="text-[#A8B5A0] font-normal">(optional)</span>
              </label>
              <textarea
                value={specialNotes}
                onChange={e => setSpecialNotes(e.target.value)}
                placeholder="Any special requests or customization details..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            <div className="bg-[#F5DCE3]/40 rounded-2xl p-4 mb-6 flex items-center justify-between border border-[#F5DCE3]">
              <span className="text-sm text-[#493A36] font-semibold">Total ({qty} item{qty > 1 ? 's' : ''})</span>
              <span className="font-serif text-2xl font-bold text-[#D99BAE]">₹{(product.price * qty).toLocaleString('en-IN')}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-full transition-all duration-200 text-sm ${
                  addedToCart
                    ? 'bg-[#A8B5A0] text-white'
                    : 'border-2 border-[#D99BAE] text-[#D99BAE] hover:bg-[#D99BAE] hover:text-white'
                }`}
              >
                <ShoppingCart size={17} />
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 btn-green py-3.5 rounded-full justify-center"
              >
                <MessageCircle size={17} />
                Order on WhatsApp
              </button>
            </div>

            <Link
              to="/cart"
              onClick={() => addItem(product, qty, selectedColor, customMessage)}
              className="mt-3 btn-primary w-full py-3.5 justify-center rounded-full"
            >
              <Package size={17} />
              Buy Now – Go to Cart
            </Link>

            {/* Delivery note */}
            <p className="text-xs text-[#A8B5A0] text-center mt-4 italic">
              🚚 Handcrafted to order. Delivery timeline confirmed via WhatsApp.
            </p>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="mb-8">
              <p className="section-label mb-2">You Might Also Like</p>
              <h2 className="section-heading text-2xl md:text-3xl">Related Products</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link to="/shop" className="inline-flex items-center gap-2 text-[#D99BAE] hover:text-[#C8859A] font-medium transition-colors">
            <ArrowLeft size={16} /> Back to Shop
          </Link>
        </div>
      </div>
    </div>
  )
}
