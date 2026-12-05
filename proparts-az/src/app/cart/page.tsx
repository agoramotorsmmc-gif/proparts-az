'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/store'
import { products } from '@/lib/catalog-data'
import { formatCurrency } from '@/lib/utils'

export default function CartPage() {
  const { items, setQty, remove } = useCart()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const rows = items
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.productId) }))
    .filter((r) => r.product)

  const subtotal = rows.reduce((s, r) => s + (r.product!.price * r.qty), 0)
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + shipping

  if (!mounted) return null

  if (rows.length === 0) {
    return (
      <div className="container-app py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-steel-300 mx-auto mb-4" />
        <h1 className="text-xl font-bold mb-2">Your cart is empty</h1>
        <Link href="/catalog" className="btn-primary inline-block mt-4">Browse catalog</Link>
      </div>
    )
  }

  return (
    <div className="container-app py-8">
      <h1 className="text-2xl font-bold mb-6">Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {rows.map((r) => (
            <div key={r.productId} className="card p-4 flex items-center gap-4">
              <div className="w-16 h-16 bg-steel-100 dark:bg-steel-800 rounded flex items-center justify-center text-[10px] font-mono text-steel-400 shrink-0">
                {r.product!.sku}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{r.product!.title}</div>
                <div className="text-xs text-steel-500 font-mono">{r.product!.brand}</div>
              </div>
              <div className="flex items-center border border-steel-300 dark:border-steel-600 rounded-md">
                <button onClick={() => setQty(r.productId, Math.max(1, r.qty - 1))} className="p-1.5"><Minus className="w-3.5 h-3.5" /></button>
                <span className="w-8 text-center text-sm font-mono">{r.qty}</span>
                <button onClick={() => setQty(r.productId, r.qty + 1)} className="p-1.5"><Plus className="w-3.5 h-3.5" /></button>
              </div>
              <div className="font-bold text-primary-500 w-20 text-right">{formatCurrency(r.product!.price * r.qty)}</div>
              <button onClick={() => remove(r.productId)} className="p-2 text-steel-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="card p-5 h-fit space-y-3">
          <h2 className="font-semibold mb-2">Order Summary</h2>
          <div className="flex justify-between text-sm"><span className="text-steel-500">Subtotal</span><span className="font-mono">{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-steel-500">Shipping</span><span className="font-mono">{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span></div>
          <div className="flex justify-between font-bold pt-2 border-t border-steel-200 dark:border-steel-700"><span>Total</span><span className="font-mono">{formatCurrency(total)}</span></div>
          <Link href="/checkout" className="btn-primary w-full block text-center mt-2">Checkout</Link>
        </div>
      </div>
    </div>
  )
}
