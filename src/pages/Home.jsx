import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { formatTk } from '../data/products.js'

const HEROES = [
  { title: 'শীতের সেরা হুডি কালেকশন', sub: 'প্রিমিয়াম ফ্লিস হুডি — ৩০% পর্যন্ত ছাড়', cta: 'এখনই কিনুন', to: '/shop', bg: 'bg-stone-900' },
  { title: 'ওভারসাইজড স্টাইল, আরামদায়ক ফিট', sub: 'নতুন ওভারসাইজড কালেকশন এখন শপে', cta: 'কালেকশন দেখুন', to: '/shop?cat=Oversized', bg: 'bg-orange-600' },
  { title: 'ফ্ল্যাশ ডিল — সময় শেষ হওয়ার আগেই', sub: 'নির্বাচিত হুডিতে বিশেষ ছাড়, সীমিত সময়', cta: 'ডিল দেখুন', to: '/shop?badge=Flash', bg: 'bg-teal-700' },
]

function useFlashDeadline() {
  const [end] = useState(() => {
    const saved = localStorage.getItem('sp-hoodie-flash-end')
    if (saved && +saved > Date.now()) return +saved
    const t = Date.now() + 3 * 24 * 60 * 60 * 1000
    localStorage.setItem('sp-hoodie-flash-end', String(t))
    return t
  })
  const [left, setLeft] = useState(end - Date.now())
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, end - Date.now())), 1000)
    return () => clearInterval(id)
  }, [end])
  const d = Math.floor(left / 86400000), h = Math.floor(left / 3600000) % 24, m = Math.floor(left / 60000) % 60, s = Math.floor(left / 1000) % 60
  return { d, h, m, s }
}

export default function Home() {
  const { products } = useStore()
  const [slide, setSlide] = useState(0)
  const { d, h, m, s } = useFlashDeadline()
  useEffect(() => { const id = setInterval(() => setSlide((x) => (x + 1) % HEROES.length), 5000); return () => clearInterval(id) }, [])
  const hero = HEROES[slide]
  const trending = products.filter((p) => p.badge === 'Trending')
  const offers = products.filter((p) => p.badge === 'Offer')
  const flash = products.filter((p) => p.badge === 'Flash')
  const recent = [...products].filter((p) => p.badge === 'New').concat(products.filter((p) => !p.badge)).slice(0, 8)
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <div>
      {/* Hero slider */}
      <section className={`${hero.bg} text-white`}>
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight max-w-xl">{hero.title}</h1>
          <p className="mt-3 text-white/80 text-lg">{hero.sub}</p>
          <Link to={hero.to} className="inline-block mt-6 bg-white text-stone-900 font-bold px-6 py-3 rounded-xl">{hero.cta}</Link>
          <div className="mt-8 flex gap-2">
            {HEROES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} aria-label={`স্লাইড ${i + 1}`} className={`h-2 rounded-full transition-all ${i === slide ? 'w-8 bg-white' : 'w-2 bg-white/50'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Category chips */}
      <section className="max-w-7xl mx-auto px-4 py-6 flex gap-2 overflow-x-auto">
        {['Men', 'Women', 'Unisex', 'Oversized', 'Zipper'].map((c) => (
          <Link key={c} to={`/shop?cat=${c}`} className="shrink-0 bg-white border border-stone-200 hover:border-orange-500 rounded-full px-5 py-2 font-semibold text-sm">{c === 'Men' ? 'পুরুষ' : c === 'Women' ? 'মহিলা' : c === 'Unisex' ? 'ইউনিসেক্স' : c === 'Oversized' ? 'ওভারসাইজড' : 'জিপার'}</Link>
        ))}
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold text-stone-900">এই সপ্তাহে ট্রেন্ডিং</h2>
          <Link to="/shop" className="text-orange-600 font-semibold text-sm">সব দেখুন →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{trending.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {/* Flash deals + countdown */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-red-600 text-white rounded-2xl p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-4 justify-between">
            <div>
              <h2 className="text-2xl font-bold">⚡ ফ্ল্যাশ ডিল</h2>
              <p className="text-white/80 text-sm mt-1">সীমিত সময়ের বিশেষ ছাড় — শেষ হওয়ার আগেই কিনুন</p>
            </div>
            <div className="flex gap-2 text-center">
              {[[d, 'দিন'], [h, 'ঘণ্টা'], [m, 'মিনিট'], [s, 'সেকেন্ড']].map(([v, l]) => (
                <div key={l} className="bg-white/15 rounded-lg px-3 py-2 min-w-14"><div className="text-xl font-bold">{pad(v)}</div><div className="text-xs">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
            {flash.map((p) => (
              <div key={p.id} className="bg-white rounded-xl overflow-hidden text-stone-900">
                <Link to={`/product/${p.id}`}><img src={p.image} alt={p.nameBn} loading="lazy" className="w-full h-40 object-cover" /></Link>
                <div className="p-3">
                  <p className="font-semibold text-sm leading-snug">{p.nameBn}</p>
                  <p className="mt-1"><span className="text-orange-600 font-bold">{formatTk(p.price)}</span> <span className="line-through text-stone-400 text-sm">{formatTk(p.oldPrice)}</span></p>
                  <Link to={`/product/${p.id}`} className="block mt-2 text-center bg-red-600 text-white text-sm font-semibold py-1.5 rounded-lg">এখনই কিনুন</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold text-stone-900">অফারের পণ্য</h2>
          <Link to="/shop?badge=Offer" className="text-orange-600 font-semibold text-sm">সব দেখুন →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{offers.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {/* Recent */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold text-stone-900">সাম্প্রতিক পণ্য</h2>
          <Link to="/shop" className="text-orange-600 font-semibold text-sm">সব দেখুন →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{recent.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            ['💵', 'ক্যাশ অন ডেলিভারি', 'পণ্য হাতে পেয়ে টাকা দিন'],
            ['↩️', 'সহজ রিটার্ন', '৭ দিনের মধ্যে সহজে বদল'],
            ['🚚', 'দ্রুত ডেলিভারি', 'ঢাকায় ২৪–৪৮ ঘণ্টা, জেলায় ২–৪ দিন'],
          ].map(([icon, t, d]) => (
            <div key={t} className="bg-white rounded-2xl p-5 shadow-sm text-center">
              <div className="text-3xl">{icon}</div>
              <p className="font-bold mt-2 text-stone-900">{t}</p>
              <p className="text-sm text-stone-500 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
