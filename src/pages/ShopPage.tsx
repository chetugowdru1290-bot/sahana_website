import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, Flower2, Key, ChevronDown } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'new-arrival' | 'best-seller'
type TabType = 'all' | 'bouquet' | 'keychain'

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('search') ?? '')
  const [tab, setTab] = useState<TabType>('all')
  const [sort, setSort] = useState<SortKey>('default')
  const [maxPrice, setMaxPrice] = useState(1500)
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Sync URL category param → tab
  useEffect(() => {
    const cat = searchParams.get('category') ?? ''
    const filter = searchParams.get('filter') as SortKey | null
    const search = searchParams.get('search') ?? ''
    if (cat.toLowerCase().includes('keychain')) setTab('keychain')
    else if (cat.toLowerCase().includes('bouquet') || cat.toLowerCase().includes('handmade')) setTab('bouquet')
    if (filter) setSort(filter)
    if (search) setQuery(search)
  }, [searchParams])

  const filtered = products
    .filter(p => {
      const matchTab =
        tab === 'all' ? true :
        tab === 'bouquet' ? p.categoryType === 'bouquet' :
        p.categoryType === 'keychain'
      const matchQuery =
        query === '' ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      const matchPrice = p.price <= maxPrice
      const matchBadge =
        sort === 'best-seller' ? p.badge === 'Best Seller' :
        sort === 'new-arrival' ? p.badge === 'New Arrival' : true
      return matchTab && matchQuery && matchPrice && matchBadge
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return 0
    })

  const clearAll = () => {
    setQuery(''); setTab('all'); setSort('default'); setMaxPrice(1500)
    setSearchParams({})
  }

  const counts = {
    all: products.length,
    bouquet: products.filter(p => p.categoryType === 'bouquet').length,
    keychain: products.filter(p => p.categoryType === 'keychain').length,
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#FFF9F3]">

      {/* ── Page header ─────────────────────── */}
      <div className="bg-gradient-to-br from-[#F5DCE3] via-[#FFF9F3] to-[#EADCCB] py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <p className="section-label mb-2">Browse Everything</p>
          <h1 className="section-heading text-4xl md:text-5xl">Our Shop</h1>
          <p className="text-[#8A7570] mt-2 text-sm">
            {products.length} handmade creations — bouquets &amp; keychains
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10">

        {/* ── Category Tabs ───────────────────── */}
        <div className="flex gap-2 mb-7">
          {([
            { key: 'all',      label: 'All Products',       icon: null,   count: counts.all },
            { key: 'bouquet',  label: 'Bouquets 🌸',         icon: Flower2, count: counts.bouquet },
            { key: 'keychain', label: 'Keychains 🔑',        icon: Key,    count: counts.keychain },
          ] as const).map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold
                          transition-all duration-200 border-2 ${
                tab === t.key
                  ? 'bg-[#D99BAE] border-[#D99BAE] text-white shadow-md'
                  : 'border-[#E8D5C4] text-[#493A36] bg-white hover:border-[#D99BAE] hover:bg-[#FFF0F5]'
              }`}
            >
              {t.label}
              <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                tab === t.key ? 'bg-white/30 text-white' : 'bg-[#F5DCE3] text-[#D99BAE]'
              }`}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* ── Search + Sort + Filter row ──────── */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4AFA8]" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search bouquets, keychains..."
              className="input-field pl-10 py-2.5"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A8B5A0] hover:text-[#D99BAE]">
                <X size={14} />
              </button>
            )}
          </div>

          <select
            value={sort}
            onChange={e => setSort(e.target.value as SortKey)}
            className="input-field w-auto text-sm py-2.5 cursor-pointer"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="new-arrival">New Arrivals</option>
            <option value="best-seller">Best Sellers</option>
          </select>

          <button
            onClick={() => setFiltersOpen(o => !o)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border-2 transition-all ${
              filtersOpen
                ? 'bg-[#D99BAE] border-[#D99BAE] text-white'
                : 'border-[#E8D5C4] text-[#493A36] bg-white hover:border-[#D99BAE]'
            }`}
          >
            <SlidersHorizontal size={14} />
            Filter
            <ChevronDown size={13} className={`transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* ── Expandable price filter ─────────── */}
        {filtersOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-md mb-6 animate-fade-in border border-[#F5EEE8]">
            <h3 className="font-semibold text-[#493A36] text-sm mb-3">
              Max Price: <span className="text-[#D99BAE]">₹{maxPrice.toLocaleString('en-IN')}</span>
            </h3>
            <input
              type="range" min={100} max={1500} step={50}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D99BAE] mb-1"
            />
            <div className="flex justify-between text-xs text-[#A8B5A0]">
              <span>₹100</span><span>₹1,500</span>
            </div>
            <button onClick={clearAll} className="mt-3 text-xs text-[#D99BAE] hover:text-[#c4849a] font-semibold flex items-center gap-1">
              <X size={12} /> Clear all filters
            </button>
          </div>
        )}

        {/* ── Results bar ─────────────────────── */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#8A7570]">
            Showing <span className="text-[#493A36] font-bold">{filtered.length}</span> products
            {tab !== 'all' && <span className="text-[#D99BAE] font-semibold"> · {tab === 'bouquet' ? '🌸 Bouquets' : '🔑 Keychains'}</span>}
          </p>
          {(query || tab !== 'all' || sort !== 'default' || maxPrice < 1500) && (
            <button onClick={clearAll} className="text-xs text-[#D99BAE] hover:text-[#c4849a] font-semibold flex items-center gap-1">
              <X size={12} /> Clear
            </button>
          )}
        </div>

        {/* ── Product Grid ─────────────────────── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
            <div className="text-6xl animate-bob">🌸</div>
            <h3 className="font-serif text-2xl text-[#493A36]">Nothing found</h3>
            <p className="text-[#A8B5A0] text-sm max-w-xs">Try adjusting your search or removing some filters.</p>
            <button onClick={clearAll} className="btn-primary mt-2">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  )
}
