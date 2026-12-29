import { useState } from 'react'
import { X, Flower2, Key } from 'lucide-react'
import { galleryImages } from '../data/products'

const FILTER_TABS = ['All', 'Bouquets', 'Keychains']

export default function GalleryPage() {
  const [filter, setFilter]   = useState('All')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  const filtered = filter === 'All'
    ? galleryImages
    : galleryImages.filter(g => g.category === filter)

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* ── Hero ─────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#F5DCE3] via-[#FFF9F3] to-[#EADCCB] py-16 text-center px-5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-md mx-auto mb-5">
          <Flower2 size={26} className="text-[#D99BAE]" />
        </div>
        <p className="section-label mb-3">Our Creations</p>
        <h1 className="section-heading text-4xl md:text-5xl mb-4">
          Every Piece Has a Story.
        </h1>
        <p className="text-[#8A7570] max-w-md mx-auto text-sm leading-relaxed">
          A glimpse into our handcrafted world of bouquets and keychains —
          each one made with love, one at a time.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">

        {/* ── Filter Tabs ───────────────────────── */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold
                          border-2 transition-all duration-200 ${
                filter === tab
                  ? 'bg-[#D99BAE] border-[#D99BAE] text-white shadow-md'
                  : 'border-[#E8D5C4] text-[#493A36] bg-white hover:border-[#D99BAE] hover:bg-[#FFF0F5]'
              }`}
            >
              {tab === 'Bouquets' && <Flower2 size={13} />}
              {tab === 'Keychains' && <Key size={13} />}
              {tab}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                filter === tab ? 'bg-white/30 text-white' : 'bg-[#F5DCE3] text-[#D99BAE]'
              }`}>
                {tab === 'All' ? galleryImages.length : galleryImages.filter(g => g.category === tab).length}
              </span>
            </button>
          ))}
        </div>

        {/* ── Masonry Grid ──────────────────────── */}
        <div className="gallery-grid">
          {filtered.map(img => (
            <div
              key={img.id}
              className="gallery-item group cursor-pointer"
              onClick={() => setLightbox({ src: img.src, alt: img.alt })}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(73,58,54,0.1)]
                              hover:shadow-[0_8px_28px_rgba(73,58,54,0.18)] transition-shadow duration-300">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#493A36]/0 group-hover:bg-[#493A36]/35
                                transition-all duration-300 flex items-end">
                  <div className="p-3 w-full translate-y-3 group-hover:translate-y-0
                                  opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-sm
                                     text-[#493A36] text-[11px] font-semibold px-3 py-1.5 rounded-full">
                      {img.category === 'Keychains'
                        ? <Key size={10} />
                        : <Flower2 size={10} />}
                      {img.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🌸</div>
            <p className="text-[#A8B5A0] font-medium">No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* ── Lightbox ──────────────────────────────── */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-11 h-11 bg-white/15 hover:bg-white/30
                       rounded-full flex items-center justify-center transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={20} className="text-white" />
          </button>
          <img
            src={lightbox.src.replace('w=500', 'w=1200')}
            alt={lightbox.alt}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-xs font-medium">
            {lightbox.alt}
          </p>
        </div>
      )}
    </div>
  )
}
