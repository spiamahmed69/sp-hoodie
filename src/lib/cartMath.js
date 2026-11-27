// Pure cart maths — shared by the store and the smoke test.
export const DELIVERY_CHARGE = 60
export const FREE_DELIVERY_OVER = 2000
export const COUPONS = { SP10: 0.10 }

export function cartSubtotal(items) {
  return items.reduce((s, it) => s + it.price * it.qty, 0)
}
export function couponDiscount(subtotal, code) {
  const rate = COUPONS[(code || '').trim().toUpperCase()]
  return rate ? Math.round(subtotal * rate) : 0
}
export function deliveryFee(subtotal, afterDiscount) {
  if (subtotal === 0) return 0
  return afterDiscount >= FREE_DELIVERY_OVER ? 0 : DELIVERY_CHARGE
}
export function cartTotals(items, code) {
  const subtotal = cartSubtotal(items)
  const discount = couponDiscount(subtotal, code)
  const delivery = deliveryFee(subtotal, subtotal - discount)
  return { subtotal, discount, delivery, total: subtotal - discount + delivery }
}
export function newOrderId() {
  return 'SP-' + Math.floor(100000 + Math.random() * 900000)
}
