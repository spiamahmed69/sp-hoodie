import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { login, signup, loginWithGoogle } from '../lib/auth.js'

function Card({ title, sub, children }) {
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl p-7 shadow-sm">
        <h1 className="text-2xl font-bold text-stone-900 text-center">{title}</h1>
        <p className="text-stone-500 text-center text-sm mt-1">{sub}</p>
        {children}
      </div>
    </div>
  )
}

export function Login() {
  const { setUser } = useStore()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    try { const u = await login(email.trim(), password); setUser(u); nav(u.role === 'admin' ? '/admin' : '/account') }
    catch (e2) { setErr(e2.message) }
  }
  const google = async () => { try { const u = await loginWithGoogle(); setUser(u); nav('/account') } catch (e2) { setErr(e2.message) } }
  return (
    <Card title="লগইন" sub="আপনার অ্যাকাউন্টে ঢুকুন">
      <form onSubmit={submit} className="space-y-4 mt-6">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="ইমেইল" className="w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="পাসওয়ার্ড" className="w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" />
        {err && <p className="text-red-600 text-sm font-semibold">{err}</p>}
        <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl">লগইন</button>
      </form>
      <button onClick={google} className="w-full mt-3 border border-stone-300 font-semibold py-3 rounded-xl">Google দিয়ে লগইন</button>
      <p className="text-center text-sm text-stone-500 mt-4">অ্যাকাউন্ট নেই? <Link to="/signup" className="text-orange-600 font-semibold">সাইন আপ করুন</Link></p>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-4 text-xs text-amber-900">
        ডেমো অ্যাকাউন্ট — অ্যাডমিন: admin@sphoodie.com / admin123 • কাস্টমার: demo@sp.com / demo123
      </div>
    </Card>
  )
}

export function Signup() {
  const { setUser } = useStore()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    try { const u = await signup(name.trim(), email.trim(), password); setUser(u); nav('/account') }
    catch (e2) { setErr(e2.message) }
  }
  return (
    <Card title="সাইন আপ" sub="নতুন অ্যাকাউন্ট খুলুন">
      <form onSubmit={submit} className="space-y-4 mt-6">
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="আপনার নাম" className="w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="ইমেইল" className="w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" className="w-full border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:border-orange-500" />
        {err && <p className="text-red-600 text-sm font-semibold">{err}</p>}
        <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl">অ্যাকাউন্ট খুলুন</button>
      </form>
      <p className="text-center text-sm text-stone-500 mt-4">অ্যাকাউন্ট আছে? <Link to="/login" className="text-orange-600 font-semibold">লগইন করুন</Link></p>
    </Card>
  )
}
