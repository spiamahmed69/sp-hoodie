// SP Hoodie Shop — Express backend (demo data, in-memory orders).
// Run: cd backend && npm install && npm start   (port 4000 or $PORT)
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const PRODUCTS = [
  { id: 'hd-01', name: "Men's Neon Street Hoodie", nameBn: 'পুরুষদের নিয়ন স্ট্রিট হুডি', price: 1450, oldPrice: 1950, category: 'Men', stock: 24 },
  { id: 'hd-02', name: "Women's Charcoal Oversized Hoodie", nameBn: 'মহিলাদের চারকোল ওভারসাইজড হুডি', price: 1650, oldPrice: 2100, category: 'Oversized', stock: 18 },
  { id: 'hd-03', name: 'Black Zipper Hoodie', nameBn: 'কালো জিপার হুডি', price: 1750, oldPrice: 2200, category: 'Zipper', stock: 30 },
]
const orders = new Map()
const newId = () => 'SP-' + Math.floor(100000 + Math.random() * 900000)

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'sp-hoodie-backend' }))
app.get('/api/products', (req, res) => res.json(PRODUCTS))
app.post('/api/orders', (req, res) => {
  const { name, phone, address, payment, txnId, items, total } = req.body || {}
  if (!name || !phone || !address) return res.status(400).json({ error: 'name, phone and address are required' })
  const id = newId()
  const order = { id, customer: name, phone, address, payment: payment || 'COD', txnId: txnId || '', items: items || [], total: total || 0, status: 'Placed', date: new Date().toISOString().slice(0, 10) }
  orders.set(id, order)
  res.status(201).json(order)
})
app.get('/api/orders/:id', (req, res) => {
  const o = orders.get(req.params.id)
  if (!o) return res.status(404).json({ error: 'order not found' })
  res.json(o)
})
app.get('/api/track/:id', (req, res) => {
  const o = orders.get(req.params.id)
  if (!o) return res.status(404).json({ error: 'order not found' })
  res.json({ id: o.id, status: o.status, steps: ['Placed', 'Packed', 'Shipped', 'Delivered'] })
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`SP Hoodie backend on http://localhost:${port}`))
