import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { logout } from '../lib/auth.js'

export default function Header() {
  const { cart, user, setUser, firebaseConfigured } = useStore()
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const count = cart.reduce((s, i) => s + i.qty, 0)
  const doLogout = async () => { await logout(); setUser(null); nav('/') }
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {!firebaseConfigured && (
        <div className="bg-amber-100 text-amber-900 text-center text-sm py-1.5 px-3">
          ডেমো মোড — Firebase / ImgBB এখনো বসানো হয়নি। আসল তথ্য দিতে .env-এ চাবি বসান।
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 py-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center text-xl font-bold">SP</span>
          <span className="leading-tight">
            <span className="block font-bold text-lg text-stone-900">SP Hoodie Shop</span>
            <span className="block text-xs text-stone-500">এসপি হুডি শপ</span>
          </span>
        </Link>
        <form className="hidden md:flex flex-1 max-w-md" onSubmit={(e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`) }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="হুডি খুঁজুন…" className="w-full border border-stone-300 rounded-l-lg px-3 py-2 text-sm outline-none focus:border-orange-500" />
          <button className="bg-orange-600 text-white px-4 rounded-r-lg text-sm font-semibold">খুঁজুন</button>
        </form>
        <nav className="ml-auto flex items-center gap-1 sm:gap-3 text-sm font-medium">
          <NavLink to="/" className="px-2 py-1 rounded hover:text-orange-600">হোম</NavLink>
          <NavLink to="/shop" className="px-2 py-1 rounded hover:text-orange-600">শপ</NavLink>
          <NavLink to="/track" className="px-2 py-1 rounded hover:text-orange-600 hidden sm:inline">ট্র্যাক</NavLink>
          <Link to="/cart" className="relative px-2 py-1 rounded hover:text-orange-600">🛒 কার্ট
            {count > 0 && <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center">{count}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/account" className="px-2 py-1 rounded hover:text-orange-600 hidden sm:inline">{user.name}</Link>
              {user.role === 'admin' && <Link to="/admin" className="px-2 py-1 rounded bg-stone-900 text-white text-xs">অ্যাডমিন</Link>}
              <button onClick={doLogout} className="px-2 py-1 rounded hover:text-orange-600">লগআউট</button>
            </>
          ) : (
            <Link to="/login" className="px-3 py-1.5 rounded-lg bg-orange-600 text-white font-semibold">লগইন</Link>
          )}
        </nav>
      </div>
      <div className="bg-stone-900 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto whitespace-nowrap">
          <Link to="/shop?cat=Men" className="hover:text-orange-300">পুরুষ</Link>
          <Link to="/shop?cat=Women" className="hover:text-orange-300">মহিলা</Link>
          <Link to="/shop?cat=Unisex" className="hover:text-orange-300">ইউনিসেক্স</Link>
          <Link to="/shop?cat=Oversized" className="hover:text-orange-300">ওভারসাইজড</Link>
          <Link to="/shop?cat=Zipper" className="hover:text-orange-300">জিপার</Link>
          <Link to="/shop?badge=Flash" className="text-orange-300 font-semibold">⚡ ফ্ল্যাশ ডিল</Link>
          <span className="ml-auto hidden md:inline text-stone-300">ক্যাশ অন ডেলিভারি সারা দেশে</span>
        </div>
      </div>
    </header>
  )
}
