/** Mock-first checkout — mirrors the pattern used across the portfolio. */
export interface CheckoutItem { id: string; qty: number; price: number }

export async function processCheckout(items: CheckoutItem[]) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  if (!process.env.STRIPE_SECRET_KEY) {
    return { orderId: `ord_${Date.now().toString(36)}`, status: 'paid' as const, total, mock: true }
  }

  const Stripe = (await import('stripe')).default
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  const intent = await stripe.paymentIntents.create({
    amount: Math.round(total * 100),
    currency: 'usd',
    payment_method_types: ['card'],
    confirm: false,
  })
  return { orderId: intent.id, status: 'paid' as const, total, mock: false }
}
