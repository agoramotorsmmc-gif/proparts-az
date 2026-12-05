# AutoParts Pro — Product Specification

## Обзор
Интернет-магазин запчастей и расходников для легковых авто с подбором по автомобилю (марка/модель/год/двигатель) и таблицей кросс-совместимости.

## Аудитория
Автовладельцы 25–55, решающие конкретную поломку; автосервисы (B2B-опт).

## Ключевая боль и решение
Боятся ошибиться с совместимостью → каталог фильтруется под сохранённый в профиле автомобиль («мой гараж»), на карточке товара — таблица совместимых авто и кросс-номера аналогов.

## Роли
- **Customer** — подбор, корзина, заказы
- **Admin** — каталог, заказы (мини-панель)

## Страницы
- `/` — лендинг с подбором авто в hero
- `/catalog` — каталог с фильтром по системе авто, бренду, OEM-номеру; если авто выбрано — сначала совместимые
- `/product/[slug]` — карточка: галерея, таблица совместимости, OEM/аналог, гарантия
- `/cart`, `/checkout` — корзина и оформление (Stripe mock)
- `/auth/login`, `/auth/register`
- `/account`, `/account/orders` — профиль, мой гараж (авто), история заказов
- `/admin/products`, `/admin/orders` — мини-панель управления

## База данных
vehicles (id, make, model, year_from, year_to, engine)
products (id, sku, oem_number, title, category, brand, price, warranty_months, description)
product_compatibility (product_id, vehicle_id)
product_cross_refs (product_id, cross_oem, brand)
customers (id, user_id, name, email)
customer_vehicles (id, customer_id, vehicle_id, nickname) — «мой гараж»
orders (id, customer_id, status, total, created_at)
order_items (order_id, product_id, qty, price)

## Дизайн
Брутальный индустриальный: тёмно-серый (#1c1c1e) + сигнальный оранжевый (#ff6b1a), моноширинные артикулы/OEM-номера, плотные технические таблицы.
