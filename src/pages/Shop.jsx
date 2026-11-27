import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { CATEGORIES, SIZES } from '../data/products.js'

export default function Shop() {
  const { products } = useStore()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') || '')
  const [cat, setCat] = useState(params.get('cat') || '')
  const [badge, setBadge] = useState(params.get('badge') || '')
  const [sort, setSort] = useState('')
  const [size, setSize] = useState('')

  const list = useMemo(() => {
    let l = products.filter((p) =>
      (!cat || p.category === cat) &&
      (!badge || p.badge === badge) &&
      (!size || (p.sizes || []).includes(size)) &&
      (!search || (p.name + ' ' + p.nameBn).toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating)
    return l
  }, [products, cat, badge, size, search, sort])

  const setFilter = (k, v) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v); else next.delete(k)
    setParams(next, { replace: true })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900">শপ — সব হুডি</h1>
      <p className="text-stone-500 mt-1">{list.length}টি পণ্য পাওয়া গেছে</p>
      <div className="mt-5 flex flex-wrap gap-3 items-center bg-white rounded-xl p-4 shadow-sm">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="খুঁজুন…" className="border border-stone-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-orange-500 w-48" />
        <select value={cat} onChange={(e) => { setCat(e.target.value); setFilter('cat', e.target.value) }} className="border border-stone-300 rounded-lg px-3 py-2 text-sm">
          <option value="">সব ক্যাটাগরি</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={size} onChange={(e) => setSize(e.target.value)} className="border border-stone-300 rounded-lg px-3 py-2 text-sm">
          <option value="">সব সাইজ</option>
          {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-stone-300 rounded-lg px-3 py-2 text-sm">
          <option value="">সাজান</option>
          <option value="low">দাম: কম → বেশি</option>
          <option value="high">দাম: বেশি → কম</option>
          <option value="rating">রেটিং</option>
        </select>
        {badge && <button onClick={() => { setBadge(''); setFilter('badge', '') }} className="bg-red-100 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-full">{badge} ✕</button>}
      </div>
      {list.length === 0 ? (
        <p className="bg-white rounded-xl p-8 text-center text-stone-500 mt-6">কোনো পণ্য পাওয়া যায়নি — ফিল্টার বদলে আবার চেষ্টা করুন।</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  )
}
