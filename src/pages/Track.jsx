import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { formatTk } from '../data/products.js'

export default function Track() {
  const { orders, ORDER_STEPS, STEP_BN } = useStore()
  const [params] = useSearchParams()
  const [id, setId] = useState(params.get('id') || '')
  const [order, setOrder] = useState(() => orders.find((o) => o.id === (params.get('id') || '')) || null)
  const [msg, setMsg] = useState('')
  const search = (e) => {
    e.preventDefault()
    const o = orders.find((x) => x.id.trim().toUpperCase() === id.trim().toUpperCase())
    if (!o) { setOrder(null); setMsg('এই আইডির কোনো অর্ডার পাওয়া যায়নি — আইডিটি ঠিক আছে কি না দেখুন।') }
    else { setOrder(o); setMsg('') }
  }
  const idx = order ? ORDER_STEPS.indexOf(order.status) : -1
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-stone-900 text-center">অর্ডার ট্র্যাক করুন</h1>
      <p className="text-stone-500 text-center mt-1">অর্ডার আইডি দিন (যেমন SP-482913)</p>
      <form onSubmit={search} className="flex gap-2 mt-6">
        <input value={id} onChange={(e) => setId(e.target.value)} placeholder="SP-XXXXXX" className="flex-1 border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 uppercase" />
        <button className="bg-orange-600 text-white font-bold px-6 rounded-lg">ট্র্যাক</button>
      </form>
      {msg && <p className="text-red-600 font-semibold text-center mt-4">{msg}</p>}
      {order && (
        <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
          <div className="flex justify-between flex-wrap gap-2">
            <p className="font-bold text-lg">{order.id} {order.sample !== false && order.customer?.includes('নমুনা') ? <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">নমুনা অর্ডার</span> : null}</p>
            <p className="text-stone-500 text-sm">{order.date}</p>
          </div>
          <p className="text-stone-600 text-sm mt-1">ক্রেতা: {order.customer} • মোট: {formatTk(order.total)}</p>
          <div className="mt-6">
            {ORDER_STEPS.map((s, i) => (
              <div key={s} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= idx ? 'bg-green-600 text-white' : 'bg-stone-200 text-stone-500'}`}>{i <= idx ? '✓' : i + 1}</div>
                  {i < ORDER_STEPS.length - 1 && <div className={`w-0.5 flex-1 min-h-8 ${i < idx ? 'bg-green-600' : 'bg-stone-200'}`} />}
                </div>
                <p className={`pb-6 font-semibold ${i <= idx ? 'text-stone-900' : 'text-stone-400'}`}>{STEP_BN[s]}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-stone-500">বর্তমান অবস্থা: <span className="font-bold text-stone-800">{STEP_BN[order.status]}</span></p>
        </div>
      )}
      <div className="bg-white rounded-xl p-4 mt-6 text-sm text-stone-600">
        <p className="font-semibold text-stone-900">নমুনা অর্ডার আইডি (ডেমো)</p>
        <p className="mt-1">SP-482913 • SP-482914 • SP-482915 • SP-482916 — এগুলো দিয়ে ট্র্যাক পরীক্ষা করা যায়।</p>
      </div>
    </div>
  )
}
