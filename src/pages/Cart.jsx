import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { formatTk } from '../data/products.js'

export default function Cart() {
  const { cart, updateQty, removeItem, coupon, setCoupon, totals } = useStore()
  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-stone-900">আপনার কার্ট খালি</h1>
      <p className="text-stone-500 mt-2">পছন্দের হুডি যোগ করে আবার আসুন।</p>
      <Link to="/shop" className="inline-block mt-6 bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">শপে যান</Link>
    </div>
  )
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900">কার্ট</h1>
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-3">
          {cart.map((it) => (
            <div key={it.key} className="bg-white rounded-xl p-4 flex gap-4 shadow-sm">
              <img src={it.image} alt={it.nameBn} className="w-24 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <p className="font-semibold text-stone-900">{it.nameBn}</p>
                <p className="text-sm text-stone-500">সাইজ: {it.size} • রঙ: {it.color}</p>
                <p className="text-orange-600 font-bold mt-1">{formatTk(it.price)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-stone-300 rounded-lg">
                    <button onClick={() => updateQty(it.key, it.qty - 1)} className="px-2.5 py-1 font-bold">−</button>
                    <span className="px-2 font-semibold text-sm">{it.qty}</span>
                    <button onClick={() => updateQty(it.key, it.qty + 1)} className="px-2.5 py-1 font-bold">+</button>
                  </div>
                  <button onClick={() => removeItem(it.key)} className="text-red-600 text-sm font-semibold">সরান</button>
                </div>
              </div>
              <p className="font-bold text-stone-900">{formatTk(it.price * it.qty)}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm h-fit">
          <h2 className="font-bold text-lg text-stone-900">অর্ডার সারসংক্ষেপ</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>সাবটোটাল</span><span className="font-semibold">{formatTk(totals.subtotal)}</span></div>
            <div className="flex gap-2 mt-2">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="কুপন কোড (SP10)" className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-sm outline-none uppercase" />
            </div>
            {totals.discount > 0 && <div className="flex justify-between text-green-600"><span>কুপন ছাড় (SP10)</span><span className="font-semibold">−{formatTk(totals.discount)}</span></div>}
            <div className="flex justify-between"><span>ডেলিভারি</span><span className="font-semibold">{totals.delivery === 0 ? 'ফ্রি' : formatTk(totals.delivery)}</span></div>
            <div className="flex justify-between border-t pt-2 font-bold text-base"><span>মোট</span><span>{formatTk(totals.total)}</span></div>
          </div>
          <p className="text-xs text-stone-500 mt-2">৳২০০০-এর বেশি অর্ডারে ডেলিভারি ফ্রি। কুপন SP10 = ১০% ছাড়।</p>
          <Link to="/checkout" className="block text-center mt-4 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl">চেকআউট করুন</Link>
        </div>
      </div>
    </div>
  )
}
