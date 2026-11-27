import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { formatTk } from '../data/products.js'

export default function Checkout() {
  const { cart, totals, placeOrder, lastOrder, settings } = useStore()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'COD', txnId: '' })
  const [err, setErr] = useState('')
  const [done, setDone] = useState(null)

  if (done) return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <div className="text-5xl">✅</div>
        <h1 className="text-2xl font-bold text-stone-900 mt-4">অর্ডার সফল হয়েছে!</h1>
        <p className="text-stone-600 mt-2">আপনার অর্ডার আইডি</p>
        <p className="text-2xl font-bold text-orange-600 mt-1">{done.id}</p>
        <p className="text-stone-600 mt-2">মোট: {formatTk(done.total)} • পেমেন্ট: {done.payment === 'COD' ? 'ক্যাশ অন ডেলিভারি' : done.payment}</p>
        <p className="text-sm text-stone-500 mt-2">অর্ডার আইডিটি সংরক্ষণ করুন — এটি দিয়ে অর্ডার ট্র্যাক করতে পারবেন।</p>
        <div className="flex gap-3 justify-center mt-6">
          <Link to={`/track?id=${done.id}`} className="bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl">অর্ডার ট্র্যাক করুন</Link>
          <Link to="/shop" className="border border-stone-300 font-bold px-5 py-2.5 rounded-xl">আরও কিনুন</Link>
        </div>
      </div>
    </div>
  )

  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">কার্ট খালি — চেকআউটের কিছু নেই</h1>
      <Link to="/shop" className="inline-block mt-4 bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">শপে যান</Link>
    </div>
  )

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) { setErr('নাম, ফোন ও ঠিকানা সবই দিতে হবে'); return }
    if (form.payment !== 'COD' && !form.txnId.trim()) { setErr('বিকাশ/নগদ পেমেন্টে ট্রানজাকশন আইডি দিতে হবে'); return }
    setDone(placeOrder(form))
  }
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-stone-900">চেকআউট</h1>
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <form onSubmit={submit} className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm space-y-4">
          <div>
            <label className="font-semibold text-sm">নাম *</label>
            <input value={form.name} onChange={(e) => set('name', e.target.value)} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" placeholder="আপনার নাম" />
          </div>
          <div>
            <label className="font-semibold text-sm">ফোন *</label>
            <input value={form.phone} onChange={(e) => set('phone', e.target.value)} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" placeholder="01XXXXXXXXX" />
          </div>
          <div>
            <label className="font-semibold text-sm">ঠিকানা *</label>
            <textarea value={form.address} onChange={(e) => set('address', e.target.value)} rows={3} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" placeholder="বাসা/রোড, এলাকা, জেলা" />
          </div>
          <div>
            <p className="font-semibold text-sm mb-2">পেমেন্ট পদ্ধতি</p>
            <div className="grid grid-cols-3 gap-2">
              {[['COD', 'ক্যাশ অন ডেলিভারি'], ['bKash', 'বিকাশ'], ['Nagad', 'নগদ']].map(([v, l]) => (
                <button type="button" key={v} onClick={() => set('payment', v)} className={`py-3 rounded-xl border font-semibold text-sm ${form.payment === v ? 'bg-orange-600 text-white border-orange-600' : 'bg-white border-stone-300'}`}>{l}</button>
              ))}
            </div>
            {form.payment !== 'COD' && (
              <div className="mt-3">
                <p className="text-sm text-stone-600">
                  {form.payment} নম্বর: {form.payment === 'bKash' ? (settings.bkash || 'শীঘ্রই আসছে') : (settings.nagad || 'শীঘ্রই আসছে')} — টাকা পাঠিয়ে নিচে ট্রানজাকশন আইডি দিন।
                </p>
                <input value={form.txnId} onChange={(e) => set('txnId', e.target.value)} className="mt-2 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" placeholder="ট্রানজাকশন আইডি" />
              </div>
            )}
          </div>
          {err && <p className="text-red-600 font-semibold text-sm">{err}</p>}
          <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3.5 rounded-xl">অর্ডার করুন — {formatTk(totals.total)}</button>
        </form>
        <div className="bg-white rounded-xl p-5 shadow-sm h-fit">
          <h2 className="font-bold text-lg text-stone-900">আপনার অর্ডার</h2>
          <div className="mt-3 space-y-2 text-sm">
            {cart.map((it) => <div key={it.key} className="flex justify-between"><span>{it.nameBn} × {it.qty}</span><span className="font-semibold">{formatTk(it.price * it.qty)}</span></div>)}
            <div className="flex justify-between border-t pt-2"><span>সাবটোটাল</span><span>{formatTk(totals.subtotal)}</span></div>
            {totals.discount > 0 && <div className="flex justify-between text-green-600"><span>ছাড়</span><span>−{formatTk(totals.discount)}</span></div>}
            <div className="flex justify-between"><span>ডেলিভারি</span><span>{totals.delivery === 0 ? 'ফ্রি' : formatTk(totals.delivery)}</span></div>
            <div className="flex justify-between font-bold text-base border-t pt-2"><span>মোট</span><span>{formatTk(totals.total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
