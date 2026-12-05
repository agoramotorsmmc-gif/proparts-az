'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingCart, User, Wrench, Search, Phone } from 'lucide-react'
import { useCart, useGarage } from '@/lib/store'
import { findVehicle } from '@/lib/catalog-data'

const CATEGORIES = [
  { label: 'Əyləc sistemi', value: 'Brakes' },
  { label: 'Asqı sistemi', value: 'Suspension' },
  { label: 'Mühərrik', value: 'Engine' },
  { label: 'Elektrik', value: 'Electrical' },
  { label: 'Kuzov', value: 'Body' },
]

export function Header() {
  const items = useCart((s) => s.items)
  const selectedId = useGarage((s) => s.selectedId)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const count = mounted ? items.reduce((s, i) => s + i.qty, 0) : 0
  const vehicle = mounted && selectedId ? findVehicle(selectedId) : null

  return (
    <header className="sticky top-0 z-40 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="container-app flex items-center gap-4 h-16">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 bg-red-600 rounded flex items-center justify-center font-mono font-extrabold text-white tracking-tighter">
            PP
          </div>
          <span className="font-extrabold text-lg tracking-tight hidden sm:block">
            PROPARTS<span className="text-red-500">AZ</span>
          </span>
        </Link>

        <div className="flex-1 relative max-w-xl mx-auto hidden md:block">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            placeholder="Hissə adı və ya OEM kod ilə axtar..."
            className="w-full pl-9 pr-3 py-2 rounded-md bg-neutral-900 border border-neutral-800 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <a
          href="tel:+994993452022"
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-600/15 border border-red-600/30 hover:bg-red-600/25 text-red-400 text-sm font-mono font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-red-500" />
          099 345 20 22
        </a>

        <Link
          href="/account"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-sm font-mono"
        >
          <Wrench className="w-3.5 h-3.5 text-red-500" />
          {vehicle ? `${vehicle.make} ${vehicle.model}` : 'Avtomobil seç'}
        </Link>

        <Link href="/account" className="p-2 hover:bg-neutral-900 rounded-md" aria-label="Hesabım">
          <User className="w-5 h-5" />
        </Link>

        <Link href="/cart" className="relative p-2 hover:bg-neutral-900 rounded-md" aria-label="Səbət">
          <ShoppingCart className="w-5 h-5" />
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-[18px] min-w-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>
      <nav className="border-t border-neutral-900 bg-neutral-900/70">
        <div className="container-app flex gap-6 h-10 items-center text-sm font-medium overflow-x-auto">
          {CATEGORIES.map((c) => (
            <Link
              key={c.value}
              href={`/catalog?system=${c.value}`}
              className="text-neutral-300 hover:text-red-500 transition-colors whitespace-nowrap"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}