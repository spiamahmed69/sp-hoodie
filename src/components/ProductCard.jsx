import { Link } from 'react-router-dom'
import { discountPct, formatTk } from '../data/products.js'

export default function ProductCard({ p }) {
  const pct = discountPct(p)
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <Link to={`/product/${p.id}`} className="relative block">
        <img src={p.image} alt={p.nameBn} loading="lazy" className="w-full h-56 object-cover" />
        {pct > 0 && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">-{pct}%</span>}
        {p.badge && <span className="absolute top-2 right-2 bg-stone-900 text-white text-xs px-2 py-1 rounded-full">{p.badge}</span>}
      </Link>
      <div className="p-3 flex flex-col flex-1">
        <Link to={`/product/${p.id}`} className="font-semibold text-stone-900 hover:text-orange-600 leading-snug">{p.nameBn}</Link>
        <p className="text-xs text-stone-500 mt-0.5">{p.name}</p>
        <p className="text-sm text-amber-500 mt-1">★ {p.rating} <span className="text-stone-400">({p.reviews} রিভিউ)</span></p>
        <div className="mt-auto pt-2 flex items-baseline gap-2">
          <span className="text-orange-600 font-bold text-lg">{formatTk(p.price)}</span>
          {p.oldPrice && <span className="text-stone-400 line-through text-sm">{formatTk(p.oldPrice)}</span>}
        </div>
        <Link to={`/product/${p.id}`} className="mt-2 text-center bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 rounded-lg text-sm">এখনই কিনুন</Link>
      </div>
    </div>
  )
}
