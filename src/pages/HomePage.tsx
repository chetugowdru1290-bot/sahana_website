import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Star, ChevronDown, MessageCircle, Flower2, Key } from 'lucide-react'
import { products, testimonials } from '../data/products'
import ProductCard from '../components/ProductCard'
import { WHATSAPP_NUMBER } from '../utils/whatsapp'

const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! ðŸŒ¸ I\'d like to enquire about your handmade bouquets and keychains.')}`

const BRAND_PROMISES = [
  { icon: 'ðŸŒ¸', text: '100% Handmade' },
  { icon: 'ðŸ’Ž', text: 'Premium Quality' },
  { icon: 'ðŸŽ', text: 'Perfect for Gifting' },
  { icon: 'âœ¨', text: 'Lasts Forever' },
  { icon: 'ðŸšš', text: 'Delivered with Care' },
]

export default function HomePage() {
  const bestSellers  = products.filter(p => p.badge === 'Best Seller').slice(0, 4)
  const newArrivals  = products.filter(p => p.badge === 'New Arrival').slice(0, 4)
  const bouquets     = products.filter(p => p.categoryType === 'bouquet').slice(0, 4)
  const keychains    = products.filter(p => p.categoryType === 'keychain').slice(0, 4)

  return (
    <div className="pt-16 md:pt-20">

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          HERO
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/hero-main.jpg"
            alt="Sahana Flowers â€“ handmade bouquets and keychains"
            className="w-full h-full object-cover object-center"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 w-full">
          <div className="max-w-xl animate-float-up">

            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm
                            text-[#D99BAE] text-xs font-bold tracking-widest uppercase
                            px-5 py-2 rounded-full mb-7 border border-[#D99BAE]/30
                            shadow-sm">
              <Sparkles size={11} />
              Handcrafted with Love
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#493A36] font-bold leading-[1.1] mb-5">
              Flowers That<br />
              <em className="text-[#D99BAE] not-italic">Last Forever.</em>
            </h1>

            <p className="text-[#493A36]/75 text-lg leading-relaxed mb-9 font-light">
              Beautifully handcrafted bouquets &amp; keychains,
              created to make every moment unforgettable.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/shop" className="btn-primary text-sm py-3.5 px-8">
                Shop Now <ArrowRight size={15} />
              </Link>
              <Link to="/custom-bouquet" className="btn-dark text-sm py-3.5 px-8">
                Custom Bouquet <Sparkles size={15} />
              </Link>
            </div>

            <p className="text-xs text-[#493A36]/50 italic tracking-wider font-medium">
              Made by Hand Â· Designed with Love Â· Delivered with Care
            </p>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 animate-bob">
          <ChevronDown size={22} className="text-[#D99BAE]" />
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          BRAND PROMISE STRIP
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="bg-[#D99BAE] py-3.5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
            {BRAND_PROMISES.map(p => (
              <span key={p.text} className="flex items-center gap-2 text-white text-xs font-semibold tracking-wide whitespace-nowrap">
                <span className="text-base">{p.icon}</span>
                {p.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          TWO CATEGORY CARDS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <p className="section-label mb-3">What We Make</p>
          <h2 className="section-heading text-3xl md:text-4xl">Our Handmade Collections</h2>
          <p className="text-[#8A7570] mt-3 text-sm max-w-md mx-auto">
            Everything here is 100% made by hand â€” with patience, creativity, and love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {/* Bouquets */}
          <Link
            to="/shop?category=Handmade+Bouquets"
            className="group relative rounded-3xl overflow-hidden h-80 sm:h-96 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <img
              src="/images/hero/hero-banner-bouquets.jpg"
              alt="Handmade Bouquets"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#493A36]/85 via-[#493A36]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#D99BAE] flex items-center justify-center">
                  <Flower2 size={16} className="text-white" />
                </div>
                <span className="text-[#D99BAE] text-xs font-bold tracking-widest uppercase">15 designs</span>
              </div>
              <h3 className="font-serif text-3xl text-white font-bold mb-2">Handmade Bouquets</h3>
              <p className="text-white/70 text-sm mb-4">Satin roses, tulips, paper flowers &amp; more</p>
              <span className="inline-flex items-center gap-2 bg-white text-[#493A36] text-xs font-bold px-5 py-2.5 rounded-full
                               group-hover:bg-[#D99BAE] group-hover:text-white transition-colors duration-300">
                Shop Bouquets <ArrowRight size={13} />
              </span>
            </div>
          </Link>

          {/* Keychains */}
          <Link
            to="/shop?category=Handmade+Keychains"
            className="group relative rounded-3xl overflow-hidden h-80 sm:h-96 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <img
              src="/images/hero/hero-banner-keychains.jpg"
              alt="Handmade Keychains"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#493A36]/85 via-[#493A36]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#EADCCB] flex items-center justify-center">
                  <Key size={16} className="text-[#493A36]" />
                </div>
                <span className="text-[#EADCCB] text-xs font-bold tracking-widest uppercase">15 designs</span>
              </div>
              <h3 className="font-serif text-3xl text-white font-bold mb-2">Handmade Keychains</h3>
              <p className="text-white/70 text-sm mb-4">Crochet flowers, resin, velvet &amp; more</p>
              <span className="inline-flex items-center gap-2 bg-white text-[#493A36] text-xs font-bold px-5 py-2.5 rounded-full
                               group-hover:bg-[#EADCCB] group-hover:text-[#493A36] transition-colors duration-300">
                Shop Keychains <ArrowRight size={13} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          BEST SELLERS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-16 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Customer Favorites</p>
              <h2 className="section-heading text-3xl md:text-4xl">Best Sellers</h2>
            </div>
            <Link to="/shop?filter=best-seller"
              className="text-[#D99BAE] hover:text-[#c4849a] text-sm font-semibold flex items-center gap-1 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          BOUQUETS SPOTLIGHT
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Handmade with Petals</p>
              <h2 className="section-heading text-3xl md:text-4xl">ðŸŒ¸ Bouquets</h2>
            </div>
            <Link to="/shop?category=Handmade+Bouquets"
              className="text-[#D99BAE] hover:text-[#c4849a] text-sm font-semibold flex items-center gap-1 transition-colors">
              All 15 designs <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bouquets.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          CUSTOM BOUQUET BANNER
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/hero-custom-bouquet.jpg"
            alt="Custom bouquet"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#493A36]/78" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-5 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#D99BAE]/30 mb-6">
            <Sparkles size={26} className="text-[#D99BAE]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-bold mb-5">
            Design Your Own<br />
            <em className="text-[#D99BAE] not-italic">Dream Bouquet</em>
          </h2>
          <p className="text-white/75 text-base mb-9 leading-relaxed">
            Pick your flowers, colors, size, wrapping and ribbon.
            We handcraft it exactly the way you imagine â€” 100% personalized.
          </p>
          <Link to="/custom-bouquet" className="btn-primary text-sm py-4 px-10">
            Start Customizing <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          KEYCHAINS SPOTLIGHT
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-16 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Carry a Little Bloom</p>
              <h2 className="section-heading text-3xl md:text-4xl">ðŸ”‘ Keychains</h2>
            </div>
            <Link to="/shop?category=Handmade+Keychains"
              className="text-[#D99BAE] hover:text-[#c4849a] text-sm font-semibold flex items-center gap-1 transition-colors">
              All 15 designs <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {keychains.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          NEW ARRIVALS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Just Dropped</p>
              <h2 className="section-heading text-3xl md:text-4xl">New Arrivals âœ¦</h2>
            </div>
            <Link to="/shop?filter=new-arrival"
              className="text-[#D99BAE] hover:text-[#c4849a] text-sm font-semibold flex items-center gap-1 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          TESTIMONIALS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-20 bg-[#F5DCE3]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Happy Customers</p>
            <h2 className="section-heading text-3xl md:text-4xl">What They Say ðŸ’¬</h2>
            <p className="text-xs text-[#A8B5A0] mt-2 italic">Demo testimonials â€” for illustration</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.id}
                className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)]
                           hover:shadow-[0_8px_28px_rgba(73,58,54,0.13)] transition-shadow duration-300">
                <div className="flex gap-0.5 mb-3">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={13} className={i <= t.rating ? 'star-fill' : 'star-empty'} />
                  ))}
                </div>
                <p className="text-[#493A36]/80 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#F5EEE8]">
                  <div className="w-9 h-9 rounded-full bg-[#F5DCE3] flex items-center justify-center
                                  font-serif font-bold text-[#D99BAE]">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-[#493A36] text-sm">{t.name}</p>
                    <p className="text-[11px] text-[#A8B5A0]">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          ABOUT TEASER
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="relative order-2 md:order-1">
            <img
              src="/images/hero/hero-about-story.jpg"
              alt="About Sahana Flowers"
              className="w-full h-[440px] object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute -bottom-5 -right-4 bg-[#D99BAE] text-white rounded-2xl px-6 py-4 shadow-xl text-center">
              <p className="font-serif text-3xl font-bold leading-none">100%</p>
              <p className="text-xs font-semibold opacity-90 mt-1">Handmade</p>
            </div>
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl px-5 py-4 shadow-xl text-center">
              <p className="font-serif text-3xl font-bold text-[#D99BAE] leading-none">30+</p>
              <p className="text-xs font-semibold text-[#A8B5A0] mt-1">Unique Designs</p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="section-label mb-3">Our Story</p>
            <h2 className="section-heading text-3xl md:text-4xl mb-5">
              More Than Flowers â€”<br />
              <em className="text-[#D99BAE] not-italic">A Little Piece of Art.</em>
            </h2>
            <p className="text-[#8A7570] leading-relaxed mb-4 text-sm">
              At Sahana Flowers, we believe handmade creations carry a special kind of beauty.
              Every bouquet and keychain is thoughtfully crafted with creativity, patience and love.
            </p>
            <p className="text-[#8A7570] leading-relaxed mb-8 text-sm">
              Whether you're celebrating a birthday, anniversary, or simply want to surprise someone â€”
              we have the perfect handmade creation waiting for you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="btn-secondary text-sm">Our Story</Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green text-sm"
              >
                <MessageCircle size={15} /> Chat with Us
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
