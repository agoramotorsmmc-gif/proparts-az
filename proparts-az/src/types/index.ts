export interface Vehicle {
  id: string
  make: string
  model: string
  yearFrom: number
  yearTo: number
  engine: string
}

export interface Product {
  id: string
  sku: string
  oemNumber: string
  title: string
  category: string
  system: string // Brakes, Suspension, Engine, Electrical, Body
  brand: string
  price: number
  warrantyMonths: number
  description: string
  stock: number
  image: string
  compatibleVehicleIds: string[]
  crossRefs: { brand: string; oem: string }[]
}

export interface CartItem {
  productId: string
  qty: number
}

export interface Order {
  id: string
  status: 'pending' | 'paid' | 'shipped' | 'delivered'
  total: number
  items: { title: string; sku: string; qty: number; price: number }[]
  createdAt: string
}

export interface GarageVehicle extends Vehicle {
  nickname: string
}
