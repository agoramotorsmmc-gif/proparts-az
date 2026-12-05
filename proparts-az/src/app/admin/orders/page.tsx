'use client'

import Link from 'next/link'
import { formatCurrency, formatDate } from '@/lib/utils'

const orders = [
  { id: 'ord_9f2a1', customer: 'Nina Park', status: 'delivered', total: 142.48, date: '2026-07-20' },
  { id: 'ord_8b3c2', customer: 'Tom Hale', status: 'shipped', total: 89.5, date: '2026-07-24' },
  { id: 'ord_7a1d3', customer: 'Amy Chen', status: 'paid', total: 54.99, date: '2026-07-26' },
]

const statusBadge: Record<string, string> = {
  delivered: 'badge-inStock',
  shipped: 'badge bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100',
  paid: 'badge-lowStock',
}

export default function AdminOrdersPage() {
  return (
    <div className="container-app py-8">
      <div className="flex items-center gap-2 mb-6 text-sm">
        <Link href="/admin/products" className="text-steel-500 hover:text-primary-500">Products</Link>
        <span className="text-steel-400">/</span>
        <Link href="/admin/orders" className="font-semibold text-primary-500">Orders</Link>
      </div>
      <h1 className="text-2xl font-bold mb-6">Admin — Orders</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-steel-50 dark:bg-steel-800 text-left text-steel-500">
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-steel-100 dark:border-steel-800">
                <td className="px-4 py-2.5 font-mono text-xs">{o.id}</td>
                <td className="px-4 py-2.5">{o.customer}</td>
                <td className="px-4 py-2.5 text-steel-500">{formatDate(o.date)}</td>
                <td className="px-4 py-2.5"><span className={statusBadge[o.status]}>{o.status}</span></td>
                <td className="px-4 py-2.5 text-right font-mono">{formatCurrency(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
