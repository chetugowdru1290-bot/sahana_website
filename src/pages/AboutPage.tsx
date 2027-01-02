import { Link } from 'react-router-dom'
import { Heart, Sparkles, Award, Flower2, Key, MessageCircle } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../utils/whatsapp'

const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! ðŸŒ¸ I\'d love to know more about your handmade creations.')}`

const values = [
  {
    icon: Heart,
    title: 'Made with Love',
    desc: 'Every bouquet and keychain is handcrafted with genuine care and attention to every single detail.',
    color: 'bg-[#F5DCE3] text-[#D99BAE]',
  },
  {
    icon: Sparkles,
    title: 'Truly Unique',
    desc: 'No two creations are identical. Each piece is a one-of-a-kind work of art.',
    color: 'bg-[#F5DCE3] text-[#D99BAE]',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'We use only the finest satin, cotton yarn, resin and materials to ensure a luxurious finish.',
    color: 'bg-[#F5DCE3] text-[#D99BAE]',
  },
  {
    icon: Flower2,
    title: 'Lasts Forever',
    desc: 'Our handmade flowers never wilt, fade or lose their beauty â€” a gift that keeps giving.',
    color: 'bg-[#F5DCE3] text-[#D99BAE]',
  },
]

const stats = [
  { number: '30+', label: 'Unique Designs' },
  { number: '15', label: 'Bouquets' },
  { number: '15', label: 'Keychains' },
  { number: '100%', label: 'Handmade' },
]

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/hero-about.jpg"
            alt="About Sahana Flowers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#493A36]/78" />
        </div>
        <div className="relative z-10 text-center px-5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25
                          text-white text-xs font-bold tracking-widest uppercase px-5 py-2 rounded-full mb-6">
            <Flower2 size={11} /> Our Story
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-bold mb-5 leading-tight">
            More Than Flowers â€”<br />
            <em className="text-[#D99BAE] not-italic">A Little Piece of Art.</em>
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Handcrafted with Love. Made to Last.
          </p>
        </div>
      </div>

      {/* â”€â”€ Stats Strip â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="bg-[#D99BAE]">
        <div className="max-w-4xl mx-auto px-5 py-5">
          <div className="grid grid-cols-4 gap-4 text-center text-white">
            {stats.map(s => (
              <div key={s.label}>
                <p className="font-serif text-2xl md:text-3xl font-bold">{s.number}</p>
                <p className="text-xs font-semibold opacity-80 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* â”€â”€ Our Story â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="section-label mb-3">Who We Are</p>
            <h2 className="section-heading text-3xl md:text-4xl mb-6">
              Born from a Passion<br />
              <em className="text-[#D99BAE] not-italic">for Beauty</em>
            </h2>
            <p className="text-[#8A7570] leading-relaxed mb-4 text-sm">
              At Sahana Flowers, we believe handmade creations carry a special kind of beauty.
              Every bouquet and keychain is thoughtfully crafted with creativity, patience and love.
            </p>
            <p className="text-[#8A7570] leading-relaxed mb-4 text-sm">
              We pour our heart into every single creation â€” from the shape of each satin petal
              to the final ribbon bow, and from each crochet stitch to the last bead on a keychain.
            </p>
            <p className="text-[#8A7570] leading-relaxed mb-8 text-sm">
              Whether you are celebrating a birthday, anniversary, wedding or simply want to surprise
              someone special â€” we have the perfect handmade creation for every occasion.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">Shop Our Collection</Link>
              <Link to="/custom-bouquet" className="btn-secondary">Custom Bouquet</Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/hero/hero-about-story.jpg"
              alt="Handmade flower bouquet"
              className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
            />
            <div className="absolute -bottom-5 -left-4 bg-white rounded-2xl px-6 py-4 shadow-xl">
              <p className="font-serif text-3xl font-bold text-[#D99BAE] leading-none">30+</p>
              <p className="text-xs font-semibold text-[#A8B5A0] mt-1">Unique Designs</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-[#D99BAE] rounded-2xl px-6 py-4 shadow-xl text-white">
              <p className="font-serif text-3xl font-bold leading-none">100%</p>
              <p className="text-xs font-semibold opacity-85 mt-1">Handmade</p>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ What We Make â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="bg-[#F5DCE3]/30 py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Our Products</p>
            <h2 className="section-heading text-3xl md:text-4xl">What We Create</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-7 shadow-[0_2px_16px_rgba(73,58,54,0.08)] text-center hover:shadow-[0_8px_32px_rgba(73,58,54,0.13)] transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#F5DCE3] flex items-center justify-center mx-auto mb-4">
                <Flower2 size={26} className="text-[#D99BAE]" />
              </div>
              <h3 className="font-serif text-xl text-[#493A36] font-bold mb-2">Handmade Bouquets</h3>
              <p className="text-sm text-[#8A7570] leading-relaxed mb-4">
                Satin roses, tulips, paper flowers, bridal arrangements and more.
                15 unique designs, each crafted by hand with premium materials.
              </p>
              <Link to="/shop?category=Handmade+Bouquets"
                className="text-[#D99BAE] text-xs font-bold hover:text-[#c4849a] transition-colors">
                Browse 15 Bouquets â†’
              </Link>
            </div>
            <div className="bg-white rounded-3xl p-7 shadow-[0_2px_16px_rgba(73,58,54,0.08)] text-center hover:shadow-[0_8px_32px_rgba(73,58,54,0.13)] transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#EADCCB] flex items-center justify-center mx-auto mb-4">
                <Key size={26} className="text-[#493A36]" />
              </div>
              <h3 className="font-serif text-xl text-[#493A36] font-bold mb-2">Handmade Keychains</h3>
              <p className="text-sm text-[#8A7570] leading-relaxed mb-4">
                Crochet flowers, velvet roses, resin pressed flowers, name initials and more.
                15 unique designs â€” perfect gifts and accessories.
              </p>
              <Link to="/shop?category=Handmade+Keychains"
                className="text-[#D99BAE] text-xs font-bold hover:text-[#c4849a] transition-colors">
                Browse 15 Keychains â†’
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Our Values â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-16 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <p className="section-label mb-3">What We Believe In</p>
          <h2 className="section-heading text-3xl md:text-4xl">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(v => (
            <div key={v.title}
              className="bg-white rounded-3xl p-6 shadow-[0_2px_16px_rgba(73,58,54,0.08)]
                         text-center hover:shadow-[0_8px_28px_rgba(73,58,54,0.12)] transition-all
                         hover:-translate-y-1 duration-300">
              <div className={`w-12 h-12 rounded-full ${v.color} flex items-center justify-center mx-auto mb-4`}>
                <v.icon size={22} />
              </div>
              <h3 className="font-serif text-lg text-[#493A36] font-bold mb-2">{v.title}</h3>
              <p className="text-xs text-[#8A7570] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ CTA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="bg-gradient-to-br from-[#F5DCE3] to-[#EADCCB] py-16">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <div className="text-4xl mb-5">ðŸŒ¸</div>
          <h2 className="section-heading text-3xl md:text-4xl mb-4">
            "Not Just Flowers â€”<br />
            <em className="text-[#D99BAE] not-italic">Handmade Happiness."</em>
          </h2>
          <p className="text-[#8A7570] text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Every bouquet and keychain we create is a little piece of our heart, made just for you.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/shop" className="btn-primary">Shop Now</Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
