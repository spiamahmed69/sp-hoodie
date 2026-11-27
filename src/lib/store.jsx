import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTS, SAMPLE_ORDERS } from '../data/products.js'
import { cartTotals } from './cartMath.js'
import { getDemoUser } from './auth.js'
import { firebaseConfigured, db } from './firebase.js'
import { collection, getDocs } from 'firebase/firestore'

const StoreCtx = createContext(null)

const ORDER_STEPS = ['Placed', 'Packed', 'Shipped', 'Delivered']
const STEP_BN = { Placed: 'অর্ডার হয়েছে', Packed: 'প্যাক করা হয়েছে', Shipped: 'পাঠানো হয়েছে', Delivered: 'ডেলিভারি হয়েছে' }

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('sp-hoodie-cart')) || [] } catch { return [] } })
  const [coupon, setCoupon] = useState('')
  const [user, setUser] = useState(() => getDemoUser())
  const [orders, setOrders] = useState(() => { try { return JSON.parse(localStorage.getItem('sp-hoodie-orders')) || SAMPLE_ORDERS } catch { return SAMPLE_ORDERS } })
  const [customProducts, setCustomProducts] = useState(() => { try { return JSON.parse(localStorage.getItem('sp-hoodie-products')) || [] } catch { return [] } })
  const [settings, setSettings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sp-hoodie-settings')) || { bkash: '', nagad: '', deliveryCharge: 60, freeOver: 2000 } } catch { return { bkash: '', nagad: '', deliveryCharge: 60, freeOver: 2000 } }
  })
  const [products, setProducts] = useState(PRODUCTS)
  const [lastOrder, setLastOrder] = useState(null)

  useEffect(() => { localStorage.setItem('sp-hoodie-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('sp-hoodie-orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { localStorage.setItem('sp-hoodie-products', JSON.stringify(customProducts)) }, [customProducts])
  useEffect(() => { localStorage.setItem('sp-hoodie-settings', JSON.stringify(settings)) }, [settings])

  // When Firebase is configured, prefer Firestore products (fallback: local data).
  useEffect(() => {
    if (!firebaseConfigured || !db) return
    getDocs(collection(db, 'products')).then((snap) => {
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      if (rows.length) setProducts(rows)
    }).catch(() => {})
  }, [])

  const allProducts = useMemo(() => [...customProducts, ...products], [customProducts, products])
  const totals = useMemo(() => cartTotals(cart, coupon), [cart, coupon])

  const addToCart = (product, size, color, qty = 1) => {
    const key = `${product.id}|${size}|${color}`
    setCart((c) => {
      const ex = c.find((i) => i.key === key)
      if (ex) return c.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...c, { key, id: product.id, name: product.name, nameBn: product.nameBn, price: product.price, image: product.image, size, color, qty }]
    })
  }
  const updateQty = (key, qty) => setCart((c) => qty <= 0 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty } : i)))
  const removeItem = (key) => setCart((c) => c.filter((i) => i.key !== key))
  const clearCart = () => setCart([])

  const placeOrder = (info) => {
    const id = 'SP-' + Math.floor(100000 + Math.random() * 900000)
    const order = { id, customer: info.name, phone: info.phone, address: info.address, payment: info.payment, txnId: info.txnId || '', items: cart, ...totals, status: 'Placed', date: new Date().toISOString().slice(0, 10), sample: false }
    setOrders((o) => [order, ...o])
    setLastOrder(order)
    clearCart()
    return order
  }
  const updateOrderStatus = (id, status) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)))
  const addProduct = (p) => setCustomProducts((c) => [{ ...p, id: 'hd-' + Date.now() }, ...c])
  const updateProduct = (id, patch) => {
    setCustomProducts((c) => c.map((p) => (p.id === id ? { ...p, ...patch } : p)))
    setProducts((c) => c.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }
  const deleteProduct = (id) => { setCustomProducts((c) => c.filter((p) => p.id !== id)); setProducts((c) => c.filter((p) => p.id !== id)) }

  const value = { cart, addToCart, updateQty, removeItem, clearCart, coupon, setCoupon, totals, user, setUser, orders, placeOrder, updateOrderStatus, lastOrder, setLastOrder, products: allProducts, addProduct, updateProduct, deleteProduct, settings, setSettings, ORDER_STEPS, STEP_BN, firebaseConfigured }
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
