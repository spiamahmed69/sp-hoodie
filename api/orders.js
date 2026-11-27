// Vercel serverless: POST /api/orders, GET /api/orders?id=SP-XXXXXX (demo, in-memory)
const orders = new Map()
const newId = () => 'SP-' + Math.floor(100000 + Math.random() * 900000)
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'POST') {
    const { name, phone, address, payment, txnId, items, total } = req.body || {}
    if (!name || !phone || !address) return res.status(400).json({ error: 'name, phone and address are required' })
    const id = newId()
    const order = { id, customer: name, phone, address, payment: payment || 'COD', txnId: txnId || '', items: items || [], total: total || 0, status: 'Placed', date: new Date().toISOString().slice(0, 10) }
    orders.set(id, order)
    return res.status(201).json(order)
  }
  if (req.method === 'GET') {
    const o = orders.get(req.query.id)
    if (!o) return res.status(404).json({ error: 'order not found' })
    return res.status(200).json(o)
  }
  res.status(405).json({ error: 'method not allowed' })
}
