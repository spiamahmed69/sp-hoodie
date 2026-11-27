// Smoke test: cart totals + coupon + delivery (node tests/cart.test.mjs)
import { cartSubtotal, couponDiscount, deliveryFee, cartTotals, newOrderId } from '../src/lib/cartMath.js'

let pass = 0, fail = 0
function check(name, got, want) {
  if (JSON.stringify(got) === JSON.stringify(want)) { pass++; console.log('PASS', name) }
  else { fail++; console.log('FAIL', name, 'got', got, 'want', want) }
}

const items = [{ price: 1450, qty: 2 }, { price: 950, qty: 1 }]
check('subtotal', cartSubtotal(items), 3850)
check('coupon SP10', couponDiscount(3850, 'SP10'), 385)
check('coupon invalid', couponDiscount(3850, 'NOPE'), 0)
check('delivery free over 2000', deliveryFee(3850, 3465), 0)
check('delivery 60 under 2000', deliveryFee(950, 950), 60)
check('delivery 0 empty cart', deliveryFee(0, 0), 0)
check('totals with SP10', cartTotals(items, 'SP10'), { subtotal: 3850, discount: 385, delivery: 0, total: 3465 })
check('totals no coupon small order', cartTotals([{ price: 950, qty: 1 }], ''), { subtotal: 950, discount: 0, delivery: 60, total: 1010 })
check('order id format', /^SP-\d{6}$/.test(newOrderId()), true)

console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
