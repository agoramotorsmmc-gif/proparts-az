'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, Package } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

const orders = [
  { id: 'ord_9f2a1', status: 'delivered', total: 142.48, date: '2026-07-20', items: 3 },
  { id: 'ord_8b3c2', status: 'shipped', total: 89.5, date: '2026-07-24', items: 1 },
  { id: 'ord_7a1d3', status: 'paid', total: 54.99, date: '2026-07-26', items: 1 },
]

const statusBadge: Record<string, string> = {
  delivered: 'badge-inStock',
  shipped: 'badge bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100',
  paid: 'badge-lowStock',
}

function OrdersInner() {
  const params = useSearchParams()
  const success = params.get('success')

  return (
    <div className="container-app py-8 max-w-3xl">
      {success && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md flex items-center gap-2 text-sm text-green-700 dark:text-green-300">
          <CheckCircle2 className="w-4 h-4" /> Order placed successfully — confirmation sent to your email.
        </div>
      )}
      <h1 className="text-2xl font-bold mb-6">Order History</h1>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-steel-100 dark:bg-steel-800 flex items-center justify-center shrink-0">
              <Package className="w-4 h-4 text-steel-500" />
            </div>
            <div className="flex-1">
              <div className="font-mono text-sm font-medium">{o.id}</div>
              <div className="text-xs text-steel-500">{formatDate(o.date)} · {o.items} items</div>
            </div>
            <span className={statusBadge[o.status]}>{o.status}</span>
            <span className="font-bold text-primary-500 w-20 text-right">{formatCurrency(o.total)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="container-app py-8">Loading...</div>}>
      <OrdersInner />
    </Suspense>
  )
}
