'use client'

import { Suspense, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle2, Search } from 'lucide-react'
import { products, findVehicle } from '@/lib/catalog-data'
import { formatCurrency } from '@/lib/utils'

function CatalogInner() {
  const params = useSearchParams()
  const vehicleId = params.get('vehicle')
  const systemFilter = params.get('system')
  const vehicle = vehicleId ? findVehicle(vehicleId) : null

  const [system, setSystem] = useState(systemFilter ?? 'all')
  const [q, setQ] = useState('')

  const systems = ['all', 'Brakes', 'Suspension', 'Engine', 'Electrical', 'Body']

  const filtered = useMemo(() => {
    return products
      .filter((p) => system === 'all' || p.system === system)
      .filter((p) => !q || `${p.title} ${p.oemNumber} ${p.sku}`.toLowerCase().includes(q.toLowerCase()))
      .map((p) => ({ ...p, fits: vehicle ? p.compatibleVehicleIds.includes(vehicle.id) : null }))
      .sort((a, b) => {
        if (a.fits === b.fits) return 0
        if (a.fits) return -1
        return 1
      })
  }, [system, q, vehicle])

  return (
    <div className="container-app py-8">
      {vehicle && (
        <div className="mb-6 p-4 rounded-md bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0" />
          Showing fitment for <span className="font-semibold">{vehicle.make} {vehicle.model} ({vehicle.yearFrom}–{vehicle.yearTo}, {vehicle.engine})</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold">Catalog</h1>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-steel-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, SKU, OEM..." className="input-base pl-9 w-64" />
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {systems.map((s) => (
          <button
            key={s}
            onClick={() => setSystem(s)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
              system === s ? 'bg-primary-400 text-white' : 'bg-steel-100 dark:bg-steel-800 text-steel-700 dark:text-steel-300 hover:bg-steel-200 dark:hover:bg-steel-700'
            }`}
          >
            {s === 'all' ? 'All systems' : s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/product/${p.id}${vehicle ? `?vehicle=${vehicle.id}` : ''}`}
            className={`card p-4 hover:shadow-md transition-shadow ${p.fits === false ? 'opacity-50' : ''}`}
          >
            <div className="aspect-square bg-steel-100 dark:bg-steel-800 rounded mb-3 overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-steel-500 font-mono">{p.brand}</span>
              {p.fits === true && <span className="badge-inStock">fits your car</span>}
              {p.fits === false && <span className="badge bg-steel-200 dark:bg-steel-700 text-steel-500">no fit</span>}
            </div>
            <div className="font-medium text-sm mb-1.5">{p.title}</div>
            <div className="text-xs text-steel-500 font-mono mb-2">OEM {p.oemNumber}</div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-primary-500">{formatCurrency(p.price)}</span>
              <span className={p.stock > 10 ? 'badge-inStock' : 'badge-lowStock'}>
                {p.stock > 10 ? 'in stock' : `${p.stock} left`}
              </span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-steel-500">No parts match your filters.</div>
        )}
      </div>
    </div>
  )
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container-app py-8">Loading...</div>}>
      <CatalogInner />
    </Suspense>
  )
}
