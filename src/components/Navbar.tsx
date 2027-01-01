import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Search, MessageCircle, Menu, X, Flower2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../utils/whatsapp'

const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Sahana Flowers! 🌸 I\'d love to know more about your handmade bouquets and keychains.')}`

const NAV_LINKS = [
  { label: 'Home',         to: '/' },
  { label: 'Shop',         to: '/shop' },
  { label: 'Bouquets',     to: '/shop?category=Handmade+Bouquets' },
  { label: 'Keychains',    to: '/shop?category=Handmade+Keychains' },
  { label: 'Custom',       to: '/custom-bouquet' },
  { label: 'Gallery',      to: '/gallery' },
  { label: 'About',        to: '/about' },
  { label: 'Contact',      to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery]           = useState('')
  const { totalItems } = useCart()
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled || mobileOpen
        ? 'bg-white shadow-[0_2px_20px_rgba(73,58,54,0.10)]'
        : 'bg-white/85 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-18">

          {/* ── Logo ─────────────────────────── */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#F5DCE3] flex items-center justify-center
                            group-hover:bg-[#D99BAE] transition-colors duration-300">
              <Flower2 size={17} className="text-[#D99BAE] group-hover:text-white transition-colors duration-300" />
            </div>
            <div className="leading-none">
              <span className="font-serif font-bold text-[#493A36] text-[18px] block leading-tight tracking-tight">
                Sahana
              </span>
              <span className="text-[9px] tracking-[0.22em] text-[#A8B5A0] uppercase font-semibold">
                Flowers
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ──────────────────── */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => {
              const active = location.pathname === link.to ||
                (link.to !== '/' && location.pathname.startsWith(link.to.split('?')[0]))
              return (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className={`relative text-[13px] font-semibold px-3.5 py-2 rounded-xl transition-all duration-200 ${
                    active
                      ? 'text-[#D99BAE] bg-[#FFF0F5]'
                      : 'text-[#493A36] hover:text-[#D99BAE] hover:bg-[#FFF0F5]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* ── Actions ──────────────────────── */}
          <div className="flex items-center gap-1.5">

            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  autoFocus
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="border border-[#E8D5C4] rounded-full px-4 py-1.5 text-xs text-[#493A36]
                             focus:outline-none focus:ring-2 focus:ring-[#D99BAE]/40 w-36 sm:w-48"
                />
                <button
                  type="button"
                  onClick={() => { setSearchOpen(false); setQuery('') }}
                  className="text-[#A8B5A0] hover:text-[#D99BAE] transition-colors"
                >
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-full hover:bg-[#F5DCE3] flex items-center justify-center
                           text-[#493A36] hover:text-[#D99BAE] transition-all"
                aria-label="Search"
              >
                <Search size={17} />
              </button>
            )}

            {/* Cart */}
            <Link
              to="/cart"
              className="relative w-9 h-9 rounded-full hover:bg-[#F5DCE3] flex items-center justify-center
                         text-[#493A36] hover:text-[#D99BAE] transition-all"
              aria-label={`Cart ${totalItems > 0 ? `(${totalItems})` : ''}`}
            >
              <ShoppingCart size={17} />
              {totalItems > 0 && (
                <span className="cart-badge absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[18px] min-h-[18px]
                                 bg-[#D99BAE] text-white text-[9px] font-bold rounded-full
                                 flex items-center justify-center leading-none px-1">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* WhatsApp — desktop */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1db955]
                         text-white text-xs font-bold px-4 py-2 rounded-full
                         transition-all hover:-translate-y-0.5 shadow-sm"
              aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
            >
              <MessageCircle size={13} />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="lg:hidden w-9 h-9 rounded-full hover:bg-[#F5DCE3] flex items-center justify-center
                         text-[#493A36] transition-all"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ──────────────────────── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#F5EEE8] py-4 animate-fade-in">
            <nav className="flex flex-col gap-0.5">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className="px-4 py-3 text-sm text-[#493A36] hover:text-[#D99BAE] hover:bg-[#FFF0F5]
                             rounded-xl font-semibold transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 px-4">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green text-xs py-2.5 w-full"
                >
                  <MessageCircle size={14} />
                  Chat on WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
