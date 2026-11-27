// Auth — Firebase when configured, demo localStorage auth otherwise.
// Demo accounts (CHANGE BEFORE LIVE USE):
//   admin:    admin@sphoodie.com / admin123
//   customer: demo@sp.com / demo123
import { auth, firebaseConfigured } from './firebase.js'
import {
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, signOut as fbSignOut,
  onAuthStateChanged,
} from 'firebase/auth'

const KEY = 'sp-hoodie-user'
const DEMO_USERS = [
  { email: 'admin@sphoodie.com', password: 'admin123', name: 'SP Hoodie অ্যাডমিন', role: 'admin' },
  { email: 'demo@sp.com', password: 'demo123', name: 'ডেমো কাস্টমার', role: 'customer' },
]

export function getDemoUser() {
  try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
}
function setDemoUser(u) {
  if (u) localStorage.setItem(KEY, JSON.stringify(u))
  else localStorage.removeItem(KEY)
}

export async function login(email, password) {
  if (firebaseConfigured) {
    const r = await signInWithEmailAndPassword(auth, email, password)
    return { email: r.user.email, name: r.user.displayName || r.user.email, role: email === 'admin@sphoodie.com' ? 'admin' : 'customer', uid: r.user.uid }
  }
  const u = DEMO_USERS.find((x) => x.email === email && x.password === password)
  if (!u) throw new Error('ভুল ইমেইল বা পাসওয়ার্ড (ডেমো মোড)')
  const user = { email: u.email, name: u.name, role: u.role }
  setDemoUser(user)
  return user
}

export async function signup(name, email, password) {
  if (firebaseConfigured) {
    const r = await createUserWithEmailAndPassword(auth, email, password)
    return { email: r.user.email, name, role: 'customer', uid: r.user.uid }
  }
  if (DEMO_USERS.some((x) => x.email === email) || getDemoUser()?.email === email) throw new Error('এই ইমেইল দিয়ে অ্যাকাউন্ট আছে (ডেমো মোড)')
  const user = { email, name, role: 'customer' }
  setDemoUser(user)
  return user
}

export async function loginWithGoogle() {
  if (!firebaseConfigured) throw new Error('Google সাইন-ইন শুধু Firebase চালু থাকলে কাজ করে')
  const r = await signInWithPopup(auth, new GoogleAuthProvider())
  return { email: r.user.email, name: r.user.displayName || r.user.email, role: 'customer', uid: r.user.uid }
}

export async function logout() {
  if (firebaseConfigured) await fbSignOut(auth)
  setDemoUser(null)
}

export function watchAuth(cb) {
  if (firebaseConfigured) return onAuthStateChanged(auth, (u) => cb(u ? { email: u.email, name: u.displayName || u.email, role: 'customer', uid: u.uid } : null))
  cb(getDemoUser())
  return () => {}
}
