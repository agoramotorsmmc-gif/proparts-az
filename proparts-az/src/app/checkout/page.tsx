'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, ShieldCheck } from 'lucide-react'
import { useCart } from '@/lib/store'
import { products } from '@/lib/catalog-data'
import { formatCurrency } from '@/lib/utils'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, clear } = useCart()
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  useEffect(() => setMounted(true), [])

  const rows = items.map((i) => ({ ...i, product: products.find((p) => p.id === i.productId) })).filter((r) => r.product)
  const total = rows.reduce((s, r) => s + r.product!.price * r.qty, 0)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: rows.map((r) => ({ id: r.productId, qty: r.qty, price: r.product!.price })) }),
    })
    await res.json()
    setLoading(false)
    clear()
    router.push('/account/orders?success=1')
  }

  if (!mounted) return null

  return (
    <div className="container-app py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <form onSubmit={submit} className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="card p-5 space-y-3">
            <h2 className="font-semibold">Shipping Address</h2>
            <input required placeholder="Full name" className="input-base" />
            <input required placeholder="Street address" className="input-base" />
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="City" className="input-base" />
              <input required placeholder="ZIP code" className="input-base" />
            </div>
          </div>
          <div className="card p-5 space-y-3">
            <h2 className="font-semibold flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary-400" /> Payment (test mode)</h2>
            <input required placeholder="4242 4242 4242 4242" className="input-base font-mono" defaultValue="4242 4242 4242 4242" />
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="MM/YY" className="input-base font-mono" defaultValue="12/28" />
              <input required placeholder="CVC" className="input-base font-mono" defaultValue="123" />
            </div>
          </div>
        </div>

        <div className="card p-5 h-fit space-y-3">
          <h2 className="font-semibold mb-2">Order Summary</h2>
          {rows.map((r) => (
            <div key={r.productId} className="flex justify-between text-sm">
              <span className="text-steel-600 dark:text-steel-400">{r.product!.title} × {r.qty}</span>
              <span className="font-mono">{formatCurrency(r.product!.price * r.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold pt-2 border-t border-steel-200 dark:border-steel-700">
            <span>Total</span><span className="font-mono">{formatCurrency(total)}</span>
          </div>
          <button type="submit" disabled={loading || rows.length === 0} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Place Order
          </button>
          <p className="text-xs text-steel-400 text-center">Mock payment — no real charge. Add STRIPE_SECRET_KEY for live checkout.</p>
        </div>
      </form>
    </div>
  )
}
