'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ShieldCheck, Truck, Search, Wrench } from 'lucide-react'
import { makes, modelsByMake, products } from '@/lib/catalog-data'
import { useGarage } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'

const SYSTEM_CARDS = [
  { label: 'Əyləc sistemi', value: 'Brakes' },
  { label: 'Asqı sistemi', value: 'Suspension' },
  { label: 'Mühərrik', value: 'Engine' },
  { label: 'Elektrik', value: 'Electrical' },
  { label: 'Kuzov', value: 'Body' },
]

export default function Home() {
  const router = useRouter()
  const addGarage = useGarage((s) => s.add)
  const [make, setMake] = useState('')
  const [modelId, setModelId] = useState('')

  const models = make ? modelsByMake(make) : []

  const findParts = () => {
    if (!modelId) return
    const v = models.find((m) => m.id === modelId)
    if (v) addGarage({ ...v, nickname: `${v.make} ${v.model}` })
    router.push(`/catalog?vehicle=${modelId}`)
  }

  return (
    <div>
      {/* Hero və avtomobil seçicisi */}
      <section className="bg-neutral-950 text-white border-b border-neutral-900">
        <div className="container-app py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-red-600/15 border border-red-600/30 text-red-400 text-xs font-mono uppercase tracking-wider">
              PROPARTSAZ · Xırdalan & Bakı
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Dəqiq uyğun hissələr. <span className="text-red-500">Zəmanətli.</span>
            </h1>
            <p className="text-neutral-400 text-lg mb-8 max-w-md">
              Avtomobilinizi bir dəfə seçin — kataloqdakı bütün ehtiyat hissələri məhz sizin modelə uyğun süzgəcdən keçirilsin.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-300">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-500" /> 100% Uyğunluq zəmanəti
              </span>
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-red-500" /> Sürətli çatdırılma
              </span>
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 text-red-500 font-mono text-sm font-semibold">
              <Wrench className="w-4 h-4" /> AVTOMOBİLİNİZƏ UYĞUN HİSSƏ TAPIN
            </div>
            <div className="space-y-3">
              <div>
                <label className="label text-neutral-300">Marka</label>
                <select
                  value={make}
                  onChange={(e) => { setMake(e.target.value); setModelId('') }}
                  className="input-base bg-neutral-950 border-neutral-700 text-white focus:border-red-500"
                >
                  <option value="">Marka seçin...</option>
                  {makes.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-neutral-300">Model</label>
                <select
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  disabled={!make}
                  className="input-base bg-neutral-950 border-neutral-700 text-white focus:border-red-500"
                >
                  <option value="">Model seçin...</option>
                  {models.map((m) => (
                    <option key={m.id} value={m.id}>{m.model} ({m.yearFrom}–{m.yearTo}) · {m.engine}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={findParts}
                disabled={!modelId}
                className="w-full py-2.5 px-4 rounded-md bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Search className="w-4 h-4" /> Hissələri göstər
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sistem üzrə kateqoriyalar */}
      <section className="container-app py-14">
        <h2 className="text-2xl font-bold mb-6">Sistem üzrə seçim</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {SYSTEM_CARDS.map((c) => (
            <Link
              key={c.value}
              href={`/catalog?system=${c.value}`}
              className="card p-6 text-center hover:border-red-500 transition-colors"
            >
              <div className="font-semibold">{c.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Populyar hissələr */}
      <section className="container-app py-14 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="text-2xl font-bold mb-6">Populyar ehtiyat hissələri</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((p) => (
            <Link key={p.id} href={`/product/${p.id}`} className="card p-4 hover:border-red-500/50 hover:shadow-md transition-all">
              <div className="aspect-square bg-neutral-100 dark:bg-neutral-800 rounded mb-3 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="text-xs text-neutral-500 font-mono mb-1">{p.brand}</div>
              <div className="font-medium text-sm mb-1 line-clamp-2">{p.title}</div>
              <div className="font-bold text-red-600">{formatCurrency(p.price)}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}