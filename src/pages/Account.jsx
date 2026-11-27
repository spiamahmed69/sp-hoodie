import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { formatTk } from '../data/products.js'

export default function Account() {
  const { user, orders } = useStore()
  if (!user) return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">আমার অ্যাকাউন্ট দেখতে লগইন করুন</h1>
      <Link to="/login" className="inline-block mt-4 bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">লগইন</Link>
    </div>
  )
  const mine = orders.filter((o) => o.customer === user.name || o.customer?.includes(user.name.split(' ')[0]))
  const show = mine.length ? mine : orders.filter((o) => o.sample === false)
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-stone-900">আমার অ্যাকাউন্ট</h1>
      <p className="text-stone-600 mt-1">{user.name} • {user.email} • {user.role === 'admin' ? 'অ্যাডমিন' : 'কাস্টমার'}</p>
      <h2 className="text-xl font-bold mt-8 mb-3">আমার অর্ডার</h2>
      {show.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-stone-500">এখনো কোনো অর্ডার নেই। <Link to="/shop" className="text-orange-600 font-semibold">শপে যান →</Link></div>
      ) : (
        <div className="space-y-3">
          {show.map((o) => (
            <div key={o.id} className="bg-white rounded-xl p-4 shadow-sm flex flex-wrap gap-3 items-center justify-between">
              <div>
                <p className="font-bold">{o.id} {o.customer?.includes('নমুনা') && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">নমুনা অর্ডার</span>}</p>
                <p className="text-sm text-stone-500">{o.date} • {o.items?.length || o.items}টি পণ্য • {formatTk(o.total)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">{o.status}</span>
                <Link to={`/track?id=${o.id}`} className="text-orange-600 font-semibold text-sm">ট্র্যাক →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
