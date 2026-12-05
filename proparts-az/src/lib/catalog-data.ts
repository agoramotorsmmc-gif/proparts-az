import type { Vehicle, Product } from '@/types'

export const vehicles: Vehicle[] = [
  { id: 'v1', make: 'Toyota', model: 'Camry', yearFrom: 2018, yearTo: 2023, engine: '2.5L I4' },
  { id: 'v2', make: 'Toyota', model: 'Corolla', yearFrom: 2019, yearTo: 2024, engine: '1.8L I4' },
  { id: 'v3', make: 'Honda', model: 'Civic', yearFrom: 2016, yearTo: 2021, engine: '2.0L I4' },
  { id: 'v4', make: 'Honda', model: 'Accord', yearFrom: 2018, yearTo: 2023, engine: '1.5L Turbo' },
  { id: 'v5', make: 'Ford', model: 'F-150', yearFrom: 2015, yearTo: 2020, engine: '5.0L V8' },
  { id: 'v6', make: 'BMW', model: '3 Series', yearFrom: 2019, yearTo: 2024, engine: '2.0L Turbo' },
]

export const makes = Array.from(new Set(vehicles.map((v) => v.make)))
export const modelsByMake = (make: string) => vehicles.filter((v) => v.make === make)

export const products: Product[] = [
  {
    id: 'p1', sku: 'BRK-2044-F', oemNumber: '04465-06110', title: 'Front Brake Pad Set — Ceramic',
    category: 'Brake Pads', system: 'Brakes', brand: 'Akebono', price: 54.99, warrantyMonths: 24,
    description: 'Premium ceramic brake pads with low dust formula and OEM-matched friction profile.',
    stock: 42, image: 'https://images.pexels.com/photos/34277926/pexels-photo-34277926.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v1', 'v2'],
    crossRefs: [{ brand: 'Bosch', oem: 'BC1234' }, { brand: 'Brembo', oem: 'P83045' }],
  },
  {
    id: 'p2', sku: 'SUS-8812-R', oemNumber: '52441-06210', title: 'Rear Shock Absorber',
    category: 'Shocks & Struts', system: 'Suspension', brand: 'KYB', price: 89.5, warrantyMonths: 36,
    description: 'Gas-charged rear shock absorber, direct OEM replacement, pre-installed mounting hardware.',
    stock: 18, image: 'https://images.pexels.com/photos/10912797/pexels-photo-10912797.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v1'],
    crossRefs: [{ brand: 'Monroe', oem: '58640' }],
  },
  {
    id: 'p3', sku: 'ENG-3301-K', oemNumber: '17801-0H080', title: 'Engine Air Filter',
    category: 'Air Filters', system: 'Engine', brand: 'K&N', price: 29.99, warrantyMonths: 12,
    description: 'High-flow washable air filter, improves airflow while maintaining OEM-level filtration.',
    stock: 76, image: 'https://images.pexels.com/photos/9381003/pexels-photo-9381003.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v1', 'v2', 'v3'],
    crossRefs: [{ brand: 'Fram', oem: 'CA10467' }],
  },
  {
    id: 'p4', sku: 'ELE-5590-B', oemNumber: '31500-04010', title: 'Car Battery — AGM 70Ah',
    category: 'Batteries', system: 'Electrical', brand: 'Optima', price: 219.0, warrantyMonths: 48,
    description: 'AGM battery with vibration resistance and fast recharge, fits most compact sedans.',
    stock: 9, image: 'https://images.pexels.com/photos/37177070/pexels-photo-37177070.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v2', 'v3', 'v4'],
    crossRefs: [{ brand: 'Bosch', oem: 'S5A08' }],
  },
  {
    id: 'p5', sku: 'BDY-1120-M', oemNumber: '76200-TBA-A01', title: 'Side Mirror Assembly — Left',
    category: 'Mirrors', system: 'Body', brand: 'Dorman', price: 64.25, warrantyMonths: 12,
    description: 'Complete mirror assembly with power fold and heating element, paint-ready.',
    stock: 5, image: 'https://images.pexels.com/photos/30936508/pexels-photo-30936508.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v3', 'v4'],
    crossRefs: [],
  },
  {
    id: 'p6', sku: 'BRK-2211-R', oemNumber: '43022-SDA-A01', title: 'Rear Brake Rotor — Vented',
    category: 'Rotors', system: 'Brakes', brand: 'Brembo', price: 78.0, warrantyMonths: 24,
    description: 'Vented rear brake rotor, precision balanced, OE dimensions and finish.',
    stock: 22, image: 'https://images.pexels.com/photos/34277923/pexels-photo-34277923.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v3', 'v4'],
    crossRefs: [{ brand: 'ATE', oem: '24.0122-0142.1' }],
  },
  {
    id: 'p7', sku: 'ENG-7734-P', oemNumber: 'FL820S', title: 'Oil Filter — Spin-On',
    category: 'Oil Filters', system: 'Engine', brand: 'Motorcraft', price: 12.49, warrantyMonths: 6,
    description: 'Full-flow spin-on oil filter rated for 10,000-mile intervals with synthetic oil.',
    stock: 130, image: 'https://images.pexels.com/photos/4489765/pexels-photo-4489765.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v5'],
    crossRefs: [{ brand: 'Fram', oem: 'PH10575' }],
  },
  {
    id: 'p8', sku: 'SUS-4456-C', oemNumber: '31126767914', title: 'Control Arm — Front Lower Left',
    category: 'Control Arms', system: 'Suspension', brand: 'Lemförder', price: 112.0, warrantyMonths: 24,
    description: 'Front lower control arm with pre-pressed ball joint and bushings, OE fitment.',
    stock: 14, image: 'https://images.pexels.com/photos/37175105/pexels-photo-37175105.jpeg?auto=compress&cs=tinysrgb&w=800',
    compatibleVehicleIds: ['v6'],
    crossRefs: [{ brand: 'Meyle', oem: '316 050 0038' }],
  },
]

export function findVehicle(id: string) {
  return vehicles.find((v) => v.id === id)
}

export function productsForVehicle(vehicleId: string) {
  return products.filter((p) => p.compatibleVehicleIds.includes(vehicleId))
}
