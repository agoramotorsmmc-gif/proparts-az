'use client'

import { use, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { notFound } from 'next/navigation'
import { ShieldCheck, Truck, CheckCircle2, XCircle, Plus, Minus } from 'lucide-react'
import { products, vehicles, findVehicle } from '@/lib/catalog-data'
import { useCart } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import { toast } from 'sonner'

function ProductInner({ id }: { id: string }) {
  const product = products.find((p) => p.id === id)
  const searchParams = useSearchParams()
  const vehicleId = searchParams.get('vehicle')
  const myVehicle = vehicleId ? findVehicle(vehicleId) : null
  const add = useCart((s) => s.add)
  const [qty, setQty] = useState(1)

  if (!product) notFound()

  const fits = myVehicle ? product.compatibleVehicleIds.includes(myVehicle.id) : null
  const compatibleVehicles = vehicles.filter((v) => product.compatibleVehicleIds.includes(v.id))

  return (
    <div className="container-app py-8">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="aspect-square bg-steel-100 dark:bg-steel-800 rounded-lg overflow-hidden">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>

        <div>
          <div className="text-sm text-steel-500 font-mono mb-1">{product.brand} · {product.category}</div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-sm font-mono text-steel-500 mb-4">OEM {product.oemNumber} · SKU {product.sku}</div>

          {fits !== null && (
            <div className={`mb-4 p-3 rounded-md flex items-center gap-2 text-sm font-medium ${
              fits ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
            }`}>
              {fits ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {fits
                ? `Confirmed fit for your ${myVehicle?.make} ${myVehicle?.model}`
                : `Does not fit your ${myVehicle?.make} ${myVehicle?.model} — check compatibility below`}
            </div>
          )}

          <p className="text-steel-600 dark:text-steel-400 mb-6">{product.description}</p>

          <div className="text-3xl font-bold text-primary-500 mb-4">{formatCurrency(product.price)}</div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-steel-300 dark:border-steel-600 rounded-md">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2"><Minus className="w-4 h-4" /></button>
              <span className="w-10 text-center font-mono">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-2"><Plus className="w-4 h-4" /></button>
            </div>
            <button
              onClick={() => { add(product.id, qty); toast.success('Added to cart') }}
              className="btn-primary flex-1"
            >
              Add to Cart
            </button>
          </div>

          <div className="flex items-center gap-6 text-sm text-steel-500 mb-6">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary-400" /> {product.warrantyMonths}mo warranty</span>
            <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-primary-400" /> Ships in 24h</span>
          </div>

          {/* Compatibility table */}
          <div className="mb-6">
            <h2 className="font-semibold mb-2">Confirmed compatible vehicles</h2>
            <div className="border border-steel-200 dark:border-steel-700 rounded-md overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-steel-50 dark:bg-steel-800 text-left text-steel-500">
                    <th className="px-3 py-2 font-medium">Make</th>
                    <th className="px-3 py-2 font-medium">Model</th>
                    <th className="px-3 py-2 font-medium">Years</th>
                    <th className="px-3 py-2 font-medium">Engine</th>
                  </tr>
                </thead>
                <tbody>
                  {compatibleVehicles.map((v) => (
                    <tr key={v.id} className="border-t border-steel-100 dark:border-steel-800 font-mono">
                      <td className="px-3 py-2">{v.make}</td>
                      <td className="px-3 py-2">{v.model}</td>
                      <td className="px-3 py-2">{v.yearFrom}–{v.yearTo}</td>
                      <td className="px-3 py-2">{v.engine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cross references */}
          {product.crossRefs.length > 0 && (
            <div>
              <h2 className="font-semibold mb-2">Cross-reference (aftermarket equivalents)</h2>
              <div className="flex flex-wrap gap-2">
                {product.crossRefs.map((c) => (
                  <span key={c.oem} className="badge-oem">{c.brand} {c.oem}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <Suspense fallback={<div className="container-app py-8">Loading...</div>}>
      <ProductInner id={id} />
    </Suspense>
  )
}
