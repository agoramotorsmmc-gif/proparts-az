import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, GarageVehicle } from '@/types'

interface CartState {
  items: CartItem[]
  add: (productId: string, qty?: number) => void
  remove: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (productId, qty = 1) => {
        const existing = get().items.find((i) => i.productId === productId)
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.productId === productId ? { ...i, qty: i.qty + qty } : i
            ),
          })
        } else {
          set({ items: [...get().items, { productId, qty }] })
        }
      },
      remove: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      setQty: (productId, qty) =>
        set({ items: get().items.map((i) => (i.productId === productId ? { ...i, qty } : i)) }),
      clear: () => set({ items: [] }),
    }),
    { name: 'autoparts-cart' }
  )
)

interface GarageState {
  vehicles: GarageVehicle[]
  selectedId: string | null
  add: (v: GarageVehicle) => void
  select: (id: string | null) => void
}

export const useGarage = create<GarageState>()(
  persist(
    (set, get) => ({
      vehicles: [],
      selectedId: null,
      add: (v) => set({ vehicles: [...get().vehicles, v], selectedId: v.id }),
      select: (id) => set({ selectedId: id }),
    }),
    { name: 'autoparts-garage' }
  )
)
