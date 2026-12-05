# Case Study: AutoParts Pro — Auto Parts E-commerce

## Краткое описание
Интернет-магазин автозапчастей с подбором по автомобилю: клиент сохраняет свой авто один раз, и весь каталог показывает, что подходит именно ему.

## Проблема клиента
40% возвратов в нише автозапчастей — из-за ошибок совместимости. Клиент не может по фото понять, подойдёт ли деталь к его конкретной модификации двигателя.

## Решение
«Мой гараж» — профиль с сохранёнными авто; каталог и карточка товара мгновенно показывают fit/no-fit; таблица подтверждённой совместимости и кросс-номера аналогов снимают последние сомнения перед покупкой.

## Моя роль
Full-stack: архитектура каталога с моделью совместимости, UI подбора, checkout, деплой.

## Технологии
Next.js 15, React 19, TypeScript, Tailwind, Zustand, Stripe (mock-first).

## Архитектурные решения
- Модель `product_compatibility` — многие-ко-многим между товарами и авто, а не текстовое поле «подходит для» — это то, что делает фильтр реальным, а не декоративным.
- Zustand с persist для корзины и гаража — состояние переживает перезагрузку без бэкенда.
- Кросс-номера как отдельная сущность — типовая ниша-специфичная деталь, которой нет в дженерик e-commerce шаблонах.

## Результаты (ожидаемые)
- Снижение возвратов за счёт предпродажной проверки совместимости
- Рост конверсии повторных покупок (гараж сохраняется между визитами)

## Тексты

**GitHub About:** Auto parts e-commerce with vehicle-fit filtering — save your car, catalog shows what fits. OEM cross-reference on every product. Next.js 15.
**Topics:** `nextjs` `typescript` `ecommerce` `automotive` `tailwindcss`

**Upwork:** I built an auto parts storefront with vehicle-fit filtering (Next.js 15): customers save their car once, and the entire catalog and product pages instantly show compatibility, with OEM cross-reference lookup. Solves the #1 cause of returns in this niche — fitment uncertainty.
