'use client'

import Link from 'next/link'
import { products } from '@/lib/catalog-data'
import { formatCurrency } from '@/lib/utils'

export default function AdminProductsPage() {
  return (
    <div className="container-app py-8">
      <div className="flex items-center gap-2 mb-6 text-sm">
        <Link href="/admin/products" className="font-semibold text-primary-500">Products</Link>
        <span className="text-steel-400">/</span>
        <Link href="/admin/orders" className="text-steel-500 hover:text-primary-500">Orders</Link>
      </div>
      <h1 className="text-2xl font-bold mb-6">Admin — Products</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-steel-50 dark:bg-steel-800 text-left text-steel-500">
              <th className="px-4 py-3 font-medium">SKU</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">System</th>
              <th className="px-4 py-3 font-medium text-right">Price</th>
              <th className="px-4 py-3 font-medium text-right">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-steel-100 dark:border-steel-800">
                <td className="px-4 py-2.5 font-mono text-xs">{p.sku}</td>
                <td className="px-4 py-2.5">{p.title}</td>
                <td className="px-4 py-2.5 text-steel-500">{p.system}</td>
                <td className="px-4 py-2.5 text-right font-mono">{formatCurrency(p.price)}</td>
                <td className={`px-4 py-2.5 text-right font-mono ${p.stock < 10 ? 'text-amber-600 font-semibold' : ''}`}>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
