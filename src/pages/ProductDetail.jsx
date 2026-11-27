import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { discountPct, formatTk } from '../data/products.js'

export default function ProductDetail() {
  const { id } = useParams()
  const { products, addToCart } = useStore()
  const nav = useNavigate()
  const p = products.find((x) => x.id === id)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [qty, setQty] = useState(1)
  const [msg, setMsg] = useState('')
  const related = useMemo(() => p ? products.filter((x) => x.id !== p.id && x.category === p.category).concat(products.filter((x) => x.id !== p.id && x.category !== p.category)).slice(0, 4) : [], [products, p])

  if (!p) return <div className="max-w-7xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-bold">পণ্যটি পাওয়া যায়নি</h1><Link to="/shop" className="text-orange-600 font-semibold">শপে ফিরুন →</Link></div>

  const pct = discountPct(p)
  const needSize = () => { if (!size) { setMsg('অনুগ্রহ করে সাইজ বেছে নিন'); return true } return false }
  const buyNow = () => { if (needSize()) return; addToCart(p, size, color || p.colors[0], qty); nav('/checkout') }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <p className="text-sm text-stone-500"><Link to="/" className="hover:text-orange-600">হোম</Link> / <Link to="/shop" className="hover:text-orange-600">শপ</Link> / {p.nameBn}</p>
      <div className="grid md:grid-cols-2 gap-8 mt-4">
        <div className="relative">
          <img src={p.image} alt={p.nameBn} className="w-full rounded-2xl object-cover max-h-[520px]" />
          {pct > 0 && <span className="absolute top-3 left-3 bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full">-{pct}% ছাড়</span>}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-stone-900">{p.nameBn}</h1>
          <p className="text-stone-500 mt-1">{p.name}</p>
          <p className="text-amber-500 mt-2">★ {p.rating} <span className="text-stone-400">({p.reviews} রিভিউ)</span></p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-orange-600">{formatTk(p.price)}</span>
            {p.oldPrice && <span className="text-stone-400 line-through text-lg">{formatTk(p.oldPrice)}</span>}
          </div>
          <p className="mt-4 text-stone-600 leading-relaxed">{p.desc}</p>
          <p className="mt-2 text-sm text-stone-500">স্টক: {p.stock}টি • ক্যাটাগরি: {p.category}</p>

          <div className="mt-6">
            <p className="font-semibold mb-2">সাইজ <span className="text-red-600">*</span></p>
            <div className="flex gap-2 flex-wrap">
              {(p.sizes || []).map((s) => (
                <button key={s} onClick={() => { setSize(s); setMsg('') }} className={`w-12 h-11 rounded-lg border font-semibold ${size === s ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-300'}`}>{s}</button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <p className="font-semibold mb-2">রঙ</p>
            <div className="flex gap-2 flex-wrap">
              {(p.colors || []).map((c) => (
                <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 rounded-lg border text-sm font-semibold ${color === c || (!color && c === p.colors[0]) ? 'bg-orange-600 text-white border-orange-600' : 'bg-white border-stone-300'}`}>{c}</button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <p className="font-semibold">পরিমাণ</p>
            <div className="flex items-center border border-stone-300 rounded-lg bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 font-bold">−</button>
              <span className="px-3 font-semibold">{qty}</span>
              <button onClick={() => setQty(Math.min(p.stock, qty + 1))} className="px-3 py-2 font-bold">+</button>
            </div>
          </div>
          {msg && <p className="mt-3 text-red-600 font-semibold text-sm">{msg}</p>}
          <div className="mt-6 flex gap-3">
            <button onClick={() => { if (needSize()) return; addToCart(p, size, color || p.colors[0], qty); setMsg('কার্টে যোগ হয়েছে ✓') }} className="flex-1 border-2 border-stone-900 font-bold py-3 rounded-xl hover:bg-stone-900 hover:text-white transition">কার্টে যোগ করুন</button>
            <button onClick={buyNow} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl">এখনই কিনুন</button>
          </div>
          <div className="mt-6 bg-white rounded-xl p-4 text-sm text-stone-600 space-y-1">
            <p>💵 ক্যাশ অন ডেলিভারি উপলব্ধ</p>
            <p>↩️ ৭ দিনের মধ্যে সহজ রিটার্ন</p>
            <p>🚚 ঢাকায় ২৪–৪৮ ঘণ্টা, জেলায় ২–৪ দিন</p>
          </div>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-stone-900 mt-12 mb-4">সম্পর্কিত পণ্য</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
    </div>
  )
}
