CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year_from INT NOT NULL,
  year_to INT NOT NULL,
  engine VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku VARCHAR(100) UNIQUE NOT NULL,
  oem_number VARCHAR(100) NOT NULL,
  title VARCHAR(500) NOT NULL,
  category VARCHAR(100),
  system VARCHAR(50) NOT NULL, -- Brakes | Suspension | Engine | Electrical | Body
  brand VARCHAR(100),
  price DECIMAL(10,2) NOT NULL,
  warranty_months INT DEFAULT 12,
  description TEXT,
  stock INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_compatibility (
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, vehicle_id)
);

CREATE TABLE IF NOT EXISTS product_cross_refs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  brand VARCHAR(100) NOT NULL,
  cross_oem VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS customer_vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  nickname VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id),
  status VARCHAR(20) DEFAULT 'pending',
  total DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  qty INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id)
);

CREATE INDEX idx_compat_vehicle ON product_compatibility(vehicle_id);
CREATE INDEX idx_products_system ON products(system);
CREATE INDEX idx_orders_customer ON orders(customer_id);
