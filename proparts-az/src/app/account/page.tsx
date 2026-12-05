'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Trash2, Car } from 'lucide-react'
import { useGarage } from '@/lib/store'
import { makes, modelsByMake } from '@/lib/catalog-data'

export default function AccountPage() {
  const { vehicles, add, select, selectedId } = useGarage()
  const [mounted, setMounted] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [make, setMake] = useState('')
  const [modelId, setModelId] = useState('')
  useEffect(() => setMounted(true), [])

  const models = make ? modelsByMake(make) : []

  const saveVehicle = () => {
    const v = models.find((m) => m.id === modelId)
    if (v) add({ ...v, nickname: `${v.make} ${v.model}` })
    setShowForm(false)
    setMake('')
    setModelId('')
  }

  if (!mounted) return null

  return (
    <div className="container-app py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">My Account</h1>

      <div className="card p-5 mb-6">
        <h2 className="font-semibold mb-1">Demo Customer</h2>
        <p className="text-sm text-steel-500">demo@example.com</p>
      </div>

      <div className="card p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2"><Car className="w-4 h-4 text-primary-400" /> My Garage</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn-secondary flex items-center gap-1.5 text-sm py-1.5">
            <Plus className="w-3.5 h-3.5" /> Add vehicle
          </button>
        </div>

        {showForm && (
          <div className="grid sm:grid-cols-3 gap-3 mb-4 p-3 bg-steel-50 dark:bg-steel-800 rounded-md">
            <select value={make} onChange={(e) => { setMake(e.target.value); setModelId('') }} className="input-base">
              <option value="">Make...</option>
              {makes.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={modelId} onChange={(e) => setModelId(e.target.value)} disabled={!make} className="input-base">
              <option value="">Model...</option>
              {models.map((m) => <option key={m.id} value={m.id}>{m.model} ({m.yearFrom}–{m.yearTo})</option>)}
            </select>
            <button onClick={saveVehicle} disabled={!modelId} className="btn-primary">Save</button>
          </div>
        )}

        <div className="space-y-2">
          {vehicles.map((v) => (
            <div key={v.id} className={`flex items-center justify-between p-3 rounded-md border ${selectedId === v.id ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/20' : 'border-steel-200 dark:border-steel-700'}`}>
              <button onClick={() => select(v.id)} className="text-left">
                <div className="font-medium text-sm">{v.nickname}</div>
                <div className="text-xs text-steel-500 font-mono">{v.yearFrom}–{v.yearTo} · {v.engine}</div>
              </button>
              {selectedId === v.id && <span className="badge-inStock">active</span>}
            </div>
          ))}
          {vehicles.length === 0 && <p className="text-sm text-steel-500">No vehicles saved yet.</p>}
        </div>
      </div>

      <Link href="/account/orders" className="card p-5 flex items-center justify-between hover:border-primary-400 transition-colors">
        <span className="font-semibold">Order History</span>
        <span className="text-steel-400">→</span>
      </Link>
    </div>
  )
}
