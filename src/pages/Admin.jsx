import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { formatTk, CATEGORIES, SIZES } from '../data/products.js'
import { uploadImage } from '../lib/imgbb.js'

const TABS = [['dashboard', 'ড্যাশবোর্ড'], ['orders', 'অর্ডার'], ['products', 'পণ্য'], ['customers', 'কাস্টমার'], ['settings', 'সেটিংস']]

// Simple inline SVG bar chart from demo order totals
function SalesChart({ orders }) {
  const days = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র']
  const vals = [4200, 6100, 3800, 5400, 7200, 2900, 4800]
  const max = Math.max(...vals)
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h3 className="font-bold text-stone-900">সাপ্তাহিক বিক্রি (ডেমো তথ্য)</h3>
      <svg viewBox="0 0 560 220" className="w-full mt-4">
        {vals.map((v, i) => {
          const h = (v / max) * 150
          return (
            <g key={i}>
              <rect x={20 + i * 76} y={170 - h} width={44} height={h} rx={6} fill={i === 4 ? '#ea580c' : '#e7e5e4'} />
              <text x={42 + i * 76} y={190} textAnchor="middle" fontSize="12" fill="#78716c">{days[i]}</text>
              <text x={42 + i * 76} y={160 - h} textAnchor="middle" fontSize="11" fill="#1c1917">{formatTk(v)}</text>
            </g>
          )
        })}
        <line x1="10" y1="170" x2="550" y2="170" stroke="#e7e5e4" />
      </svg>
      <p className="text-xs text-stone-500 mt-1">মোট অর্ডার: {orders.length}টি (নমুনা তথ্যসহ)</p>
    </div>
  )
}

function ProductForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || { name: '', nameBn: '', price: '', oldPrice: '', category: 'Men', sizes: ['M', 'L', 'XL'], stock: 10, image: '', colors: ['কালো'], badge: 'New', rating: 4.5, reviews: 0, desc: '' })
  const [msg, setMsg] = useState('')
  const [uploading, setUploading] = useState(false)
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const toggleSize = (s) => set('sizes', f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s])
  const doUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const r = await uploadImage(file)
    setUploading(false)
    if (r.ok) { set('image', r.url); setMsg('ছবি আপলোড হয়েছে ✓') } else setMsg(r.message)
  }
  const save = (e) => {
    e.preventDefault()
    if (!f.nameBn || !f.price) { setMsg('নাম ও দাম দিতে হবে'); return }
    onSave({ ...f, price: +f.price, oldPrice: +f.oldPrice || null, stock: +f.stock, name: f.name || f.nameBn, image: f.image || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80&auto=format&fit=crop' })
  }
  return (
    <form onSubmit={save} className="bg-white rounded-xl p-5 shadow-sm space-y-3 mt-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <input value={f.nameBn} onChange={(e) => set('nameBn', e.target.value)} placeholder="বাংলা নাম *" className="border border-stone-300 rounded-lg px-3 py-2 outline-none" />
        <input value={f.name} onChange={(e) => set('name', e.target.value)} placeholder="English name" className="border border-stone-300 rounded-lg px-3 py-2 outline-none" />
        <input value={f.price} onChange={(e) => set('price', e.target.value)} type="number" placeholder="দাম (৳) *" className="border border-stone-300 rounded-lg px-3 py-2 outline-none" />
        <input value={f.oldPrice} onChange={(e) => set('oldPrice', e.target.value)} type="number" placeholder="পুরোনো দাম (৳)" className="border border-stone-300 rounded-lg px-3 py-2 outline-none" />
        <select value={f.category} onChange={(e) => set('category', e.target.value)} className="border border-stone-300 rounded-lg px-3 py-2">{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <input value={f.stock} onChange={(e) => set('stock', e.target.value)} type="number" placeholder="স্টক" className="border border-stone-300 rounded-lg px-3 py-2 outline-none" />
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        <span className="font-semibold text-sm">সাইজ:</span>
        {SIZES.map((s) => <button type="button" key={s} onClick={() => toggleSize(s)} className={`px-3 py-1.5 rounded-lg border text-sm font-semibold ${f.sizes.includes(s) ? 'bg-stone-900 text-white' : 'bg-white'}`}>{s}</button>)}
      </div>
      <div className="flex gap-2">
        <input value={f.image} onChange={(e) => set('image', e.target.value)} placeholder="ছবির URL" className="flex-1 border border-stone-300 rounded-lg px-3 py-2 outline-none" />
        <label className="bg-stone-900 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer flex items-center">
          {uploading ? 'আপলোড হচ্ছে…' : 'ছবি আপলোড (ImgBB)'}
          <input type="file" accept="image/*" className="hidden" onChange={doUpload} />
        </label>
      </div>
      <textarea value={f.desc} onChange={(e) => set('desc', e.target.value)} rows={2} placeholder="বিবরণ" className="w-full border border-stone-300 rounded-lg px-3 py-2 outline-none" />
      {msg && <p className="text-sm font-semibold text-amber-700">{msg}</p>}
      <div className="flex gap-2">
        <button className="bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl">সংরক্ষণ করুন</button>
        <button type="button" onClick={onCancel} className="border border-stone-300 font-bold px-5 py-2.5 rounded-xl">বাতিল</button>
      </div>
    </form>
  )
}

export default function Admin() {
  const { user, orders, products, updateOrderStatus, addProduct, updateProduct, deleteProduct, settings, setSettings } = useStore()
  const [tab, setTab] = useState('dashboard')
  const [editing, setEditing] = useState(null)
  const [adding, setAdding] = useState(false)
  const [saved, setSaved] = useState('')

  const stats = useMemo(() => ({
    revenue: orders.reduce((s, o) => s + (o.total || 0), 0),
    orders: orders.length,
    customers: new Set(orders.map((o) => o.customer)).size,
    products: products.length,
  }), [orders, products])

  if (!user || user.role !== 'admin') return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">অ্যাডমিন প্যানেল — শুধু অ্যাডমিনের জন্য</h1>
      <p className="text-stone-500 mt-2">অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।</p>
      <Link to="/login" className="inline-block mt-4 bg-orange-600 text-white font-bold px-6 py-3 rounded-xl">লগইন</Link>
      <p className="text-xs text-stone-500 mt-3">ডেমো অ্যাডমিন: admin@sphoodie.com / admin123</p>
    </div>
  )

  const customers = [...new Map(orders.map((o) => [o.customer, o])).values()]

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-stone-900 text-stone-300 shrink-0">
        <div className="p-5">
          <p className="text-white font-bold text-lg">SP Hoodie</p>
          <p className="text-xs text-stone-400">অ্যাডমিন প্যানেল</p>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`w-full text-left px-4 py-2.5 rounded-lg font-semibold text-sm ${tab === k ? 'bg-orange-600 text-white' : 'hover:bg-stone-800'}`}>{l}</button>
          ))}
          <Link to="/" className="block px-4 py-2.5 rounded-lg text-sm hover:bg-stone-800">← সাইট দেখুন</Link>
        </nav>
        <p className="p-4 text-xs text-stone-500">লগইন: {user.name}</p>
      </aside>

      {/* Main */}
      <div className="flex-1 bg-stone-100 min-w-0">
        <div className="bg-white shadow-sm px-4 md:px-6 py-4 flex items-center gap-3">
          <h1 className="text-xl font-bold text-stone-900">{TABS.find(([k]) => k === tab)?.[1]}</h1>
          <span className="ml-auto text-sm text-stone-500">ডেমো মোড — নমুনা তথ্য</span>
          <div className="md:hidden flex gap-1 overflow-x-auto">
            {TABS.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`px-2 py-1 rounded text-xs font-semibold ${tab === k ? 'bg-orange-600 text-white' : 'bg-stone-200'}`}>{l}</button>)}
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-5">
          {tab === 'dashboard' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  ['মোট আয়', formatTk(stats.revenue)],
                  ['অর্ডার', stats.orders + 'টি'],
                  ['কাস্টমার', stats.customers + ' জন'],
                  ['পণ্য', stats.products + 'টি'],
                ].map(([l, v]) => (
                  <div key={l} className="bg-white rounded-2xl p-5 shadow-sm">
                    <p className="text-sm text-stone-500">{l}</p>
                    <p className="text-2xl font-bold text-stone-900 mt-1">{v}</p>
                  </div>
                ))}
              </div>
              <SalesChart orders={orders} />
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-stone-900 mb-3">সাম্প্রতিক অর্ডার</h3>
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id} className="flex justify-between py-2 border-b last:border-0 text-sm">
                      <span>{o.id} — {o.customer}</span><span className="font-semibold">{formatTk(o.total)}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-stone-900 mb-3">সাম্প্রতিক কার্যকলাপ</h3>
                  <ul className="space-y-3 text-sm">
                    <li><span className="text-green-600 font-bold">●</span> নতুন অর্ডার SP-482916 এসেছে</li>
                    <li><span className="text-orange-600 font-bold">●</span> SP-482915 প্যাক করা হয়েছে</li>
                    <li><span className="text-blue-600 font-bold">●</span> ফ্ল্যাশ ডিল শুরু হয়েছে</li>
                    <li><span className="text-stone-400 font-bold">●</span> নতুন কাস্টমার সাইন আপ করেছে</li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {tab === 'orders' && (
            <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead><tr className="text-left border-b text-stone-500"><th className="p-4">অর্ডার</th><th className="p-4">ক্রেতা</th><th className="p-4">মোট</th><th className="p-4">তারিখ</th><th className="p-4">অবস্থা</th></tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b last:border-0">
                      <td className="p-4 font-semibold">{o.id}</td>
                      <td className="p-4">{o.customer}</td>
                      <td className="p-4">{formatTk(o.total)}</td>
                      <td className="p-4">{o.date}</td>
                      <td className="p-4">
                        <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)} className="border border-stone-300 rounded-lg px-2 py-1.5">
                          {['Placed', 'Packed', 'Shipped', 'Delivered'].map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'products' && (
            <div>
              <button onClick={() => { setAdding(true); setEditing(null) }} className="bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl">+ নতুন পণ্য যোগ করুন</button>
              {adding && <ProductForm onSave={(p) => { addProduct(p); setAdding(false) }} onCancel={() => setAdding(false)} />}
              {editing && <ProductForm initial={editing} onSave={(p) => { updateProduct(editing.id, p); setEditing(null) }} onCancel={() => setEditing(null)} />}
              <div className="bg-white rounded-2xl shadow-sm overflow-x-auto mt-4">
                <table className="w-full text-sm min-w-[640px]">
                  <thead><tr className="text-left border-b text-stone-500"><th className="p-4">পণ্য</th><th className="p-4">দাম</th><th className="p-4">স্টক</th><th className="p-4">ক্যাটাগরি</th><th className="p-4">কাজ</th></tr></thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b last:border-0">
                        <td className="p-4 flex items-center gap-3"><img src={p.image} alt="" className="w-10 h-10 object-cover rounded" /><span className="font-semibold">{p.nameBn}</span></td>
                        <td className="p-4">{formatTk(p.price)}</td>
                        <td className="p-4">{p.stock}</td>
                        <td className="p-4">{p.category}</td>
                        <td className="p-4 space-x-2">
                          <button onClick={() => { setEditing(p); setAdding(false) }} className="text-blue-600 font-semibold">এডিট</button>
                          <button onClick={() => { if (confirm('পণ্যটি মুছবেন?')) deleteProduct(p.id) }} className="text-red-600 font-semibold">মুছুন</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'customers' && (
            <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
              <table className="w-full text-sm min-w-[480px]">
                <thead><tr className="text-left border-b text-stone-500"><th className="p-4">নাম</th><th className="p-4">সর্বশেষ অর্ডার</th><th className="p-4">মোট</th></tr></thead>
                <tbody>
                  {customers.map((o) => (
                    <tr key={o.customer} className="border-b last:border-0">
                      <td className="p-4 font-semibold">{o.customer}</td>
                      <td className="p-4">{o.id}</td>
                      <td className="p-4">{formatTk(o.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-stone-500 p-4">ডেমো মোডে কাস্টমার তালিকা অর্ডার থেকে নেওয়া হয়েছে।</p>
            </div>
          )}

          {tab === 'settings' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm max-w-xl space-y-4">
              <div>
                <label className="font-semibold text-sm">বিকাশ নম্বর</label>
                <input value={settings.bkash} onChange={(e) => setSettings({ ...settings, bkash: e.target.value })} placeholder="01XXXXXXXXX" className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none" />
              </div>
              <div>
                <label className="font-semibold text-sm">নগদ নম্বর</label>
                <input value={settings.nagad} onChange={(e) => setSettings({ ...settings, nagad: e.target.value })} placeholder="01XXXXXXXXX" className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none" />
              </div>
              <div>
                <label className="font-semibold text-sm">ডেলিভারি চার্জ (৳)</label>
                <input value={settings.deliveryCharge} onChange={(e) => setSettings({ ...settings, deliveryCharge: +e.target.value || 0 })} type="number" className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none" />
              </div>
              <div>
                <label className="font-semibold text-sm">ফ্রি ডেলিভারি — এই পরিমাণের বেশি (৳)</label>
                <input value={settings.freeOver} onChange={(e) => setSettings({ ...settings, freeOver: +e.target.value || 0 })} type="number" className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none" />
              </div>
              <button onClick={() => setSaved('সেটিংস সংরক্ষণ হয়েছে ✓ (ডেমো মোডে localStorage-এ)')} className="bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl">সংরক্ষণ করুন</button>
              {saved && <p className="text-green-600 font-semibold text-sm">{saved}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
