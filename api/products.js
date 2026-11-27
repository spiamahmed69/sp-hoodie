// Vercel serverless: GET /api/products (demo data mirrors backend/server.js)
const PRODUCTS = [
  { id: 'hd-01', name: "Men's Neon Street Hoodie", nameBn: 'পুরুষদের নিয়ন স্ট্রিট হুডি', price: 1450, oldPrice: 1950, category: 'Men', stock: 24 },
  { id: 'hd-02', name: "Women's Charcoal Oversized Hoodie", nameBn: 'মহিলাদের চারকোল ওভারসাইজড হুডি', price: 1650, oldPrice: 2100, category: 'Oversized', stock: 18 },
  { id: 'hd-03', name: 'Black Zipper Hoodie', nameBn: 'কালো জিপার হুডি', price: 1750, oldPrice: 2200, category: 'Zipper', stock: 30 },
]
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.status(200).json(PRODUCTS)
}
